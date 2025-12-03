"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  MapPin,
  Building2,
  Calendar,
  User,
  FileText,
  Package,
  Send,
  MessageSquare,
  Activity,
  Upload,
  Download,
  MoreHorizontal,
  Edit,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge, StatusBadge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { EmptyState } from "@/components/ui/empty-state";
import { PageLoader } from "@/components/ui/loading";
import { DocumentUploader } from "@/components/documents/document-uploader";
import { useProjectStore } from "@/stores/project-store";
import { formatDate, formatDateTime, formatFileSize } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import type { JurisdictionRequirementWithType, DocumentWithType } from "@/types/database";

type TabKey = "overview" | "documents" | "package" | "submission" | "comments" | "activity";

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = params.id as string;
  const { currentProject, isLoading, fetchProject, deleteProject } = useProjectStore();
  const [activeTab, setActiveTab] = React.useState<TabKey>("overview");
  const [requirements, setRequirements] = React.useState<JurisdictionRequirementWithType[]>([]);
  const [documents, setDocuments] = React.useState<DocumentWithType[]>([]);

  React.useEffect(() => {
    if (projectId) {
      fetchProject(projectId);
    }
  }, [projectId, fetchProject]);

  // Fetch requirements and documents
  React.useEffect(() => {
    if (!currentProject) return;

    const fetchData = async () => {
      const supabase = createClient();

      const [reqRes, docsRes] = await Promise.all([
        supabase
          .from("jurisdiction_requirements")
          .select(`*, document_type:document_types(*)`)
          .eq("jurisdiction_id", currentProject.jurisdiction_id)
          .eq("project_type_id", currentProject.project_type_id)
          .order("order_index"),
        supabase
          .from("documents")
          .select(`*, document_type:document_types(*), ai_classified_type:document_types(*)`)
          .eq("project_id", currentProject.id)
          .eq("is_active", true)
          .order("uploaded_at", { ascending: false }),
      ]);

      if (reqRes.data) setRequirements(reqRes.data);
      if (docsRes.data) setDocuments(docsRes.data);
    };

    fetchData();
  }, [currentProject]);

  const handleDelete = async () => {
    if (!currentProject) return;
    if (!confirm("Are you sure you want to delete this project?")) return;

    await deleteProject(currentProject.id);
    router.push("/projects");
  };

  const refreshDocuments = async () => {
    if (!currentProject) return;
    const supabase = createClient();
    const { data } = await supabase
      .from("documents")
      .select(`*, document_type:document_types(*), ai_classified_type:document_types(*)`)
      .eq("project_id", currentProject.id)
      .eq("is_active", true)
      .order("uploaded_at", { ascending: false });
    if (data) setDocuments(data);
  };

  if (isLoading || !currentProject) {
    return (
      <MainLayout>
        <PageLoader />
      </MainLayout>
    );
  }

  // Calculate document completion
  const requiredDocs = requirements.filter((r) => r.is_required);
  const uploadedRequiredDocs = requiredDocs.filter((r) =>
    documents.some((d) => d.document_type_id === r.document_type_id)
  );
  const completionPercent = requiredDocs.length
    ? Math.round((uploadedRequiredDocs.length / requiredDocs.length) * 100)
    : 0;

  const tabs = [
    { key: "overview" as const, label: "Overview", icon: Activity },
    { key: "documents" as const, label: "Documents", icon: FileText, badge: documents.length },
    { key: "package" as const, label: "Package", icon: Package },
    { key: "submission" as const, label: "Submission", icon: Send },
    { key: "comments" as const, label: "Comments", icon: MessageSquare },
    { key: "activity" as const, label: "Activity", icon: Activity },
  ];

  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => router.push("/projects")}
          className="mb-4 flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </button>

        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">
                {currentProject.project_name}
              </h1>
              <StatusBadge status={currentProject.status} />
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4" />
                {currentProject.address}, {currentProject.city}
              </span>
              <span className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4" />
                {currentProject.jurisdiction?.name}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                Created {formatDate(currentProject.created_at)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Edit className="mr-2 h-4 w-4" />
              Edit
            </Button>
            <Button variant="outline" size="sm" onClick={handleDelete}>
              <Trash2 className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6 border-b border-slate-200">
        <div className="flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
              {tab.badge !== undefined && (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Left Column - Project Info */}
          <div className="space-y-6 lg:col-span-2">
            {/* Status Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Project Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  {["Draft", "Submitted", "Under Review", "Approved"].map(
                    (stage, i) => {
                      const isActive =
                        i === 0
                          ? currentProject.status === "draft"
                          : i === 1
                          ? currentProject.status === "submitted"
                          : i === 2
                          ? currentProject.status === "under_review"
                          : currentProject.status === "approved";
                      const isPast =
                        (i === 0 && currentProject.status !== "draft") ||
                        (i === 1 &&
                          ["under_review", "approved"].includes(currentProject.status)) ||
                        (i === 2 && currentProject.status === "approved");

                      return (
                        <React.Fragment key={stage}>
                          <div className="flex flex-col items-center">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-full ${
                                isPast
                                  ? "bg-emerald-500 text-white"
                                  : isActive
                                  ? "bg-indigo-500 text-white"
                                  : "bg-slate-100 text-slate-400"
                              }`}
                            >
                              {isPast ? (
                                <CheckCircle2 className="h-5 w-5" />
                              ) : isActive ? (
                                <Clock className="h-5 w-5" />
                              ) : (
                                <span>{i + 1}</span>
                              )}
                            </div>
                            <span
                              className={`mt-2 text-xs font-medium ${
                                isPast || isActive ? "text-slate-900" : "text-slate-400"
                              }`}
                            >
                              {stage}
                            </span>
                          </div>
                          {i < 3 && (
                            <div
                              className={`h-0.5 flex-1 ${
                                isPast ? "bg-emerald-500" : "bg-slate-200"
                              }`}
                            />
                          )}
                        </React.Fragment>
                      );
                    }
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Project Details */}
            <Card>
              <CardHeader>
                <CardTitle>Project Details</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm text-slate-500">Project Type</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {currentProject.project_type?.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-slate-500">Jurisdiction</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {currentProject.jurisdiction?.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-slate-500">Address</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {currentProject.address}
                      <br />
                      {currentProject.city}, {currentProject.state} {currentProject.zip}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-slate-500">APN</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {currentProject.apn || "Not provided"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-slate-500">Owner</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {currentProject.owner_name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-slate-500">Designer</dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {currentProject.designer_name || "Not provided"}
                    </dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Quick Actions */}
          <div className="space-y-6">
            {/* Document Progress */}
            <Card>
              <CardHeader>
                <CardTitle>Document Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={completionPercent} showLabel size="lg" />
                <p className="mt-3 text-sm text-slate-500">
                  {uploadedRequiredDocs.length} of {requiredDocs.length} required
                  documents uploaded
                </p>
                <Button
                  className="mt-4 w-full"
                  variant="outline"
                  onClick={() => setActiveTab("documents")}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Documents
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  className="w-full"
                  variant="outline"
                  disabled={completionPercent < 100}
                >
                  <Package className="mr-2 h-4 w-4" />
                  Compile Package
                </Button>
                <Button
                  className="w-full"
                  disabled={completionPercent < 100}
                >
                  <Send className="mr-2 h-4 w-4" />
                  Submit to Portal
                </Button>
              </CardContent>
            </Card>

            {/* Review Timeline */}
            {currentProject.jurisdiction && (
              <Card>
                <CardHeader>
                  <CardTitle>Expected Timeline</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-slate-400" />
                    <div>
                      <p className="font-medium text-slate-900">
                        {currentProject.jurisdiction.typical_review_days_min}-
                        {currentProject.jurisdiction.typical_review_days_max} days
                      </p>
                      <p className="text-sm text-slate-500">
                        Typical review time for {currentProject.jurisdiction.name}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {activeTab === "documents" && (
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Requirements Checklist */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Requirements Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {requirements.map((req) => {
                    const hasDoc = documents.some(
                      (d) => d.document_type_id === req.document_type_id
                    );
                    return (
                      <div
                        key={req.id}
                        className="flex items-center justify-between rounded-lg border border-slate-100 p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-6 w-6 items-center justify-center rounded-full ${
                              hasDoc
                                ? "bg-emerald-100 text-emerald-600"
                                : "bg-slate-100 text-slate-400"
                            }`}
                          >
                            {hasDoc ? (
                              <CheckCircle2 className="h-4 w-4" />
                            ) : (
                              <AlertCircle className="h-4 w-4" />
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-900">
                              {req.display_name || req.document_type?.name}
                            </p>
                            {req.is_required && (
                              <span className="text-xs text-red-500">Required</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Document Upload & List */}
          <div className="space-y-6 lg:col-span-2">
            <DocumentUploader
              projectId={currentProject.id}
              onUploadComplete={refreshDocuments}
            />

            <Card>
              <CardHeader>
                <CardTitle>Uploaded Documents ({documents.length})</CardTitle>
              </CardHeader>
              <CardContent>
                {documents.length === 0 ? (
                  <EmptyState
                    icon="file"
                    title="No documents yet"
                    description="Upload your project documents to get started"
                  />
                ) : (
                  <div className="space-y-3">
                    {documents.map((doc) => (
                      <motion.div
                        key={doc.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-between rounded-lg border border-slate-200 p-4"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100">
                            <FileText className="h-5 w-5 text-indigo-600" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">
                              {doc.file_name}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                              {doc.document_type && (
                                <Badge variant="primary">
                                  {doc.document_type.name}
                                </Badge>
                              )}
                              <span>{formatFileSize(doc.file_size || 0)}</span>
                              <span>•</span>
                              <span>{formatDateTime(doc.uploaded_at)}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {doc.ai_classification_confidence && (
                            <Badge variant="secondary">
                              AI: {Math.round(doc.ai_classification_confidence * 100)}%
                            </Badge>
                          )}
                          <Button variant="ghost" size="icon">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}

      {activeTab === "package" && (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Submittal Package</CardTitle>
            </CardHeader>
            <CardContent>
              {completionPercent < 100 ? (
                <EmptyState
                  icon="file"
                  title="Complete your documents first"
                  description={`Upload all required documents to compile your submittal package. ${uploadedRequiredDocs.length} of ${requiredDocs.length} documents uploaded.`}
                  action={{
                    label: "Upload Documents",
                    onClick: () => setActiveTab("documents"),
                  }}
                />
              ) : (
                <div className="text-center py-8">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                    <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    Ready to Compile
                  </h3>
                  <p className="mt-2 text-slate-500">
                    All required documents have been uploaded. You can now compile
                    your submittal package.
                  </p>
                  <Button className="mt-6" size="lg">
                    <Package className="mr-2 h-5 w-5" />
                    Compile Package
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "submission" && (
        <Card>
          <CardHeader>
            <CardTitle>Portal Submission</CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon="upload"
              title="No submissions yet"
              description="Compile your package first, then submit to the jurisdiction portal"
            />
          </CardContent>
        </Card>
      )}

      {activeTab === "comments" && (
        <Card>
          <CardHeader>
            <CardTitle>Plan Review Comments</CardTitle>
          </CardHeader>
          <CardContent>
            <EmptyState
              icon="file"
              title="No comments yet"
              description="Plan review comments will appear here after jurisdiction review"
            />
          </CardContent>
        </Card>
      )}

      {activeTab === "activity" && (
        <Card>
          <CardHeader>
            <CardTitle>Activity Log</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100">
                  <Activity className="h-4 w-4 text-indigo-600" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Project created</p>
                  <p className="text-sm text-slate-500">
                    {formatDateTime(currentProject.created_at)}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </MainLayout>
  );
}




