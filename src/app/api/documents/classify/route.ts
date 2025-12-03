import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

interface DocumentRecord {
  id: string;
  file_name: string;
  file_path: string;
}

interface DocumentTypeRecord {
  id: string;
}

export async function POST(request: NextRequest) {
  try {
    const { projectId, filePath } = await request.json();

    if (!projectId || !filePath) {
      return NextResponse.json(
        { error: "Missing projectId or filePath" },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Get the document record
    const { data, error: docError } = await supabase
      .from("documents")
      .select("*")
      .eq("project_id", projectId)
      .eq("file_path", filePath)
      .single();

    const document = data as DocumentRecord | null;

    if (docError || !document) {
      return NextResponse.json(
        { error: "Document not found" },
        { status: 404 }
      );
    }

    // For now, use a simple classification based on filename
    // In production, you would:
    // 1. Download the PDF from Supabase Storage
    // 2. Convert first page to image or extract text
    // 3. Send to OpenAI Vision API for classification
    
    const fileName = document.file_name.toLowerCase();
    let detectedType = "Other";
    let confidence = 0.5;

    // Simple keyword-based classification
    if (fileName.includes("site") || fileName.includes("plot")) {
      detectedType = "Site Plan";
      confidence = 0.85;
    } else if (fileName.includes("floor") || fileName.includes("plan")) {
      detectedType = "Floor Plan";
      confidence = 0.8;
    } else if (fileName.includes("elevation")) {
      detectedType = "Elevations";
      confidence = 0.9;
    } else if (fileName.includes("roof")) {
      detectedType = "Roof Plan";
      confidence = 0.85;
    } else if (fileName.includes("foundation") || fileName.includes("footing")) {
      detectedType = "Foundation Plan";
      confidence = 0.85;
    } else if (fileName.includes("framing") || fileName.includes("structural")) {
      detectedType = "Framing Plan";
      confidence = 0.8;
    } else if (fileName.includes("electrical") || fileName.includes("elec")) {
      detectedType = "Electrical Plan";
      confidence = 0.85;
    } else if (fileName.includes("mechanical") || fileName.includes("hvac")) {
      detectedType = "Mechanical Plan";
      confidence = 0.85;
    } else if (fileName.includes("plumbing")) {
      detectedType = "Plumbing Plan";
      confidence = 0.85;
    } else if (fileName.includes("calc") || fileName.includes("structural")) {
      detectedType = "Structural Calculations";
      confidence = 0.75;
    } else if (fileName.includes("t24") || fileName.includes("title24") || fileName.includes("energy")) {
      detectedType = "Title 24 / Energy Compliance";
      confidence = 0.9;
    } else if (fileName.includes("application") || fileName.includes("form")) {
      detectedType = "Application Form";
      confidence = 0.8;
    }

    // Get document type ID from database
    const { data: docTypeData } = await supabase
      .from("document_types")
      .select("id")
      .ilike("name", `%${detectedType}%`)
      .single();

    const docType = docTypeData as DocumentTypeRecord | null;

    // Update document with classification
    const { error: updateError } = await (supabase
      .from("documents") as any)
      .update({
        ai_classified_type_id: docType?.id || null,
        ai_classification_confidence: confidence,
        document_type_id: confidence > 0.7 ? docType?.id : null,
        ai_extracted_metadata: {
          detected_type: detectedType,
          classification_method: "filename_keywords",
          classified_at: new Date().toISOString(),
        },
      })
      .eq("id", document.id);

    if (updateError) {
      console.error("Error updating document:", updateError);
      return NextResponse.json(
        { error: "Failed to update document" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      classification: {
        type: detectedType,
        confidence,
        documentTypeId: docType?.id,
      },
    });
  } catch (error) {
    console.error("Classification error:", error);
    return NextResponse.json(
      { error: "Classification failed" },
      { status: 500 }
    );
  }
}
