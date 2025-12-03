"use client";

import * as React from "react";
import { useDropzone } from "react-dropzone";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, X, FileText, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { cn, formatFileSize } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/client";

interface DocumentUploaderProps {
  projectId: string;
  onUploadComplete?: () => void;
}

interface UploadingFile {
  file: File;
  progress: number;
  status: "uploading" | "processing" | "complete" | "error";
  error?: string;
}

export function DocumentUploader({
  projectId,
  onUploadComplete,
}: DocumentUploaderProps) {
  const [uploadingFiles, setUploadingFiles] = React.useState<Map<string, UploadingFile>>(
    new Map()
  );

  const onDrop = React.useCallback(
    async (acceptedFiles: File[]) => {
      const supabase = createClient();

      for (const file of acceptedFiles) {
        const fileId = `${file.name}-${Date.now()}`;

        // Add to uploading state
        setUploadingFiles((prev) => {
          const next = new Map(prev);
          next.set(fileId, { file, progress: 0, status: "uploading" });
          return next;
        });

        try {
          // Upload to Supabase Storage
          const fileName = `${projectId}/${Date.now()}-${file.name}`;
          const { data: uploadData, error: uploadError } = await supabase.storage
            .from("documents")
            .upload(fileName, file, {
              cacheControl: "3600",
              upsert: false,
            });

          if (uploadError) throw uploadError;

          // Update status to processing
          setUploadingFiles((prev) => {
            const next = new Map(prev);
            next.set(fileId, { file, progress: 100, status: "processing" });
            return next;
          });

          // Create document record
          const { error: dbError } = await (supabase.from("documents") as any).insert({
            project_id: projectId,
            file_name: file.name,
            file_path: uploadData.path,
            file_size: file.size,
            file_type: file.type,
            validation_status: "pending",
          });

          if (dbError) throw dbError;

          // Mark as complete
          setUploadingFiles((prev) => {
            const next = new Map(prev);
            next.set(fileId, { file, progress: 100, status: "complete" });
            return next;
          });

          // Trigger AI classification (async, don't wait)
          fetch(`/api/documents/classify`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ projectId, filePath: uploadData.path }),
          }).catch(console.error);

          // Remove from list after delay
          setTimeout(() => {
            setUploadingFiles((prev) => {
              const next = new Map(prev);
              next.delete(fileId);
              return next;
            });
          }, 3000);
        } catch (error) {
          console.error("Upload error:", error);
          setUploadingFiles((prev) => {
            const next = new Map(prev);
            next.set(fileId, {
              file,
              progress: 0,
              status: "error",
              error: error instanceof Error ? error.message : "Upload failed",
            });
            return next;
          });
        }
      }

      onUploadComplete?.();
    },
    [projectId, onUploadComplete]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "image/*": [".png", ".jpg", ".jpeg"],
    },
    maxSize: 100 * 1024 * 1024, // 100MB
  });

  const removeFile = (fileId: string) => {
    setUploadingFiles((prev) => {
      const next = new Map(prev);
      next.delete(fileId);
      return next;
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Upload Documents</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Dropzone */}
        <div
          {...getRootProps()}
          className={cn(
            "relative rounded-xl border-2 border-dashed p-8 text-center transition-all cursor-pointer",
            isDragActive
              ? "border-indigo-500 bg-indigo-50"
              : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
          )}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "mb-4 flex h-14 w-14 items-center justify-center rounded-xl transition-colors",
                isDragActive ? "bg-indigo-100" : "bg-slate-100"
              )}
            >
              <Upload
                className={cn(
                  "h-7 w-7",
                  isDragActive ? "text-indigo-600" : "text-slate-400"
                )}
              />
            </div>
            <p className="text-lg font-medium text-slate-900">
              {isDragActive ? "Drop files here" : "Drag & drop files"}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              or click to browse • PDF, PNG, JPG up to 100MB
            </p>
          </div>
        </div>

        {/* Uploading Files */}
        <AnimatePresence>
          {uploadingFiles.size > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 space-y-3"
            >
              {Array.from(uploadingFiles.entries()).map(([id, upload]) => (
                <motion.div
                  key={id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex items-center gap-4 rounded-lg border border-slate-200 p-4"
                >
                  <div
                    className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      upload.status === "complete"
                        ? "bg-emerald-100"
                        : upload.status === "error"
                        ? "bg-red-100"
                        : "bg-indigo-100"
                    )}
                  >
                    {upload.status === "uploading" || upload.status === "processing" ? (
                      <Loader2 className="h-5 w-5 animate-spin text-indigo-600" />
                    ) : upload.status === "complete" ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    ) : upload.status === "error" ? (
                      <AlertCircle className="h-5 w-5 text-red-600" />
                    ) : (
                      <FileText className="h-5 w-5 text-indigo-600" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium text-slate-900">
                      {upload.file.name}
                    </p>
                    <p className="text-sm text-slate-500">
                      {upload.status === "uploading" && "Uploading..."}
                      {upload.status === "processing" && "Processing with AI..."}
                      {upload.status === "complete" && "Upload complete"}
                      {upload.status === "error" && (upload.error || "Upload failed")}
                      {" • "}
                      {formatFileSize(upload.file.size)}
                    </p>
                    {(upload.status === "uploading" || upload.status === "processing") && (
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width:
                              upload.status === "processing" ? "100%" : `${upload.progress}%`,
                          }}
                          className="h-full rounded-full bg-indigo-500"
                        />
                      </div>
                    )}
                  </div>

                  {upload.status === "error" && (
                    <button
                      onClick={() => removeFile(id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}

