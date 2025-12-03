"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  User,
  FileCheck,
  Building2,
  Home,
  CheckCircle2,
} from "lucide-react";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StepProgress } from "@/components/ui/progress";
import { useProjectStore } from "@/stores/project-store";
import { useAuthStore } from "@/stores/auth-store";
import { createClient } from "@/lib/supabase/client";
import type { Jurisdiction, ProjectType } from "@/types/database";

const steps = ["Project Details", "Location", "Owner Info", "Review"];

// Form schemas for each step
const step1Schema = z.object({
  project_name: z.string().min(1, "Project name is required"),
  project_type_id: z.string().min(1, "Please select a project type"),
  jurisdiction_id: z.string().min(1, "Please select a jurisdiction"),
});

const step2Schema = z.object({
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  zip: z.string().min(5, "Valid ZIP code required"),
  apn: z.string().optional(),
  lot_size: z.string().optional(),
  is_corner_lot: z.boolean().optional(),
});

const step3Schema = z.object({
  owner_name: z.string().min(1, "Owner name is required"),
  owner_email: z.string().email("Valid email required").optional().or(z.literal("")),
  owner_phone: z.string().optional(),
  designer_name: z.string().optional(),
});

type Step1Form = z.infer<typeof step1Schema>;
type Step2Form = z.infer<typeof step2Schema>;
type Step3Form = z.infer<typeof step3Schema>;

