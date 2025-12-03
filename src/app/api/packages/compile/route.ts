import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

interface DocumentRecord {
  id: string;
  file_name: string;
  file_path: string;
  document_type?: { name: string } | null;
}

interface PackageRecord {
  version: number;
}

export async function POST(request: NextRequest) {
  try {
    const { projectId, documentIds, includeCoverSheet = true } = await request.json();

    if (!projectId) {
      return NextResponse.json({ error: "Project ID required" }, { status: 400 });
    }

    const supabase = await createClient();

    // Get user
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get project details
    const { data: projectData, error: projectError } = await supabase
      .from("projects")
      .select(`
        *,
        jurisdiction:jurisdictions(*),
        project_type:project_types(*)
      `)
      .eq("id", projectId)
      .eq("user_id", user.id)
      .single();

    const project = projectData as any;

    if (projectError || !project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Get documents to include
    let documentsQuery = supabase
      .from("documents")
      .select(`*, document_type:document_types(*)`)
      .eq("project_id", projectId)
      .eq("is_active", true);

    if (documentIds && documentIds.length > 0) {
      documentsQuery = documentsQuery.in("id", documentIds);
    }

    const { data: documentsData, error: docsError } = await documentsQuery.order(
      "created_at"
    );

    const documents = (documentsData || []) as DocumentRecord[];

    if (docsError || documents.length === 0) {
      return NextResponse.json(
        { error: "No documents found to compile" },
        { status: 400 }
      );
    }

    // Create merged PDF
    const mergedPdf = await PDFDocument.create();

    // Add cover sheet if requested
    if (includeCoverSheet) {
      await addCoverSheet(mergedPdf, project, documents);
    }

    // Download and merge each document
    for (const doc of documents) {
      try {
        const { data: fileData, error: downloadError } = await supabase.storage
          .from("documents")
          .download(doc.file_path);

        if (downloadError || !fileData) {
          console.error(`Failed to download ${doc.file_name}:`, downloadError);
          continue;
        }

        const pdfBytes = await fileData.arrayBuffer();
        const pdfDoc = await PDFDocument.load(pdfBytes);
        const pages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());

        for (const page of pages) {
          mergedPdf.addPage(page);
        }
      } catch (err) {
        console.error(`Error processing ${doc.file_name}:`, err);
        // Continue with other documents
      }
    }

    // Save merged PDF
    const mergedPdfBytes = await mergedPdf.save();

    // Generate filename
    const date = new Date().toISOString().split("T")[0];
    const jurisdictionName = project.jurisdiction?.short_name || "Unknown";
    const projectTypeShort = project.project_type?.short_name || "Project";
    const addressShort = project.address.replace(/\s+/g, "_").substring(0, 30);
    const fileName = `${jurisdictionName}_${projectTypeShort}_${addressShort}_${date}.pdf`;

    // Upload to storage
    const filePath = `packages/${projectId}/${fileName}`;
    const { error: uploadError } = await supabase.storage
      .from("documents")
      .upload(filePath, mergedPdfBytes, {
        contentType: "application/pdf",
        upsert: true,
      });

    if (uploadError) {
      console.error("Upload error:", uploadError);
      return NextResponse.json(
        { error: "Failed to save compiled package" },
        { status: 500 }
      );
    }

    // Mark previous packages as not current
    await (supabase
      .from("compiled_packages") as any)
      .update({ is_current: false })
      .eq("project_id", projectId);

    // Get current version number
    const { data: existingPackagesData } = await supabase
      .from("compiled_packages")
      .select("version")
      .eq("project_id", projectId)
      .order("version", { ascending: false })
      .limit(1);

    const existingPackages = (existingPackagesData || []) as PackageRecord[];
    const newVersion = existingPackages[0]?.version
      ? existingPackages[0].version + 1
      : 1;

    // Create package record
    const { data: newPackageData, error: packageError } = await (supabase
      .from("compiled_packages") as any)
      .insert({
        project_id: projectId,
        file_name: fileName,
        file_path: filePath,
        file_size: mergedPdfBytes.byteLength,
        page_count: mergedPdf.getPageCount(),
        documents_included: documents.map((d) => d.id),
        cover_sheet_included: includeCoverSheet,
        version: newVersion,
        is_current: true,
      })
      .select()
      .single();

    const newPackage = newPackageData as any;

    if (packageError) {
      console.error("Package record error:", packageError);
      return NextResponse.json(
        { error: "Failed to create package record" },
        { status: 500 }
      );
    }

    // Update project status if it was draft
    if (project.status === "draft") {
      await (supabase
        .from("projects") as any)
        .update({ status: "ready_to_submit" })
        .eq("id", projectId);
    }

    // Log activity
    await (supabase.from("activity_log") as any).insert({
      project_id: projectId,
      user_id: user.id,
      action: "package_compiled",
      action_category: "package",
      description: `Compiled submittal package v${newVersion}`,
      metadata: {
        package_id: newPackage?.id,
        document_count: documents.length,
        page_count: mergedPdf.getPageCount(),
      },
    });

    return NextResponse.json({
      success: true,
      package: newPackage,
    });
  } catch (error) {
    console.error("Compilation error:", error);
    return NextResponse.json(
      { error: "Package compilation failed" },
      { status: 500 }
    );
  }
}