export default function NewProjectPage() {
  const router = useRouter();
  const { profile } = useAuthStore();
  const { createProject } = useProjectStore();
  const [currentStep, setCurrentStep] = React.useState(0);
  const [isLoading, setIsLoading] = React.useState(false);
  const [jurisdictions, setJurisdictions] = React.useState<Jurisdiction[]>([]);
  const [projectTypes, setProjectTypes] = React.useState<ProjectType[]>([]);

  // Form state
  const [formData, setFormData] = React.useState({
    project_name: "",
    project_type_id: "",
    jurisdiction_id: "",
    address: "",
    city: "",
    zip: "",
    apn: "",
    lot_size: "",
    is_corner_lot: false,
    owner_name: "",
    owner_email: "",
    owner_phone: "",
    designer_name: profile?.full_name || "",
  });

  // Forms for each step
  const step1Form = useForm<Step1Form>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      project_name: formData.project_name,
      project_type_id: formData.project_type_id,
      jurisdiction_id: formData.jurisdiction_id,
    },
  });

  const step2Form = useForm<Step2Form>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      address: formData.address,
      city: formData.city,
      zip: formData.zip,
      apn: formData.apn,
      lot_size: formData.lot_size,
      is_corner_lot: formData.is_corner_lot,
    },
  });

  const step3Form = useForm<Step3Form>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      owner_name: formData.owner_name,
      owner_email: formData.owner_email,
      owner_phone: formData.owner_phone,
      designer_name: formData.designer_name,
    },
  });

  // Fetch jurisdictions and project types
  React.useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient();

      const [jurisdictionsRes, projectTypesRes] = await Promise.all([
        supabase.from("jurisdictions").select("*").eq("is_active", true).order("name"),
        supabase.from("project_types").select("*").eq("is_active", true).order("name"),
      ]);

      if (jurisdictionsRes.data) setJurisdictions(jurisdictionsRes.data);
      if (projectTypesRes.data) setProjectTypes(projectTypesRes.data);
    };

    fetchData();
  }, []);

  const handleNext = async () => {
    let isValid = false;

    switch (currentStep) {
      case 0:
        isValid = await step1Form.trigger();
        if (isValid) {
          setFormData((prev) => ({ ...prev, ...step1Form.getValues() }));
        }
        break;
      case 1:
        isValid = await step2Form.trigger();
        if (isValid) {
          setFormData((prev) => ({ ...prev, ...step2Form.getValues() }));
        }
        break;
      case 2:
        isValid = await step3Form.trigger();
        if (isValid) {
          setFormData((prev) => ({ ...prev, ...step3Form.getValues() }));
        }
        break;
      default:
        isValid = true;
    }

    if (isValid && currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        throw new Error("Not authenticated");
      }

      const projectData = {
        user_id: user.id,
        project_name: formData.project_name,
        project_type_id: formData.project_type_id,
        jurisdiction_id: formData.jurisdiction_id,
        address: formData.address,
        city: formData.city,
        state: "CA",
        zip: formData.zip,
        apn: formData.apn || null,
        lot_size: formData.lot_size ? parseFloat(formData.lot_size) : null,
        is_corner_lot: formData.is_corner_lot,
        owner_name: formData.owner_name,
        owner_email: formData.owner_email || null,
        owner_phone: formData.owner_phone || null,
        designer_name: formData.designer_name || null,
        status: "draft" as const,
      };

      const project = await createProject(projectData);

      if (project) {
        router.push(`/projects/${project.id}`);
      }
    } catch (error) {
      console.error("Error creating project:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const selectedJurisdiction = jurisdictions.find(
    (j) => j.id === formData.jurisdiction_id
  );
  const selectedProjectType = projectTypes.find(
    (pt) => pt.id === formData.project_type_id
  );

  return (
    <MainLayout>
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="mb-4 flex items-center gap-2 text-sm text-slate-500 hover:text-slate-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </button>
          <h1 className="text-2xl font-bold text-slate-900">Create New Project</h1>
          <p className="mt-1 text-slate-500">
            Set up your permit application in a few simple steps
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <StepProgress steps={steps} currentStep={currentStep} />
        </div>

        {/* Form Steps */}
        <Card>
          <CardContent className="p-8">
            <AnimatePresence mode="wait">
              {/* Step 1: Project Details */}
              {currentStep === 0 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100">
                      <FileCheck className="h-5 w-5 text-indigo-600" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        Project Details
                      </h2>
                      <p className="text-sm text-slate-500">
                        Basic information about your project
                      </p>
                    </div>
                  </div>

                  <Input
                    label="Project Name"
                    placeholder="e.g., 123 Oak Street ADU"
                    error={step1Form.formState.errors.project_name?.message}
                    {...step1Form.register("project_name")}
                  />

                  <Select
                    label="Project Type"
                    placeholder="Select project type"
                    options={projectTypes.map((pt) => ({
                      value: pt.id,
                      label: pt.name,
                    }))}
                    error={step1Form.formState.errors.project_type_id?.message}
                    {...step1Form.register("project_type_id")}
                  />

                  <Select
                    label="Jurisdiction"
                    placeholder="Select jurisdiction"
                    options={jurisdictions.map((j) => ({
                      value: j.id,
                      label: j.name,
                    }))}
                    error={step1Form.formState.errors.jurisdiction_id?.message}
                    {...step1Form.register("jurisdiction_id")}
                  />
                </motion.div>
              )}

              {/* Step 2: Location */}
              {currentStep === 1 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100">
                      <MapPin className="h-5 w-5 text-violet-600" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        Project Location
                      </h2>
                      <p className="text-sm text-slate-500">
                        Property address and details
                      </p>
                    </div>
                  </div>

                  <Input
                    label="Street Address"
                    placeholder="123 Main Street"
                    error={step2Form.formState.errors.address?.message}
                    {...step2Form.register("address")}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="City"
                      placeholder="Sacramento"
                      error={step2Form.formState.errors.city?.message}
                      {...step2Form.register("city")}
                    />
                    <Input
                      label="ZIP Code"
                      placeholder="95814"
                      error={step2Form.formState.errors.zip?.message}
                      {...step2Form.register("zip")}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="APN (Optional)"
                      placeholder="123-456-789"
                      hint="Assessor's Parcel Number"
                      {...step2Form.register("apn")}
                    />
                    <Input
                      label="Lot Size (Optional)"
                      placeholder="5000"
                      hint="Square feet"
                      {...step2Form.register("lot_size")}
                    />
                  </div>

                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                      {...step2Form.register("is_corner_lot")}
                    />
                    <span className="text-sm text-slate-700">
                      This is a corner lot
                    </span>
                  </label>
                </motion.div>
              )}

              {/* Step 3: Owner Info */}
              {currentStep === 2 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100">
                      <User className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        Owner & Team
                      </h2>
                      <p className="text-sm text-slate-500">
                        Property owner and project team info
                      </p>
                    </div>
                  </div>

                  <Input
                    label="Property Owner Name"
                    placeholder="John Smith"
                    error={step3Form.formState.errors.owner_name?.message}
                    {...step3Form.register("owner_name")}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Owner Email (Optional)"
                      type="email"
                      placeholder="owner@example.com"
                      error={step3Form.formState.errors.owner_email?.message}
                      {...step3Form.register("owner_email")}
                    />
                    <Input
                      label="Owner Phone (Optional)"
                      placeholder="(555) 123-4567"
                      {...step3Form.register("owner_phone")}
                    />
                  </div>

                  <Input
                    label="Designer/Architect Name"
                    placeholder="Your name or firm"
                    {...step3Form.register("designer_name")}
                  />
                </motion.div>
              )}

              {/* Step 4: Review */}
              {currentStep === 3 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100">
                      <CheckCircle2 className="h-5 w-5 text-amber-600" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-slate-900">
                        Review & Create
                      </h2>
                      <p className="text-sm text-slate-500">
                        Confirm your project details
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="rounded-lg bg-slate-50 p-4">
                      <h3 className="mb-3 text-sm font-semibold text-slate-700">
                        Project Details
                      </h3>
                      <dl className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-slate-500">Project Name</dt>
                          <dd className="font-medium text-slate-900">
                            {formData.project_name}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-500">Type</dt>
                          <dd className="font-medium text-slate-900">
                            {selectedProjectType?.name}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt className="text-slate-500">Jurisdiction</dt>
                          <dd className="font-medium text-slate-900">
                            {selectedJurisdiction?.name}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4">
                      <h3 className="mb-3 text-sm font-semibold text-slate-700">
                        Location
                      </h3>
                      <dl className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-slate-500">Address</dt>
                          <dd className="font-medium text-slate-900">
                            {formData.address}, {formData.city}, CA {formData.zip}
                          </dd>
                        </div>
                        {formData.apn && (
                          <div className="flex justify-between">
                            <dt className="text-slate-500">APN</dt>
                            <dd className="font-medium text-slate-900">
                              {formData.apn}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4">
                      <h3 className="mb-3 text-sm font-semibold text-slate-700">
                        Owner & Team
                      </h3>
                      <dl className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-slate-500">Owner</dt>
                          <dd className="font-medium text-slate-900">
                            {formData.owner_name}
                          </dd>
                        </div>
                        {formData.designer_name && (
                          <div className="flex justify-between">
                            <dt className="text-slate-500">Designer</dt>
                            <dd className="font-medium text-slate-900">
                              {formData.designer_name}
                            </dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-6">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>

              {currentStep < steps.length - 1 ? (
                <Button onClick={handleNext}>
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={handleSubmit} isLoading={isLoading}>
                  Create Project
                  <CheckCircle2 className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  );
}