async function addCoverSheet(
  pdfDoc: PDFDocument,
  project: any,
  documents: DocumentRecord[]
) {
  const page = pdfDoc.addPage([612, 792]); // Letter size
  const { width, height } = page.getSize();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Title
  page.drawText("PERMIT SUBMITTAL PACKAGE", {
    x: 50,
    y: height - 80,
    size: 24,
    font: boldFont,
    color: rgb(0.1, 0.1, 0.1),
  });

  // Project Info Section
  let yPos = height - 140;
  const lineHeight = 20;

  const drawLabelValue = (label: string, value: string) => {
    page.drawText(label, {
      x: 50,
      y: yPos,
      size: 10,
      font: font,
      color: rgb(0.4, 0.4, 0.4),
    });
    page.drawText(value || "N/A", {
      x: 180,
      y: yPos,
      size: 11,
      font: boldFont,
      color: rgb(0.1, 0.1, 0.1),
    });
    yPos -= lineHeight;
  };

  page.drawText("PROJECT INFORMATION", {
    x: 50,
    y: yPos,
    size: 12,
    font: boldFont,
    color: rgb(0.2, 0.3, 0.6),
  });
  yPos -= lineHeight + 5;

  drawLabelValue("Project Name:", project.project_name);
  drawLabelValue("Project Type:", project.project_type?.name || "N/A");
  drawLabelValue("Jurisdiction:", project.jurisdiction?.name || "N/A");
  drawLabelValue(
    "Address:",
    `${project.address}, ${project.city}, ${project.state} ${project.zip}`
  );
  drawLabelValue("APN:", project.apn || "N/A");

  yPos -= 20;

  // Owner Info Section
  page.drawText("OWNER / APPLICANT", {
    x: 50,
    y: yPos,
    size: 12,
    font: boldFont,
    color: rgb(0.2, 0.3, 0.6),
  });
  yPos -= lineHeight + 5;

  drawLabelValue("Owner Name:", project.owner_name);
  drawLabelValue("Owner Email:", project.owner_email || "N/A");
  drawLabelValue("Owner Phone:", project.owner_phone || "N/A");

  yPos -= 20;

  // Designer Info Section
  page.drawText("DESIGNER / ARCHITECT", {
    x: 50,
    y: yPos,
    size: 12,
    font: boldFont,
    color: rgb(0.2, 0.3, 0.6),
  });
  yPos -= lineHeight + 5;

  drawLabelValue("Designer:", project.designer_name || "N/A");
  drawLabelValue("License:", project.designer_license || "N/A");

  yPos -= 30;

  // Table of Contents
  page.drawText("TABLE OF CONTENTS", {
    x: 50,
    y: yPos,
    size: 12,
    font: boldFont,
    color: rgb(0.2, 0.3, 0.6),
  });
  yPos -= lineHeight + 10;

  // Draw table header
  page.drawText("#", { x: 50, y: yPos, size: 10, font: boldFont });
  page.drawText("Document Type", { x: 80, y: yPos, size: 10, font: boldFont });
  page.drawText("File Name", { x: 250, y: yPos, size: 10, font: boldFont });
  yPos -= lineHeight;

  // Draw documents
  documents.forEach((doc, index) => {
    if (yPos < 100) return; // Stop if running out of space

    page.drawText(String(index + 1), { x: 50, y: yPos, size: 9, font });
    page.drawText(doc.document_type?.name || "Other", {
      x: 80,
      y: yPos,
      size: 9,
      font,
    });
    page.drawText(doc.file_name.substring(0, 40), {
      x: 250,
      y: yPos,
      size: 9,
      font,
    });
    yPos -= lineHeight;
  });

  // Footer
  const date = new Date().toLocaleDateString();
  page.drawText(`Generated by PermitFlow on ${date}`, {
    x: 50,
    y: 40,
    size: 8,
    font,
    color: rgb(0.5, 0.5, 0.5),
  });
  page.drawText("Page 1", {
    x: width - 80,
    y: 40,
    size: 8,
    font,
    color: rgb(0.5, 0.5, 0.5),
  });
}
