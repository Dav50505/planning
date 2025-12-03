export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          firm_name: string | null;
          license_number: string | null;
          phone: string | null;
          avatar_url: string | null;
          stripe_customer_id: string | null;
          subscription_tier: "free" | "basic" | "pro";
          subscription_status: "active" | "canceled" | "past_due" | "trialing";
          preferred_jurisdictions: string[] | null;
          preferred_project_types: string[] | null;
          onboarding_completed: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          firm_name?: string | null;
          license_number?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          stripe_customer_id?: string | null;
          subscription_tier?: "free" | "basic" | "pro";
          subscription_status?: "active" | "canceled" | "past_due" | "trialing";
          preferred_jurisdictions?: string[] | null;
          preferred_project_types?: string[] | null;
          onboarding_completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          firm_name?: string | null;
          license_number?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          stripe_customer_id?: string | null;
          subscription_tier?: "free" | "basic" | "pro";
          subscription_status?: "active" | "canceled" | "past_due" | "trialing";
          preferred_jurisdictions?: string[] | null;
          preferred_project_types?: string[] | null;
          onboarding_completed?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      jurisdictions: {
        Row: {
          id: string;
          name: string;
          short_name: string | null;
          type: "city" | "county" | "town";
          state: string;
          county: string | null;
          portal_url: string | null;
          portal_login_type: "username_password" | "sso" | "manual" | "email" | null;
          submission_method: "online_portal" | "email" | "in_person" | "mail" | null;
          automation_status: "available" | "unavailable" | "beta" | "maintenance";
          typical_review_days_min: number | null;
          typical_review_days_max: number | null;
          notes: string | null;
          contact_email: string | null;
          contact_phone: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          short_name?: string | null;
          type: "city" | "county" | "town";
          state?: string;
          county?: string | null;
          portal_url?: string | null;
          portal_login_type?: "username_password" | "sso" | "manual" | "email" | null;
          submission_method?: "online_portal" | "email" | "in_person" | "mail" | null;
          automation_status?: "available" | "unavailable" | "beta" | "maintenance";
          typical_review_days_min?: number | null;
          typical_review_days_max?: number | null;
          notes?: string | null;
          contact_email?: string | null;
          contact_phone?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          short_name?: string | null;
          type?: "city" | "county" | "town";
          state?: string;
          county?: string | null;
          portal_url?: string | null;
          portal_login_type?: "username_password" | "sso" | "manual" | "email" | null;
          submission_method?: "online_portal" | "email" | "in_person" | "mail" | null;
          automation_status?: "available" | "unavailable" | "beta" | "maintenance";
          typical_review_days_min?: number | null;
          typical_review_days_max?: number | null;
          notes?: string | null;
          contact_email?: string | null;
          contact_phone?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      project_types: {
        Row: {
          id: string;
          name: string;
          short_name: string;
          description: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          short_name: string;
          description?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          short_name?: string;
          description?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      document_types: {
        Row: {
          id: string;
          name: string;
          short_name: string;
          description: string | null;
          category: "architectural" | "structural" | "mep" | "civil" | "compliance" | "administrative";
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          short_name: string;
          description?: string | null;
          category: "architectural" | "structural" | "mep" | "civil" | "compliance" | "administrative";
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          short_name?: string;
          description?: string | null;
          category?: "architectural" | "structural" | "mep" | "civil" | "compliance" | "administrative";
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      jurisdiction_requirements: {
        Row: {
          id: string;
          jurisdiction_id: string;
          project_type_id: string;
          document_type_id: string;
          display_name: string | null;
          description: string | null;
          is_required: boolean;
          order_index: number;
          notes: string | null;
          special_conditions: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          jurisdiction_id: string;
          project_type_id: string;
          document_type_id: string;
          display_name?: string | null;
          description?: string | null;
          is_required?: boolean;
          order_index?: number;
          notes?: string | null;
          special_conditions?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          jurisdiction_id?: string;
          project_type_id?: string;
          document_type_id?: string;
          display_name?: string | null;
          description?: string | null;
          is_required?: boolean;
          order_index?: number;
          notes?: string | null;
          special_conditions?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      projects: {
        Row: {
          id: string;
          user_id: string;
          project_name: string;
          project_type_id: string;
          jurisdiction_id: string;
          address: string;
          city: string;
          state: string;
          zip: string;
          apn: string | null;
          lot_size: number | null;
          is_corner_lot: boolean;
          has_existing_structures: boolean;
          owner_name: string;
          owner_email: string | null;
          owner_phone: string | null;
          designer_name: string | null;
          designer_license: string | null;
          structural_engineer: string | null;
          other_consultants: string | null;
          status: "draft" | "ready_to_submit" | "submitted" | "under_review" | "corrections_required" | "approved" | "on_hold" | "rejected" | "expired";
          portal_confirmation_number: string | null;
          submission_date: string | null;
          approval_date: string | null;
          portal_credentials_id: string | null;
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          project_name: string;
          project_type_id: string;
          jurisdiction_id: string;
          address: string;
          city: string;
          state?: string;
          zip: string;
          apn?: string | null;
          lot_size?: number | null;
          is_corner_lot?: boolean;
          has_existing_structures?: boolean;
          owner_name: string;
          owner_email?: string | null;
          owner_phone?: string | null;
          designer_name?: string | null;
          designer_license?: string | null;
          structural_engineer?: string | null;
          other_consultants?: string | null;
          status?: "draft" | "ready_to_submit" | "submitted" | "under_review" | "corrections_required" | "approved" | "on_hold" | "rejected" | "expired";
          portal_confirmation_number?: string | null;
          submission_date?: string | null;
          approval_date?: string | null;
          portal_credentials_id?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          project_name?: string;
          project_type_id?: string;
          jurisdiction_id?: string;
          address?: string;
          city?: string;
          state?: string;
          zip?: string;
          apn?: string | null;
          lot_size?: number | null;
          is_corner_lot?: boolean;
          has_existing_structures?: boolean;
          owner_name?: string;
          owner_email?: string | null;
          owner_phone?: string | null;
          designer_name?: string | null;
          designer_license?: string | null;
          structural_engineer?: string | null;
          other_consultants?: string | null;
          status?: "draft" | "ready_to_submit" | "submitted" | "under_review" | "corrections_required" | "approved" | "on_hold" | "rejected" | "expired";
          portal_confirmation_number?: string | null;
          submission_date?: string | null;
          approval_date?: string | null;
          portal_credentials_id?: string | null;
          notes?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      documents: {
        Row: {
          id: string;
          project_id: string;
          document_type_id: string | null;
          file_name: string;
          file_path: string;
          file_size: number | null;
          file_type: string | null;
          page_count: number | null;
          ai_classified_type_id: string | null;
          ai_classification_confidence: number | null;
          ai_extracted_metadata: Json | null;
          user_confirmed_classification: boolean;
          validation_status: "pending" | "valid" | "issues_detected" | "skipped";
          validation_issues: Json | null;
          is_active: boolean;
          uploaded_at: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          document_type_id?: string | null;
          file_name: string;
          file_path: string;
          file_size?: number | null;
          file_type?: string | null;
          page_count?: number | null;
          ai_classified_type_id?: string | null;
          ai_classification_confidence?: number | null;
          ai_extracted_metadata?: Json | null;
          user_confirmed_classification?: boolean;
          validation_status?: "pending" | "valid" | "issues_detected" | "skipped";
          validation_issues?: Json | null;
          is_active?: boolean;
          uploaded_at?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          document_type_id?: string | null;
          file_name?: string;
          file_path?: string;
          file_size?: number | null;
          file_type?: string | null;
          page_count?: number | null;
          ai_classified_type_id?: string | null;
          ai_classification_confidence?: number | null;
          ai_extracted_metadata?: Json | null;
          user_confirmed_classification?: boolean;
          validation_status?: "pending" | "valid" | "issues_detected" | "skipped";
          validation_issues?: Json | null;
          is_active?: boolean;
          uploaded_at?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      compiled_packages: {
        Row: {
          id: string;
          project_id: string;
          file_name: string;
          file_path: string;
          file_size: number | null;
          page_count: number | null;
          documents_included: string[] | null;
          cover_sheet_included: boolean;
          compilation_settings: Json | null;
          version: number;
          is_current: boolean;
          compiled_at: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          file_name: string;
          file_path: string;
          file_size?: number | null;
          page_count?: number | null;
          documents_included?: string[] | null;
          cover_sheet_included?: boolean;
          compilation_settings?: Json | null;
          version?: number;
          is_current?: boolean;
          compiled_at?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          file_name?: string;
          file_path?: string;
          file_size?: number | null;
          page_count?: number | null;
          documents_included?: string[] | null;
          cover_sheet_included?: boolean;
          compilation_settings?: Json | null;
          version?: number;
          is_current?: boolean;
          compiled_at?: string;
          created_at?: string;
        };
      };
      portal_submissions: {
        Row: {
          id: string;
          project_id: string;
          package_id: string | null;
          submission_method: "automated" | "manual" | null;
          status: "pending" | "in_progress" | "success" | "failed" | "manual_required";
          confirmation_number: string | null;
          portal_response: Json | null;
          error_message: string | null;
          error_details: Json | null;
          screenshot_path: string | null;
          started_at: string | null;
          completed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          package_id?: string | null;
          submission_method?: "automated" | "manual" | null;
          status?: "pending" | "in_progress" | "success" | "failed" | "manual_required";
          confirmation_number?: string | null;
          portal_response?: Json | null;
          error_message?: string | null;
          error_details?: Json | null;
          screenshot_path?: string | null;
          started_at?: string | null;
          completed_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          package_id?: string | null;
          submission_method?: "automated" | "manual" | null;
          status?: "pending" | "in_progress" | "success" | "failed" | "manual_required";
          confirmation_number?: string | null;
          portal_response?: Json | null;
          error_message?: string | null;
          error_details?: Json | null;
          screenshot_path?: string | null;
          started_at?: string | null;
          completed_at?: string | null;
          created_at?: string;
        };
      };
      plan_review_comments: {
        Row: {
          id: string;
          project_id: string;
          original_text: string;
          comment_number: string | null;
          source_document_path: string | null;
          discipline: "building" | "structural" | "electrical" | "plumbing" | "mechanical" | "fire" | "planning" | "other" | null;
          severity: "critical" | "standard" | "minor" | "informational" | null;
          plain_english_translation: string | null;
          suggested_action: string | null;
          response_text: string | null;
          response_status: "pending" | "in_progress" | "addressed" | "not_applicable";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id: string;
          original_text: string;
          comment_number?: string | null;
          source_document_path?: string | null;
          discipline?: "building" | "structural" | "electrical" | "plumbing" | "mechanical" | "fire" | "planning" | "other" | null;
          severity?: "critical" | "standard" | "minor" | "informational" | null;
          plain_english_translation?: string | null;
          suggested_action?: string | null;
          response_text?: string | null;
          response_status?: "pending" | "in_progress" | "addressed" | "not_applicable";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string;
          original_text?: string;
          comment_number?: string | null;
          source_document_path?: string | null;
          discipline?: "building" | "structural" | "electrical" | "plumbing" | "mechanical" | "fire" | "planning" | "other" | null;
          severity?: "critical" | "standard" | "minor" | "informational" | null;
          plain_english_translation?: string | null;
          suggested_action?: string | null;
          response_text?: string | null;
          response_status?: "pending" | "in_progress" | "addressed" | "not_applicable";
          created_at?: string;
          updated_at?: string;
        };
      };
      activity_log: {
        Row: {
          id: string;
          project_id: string | null;
          user_id: string | null;
          action: string;
          action_category: "project" | "document" | "package" | "submission" | "comment" | "billing" | "system" | null;
          description: string | null;
          metadata: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          project_id?: string | null;
          user_id?: string | null;
          action: string;
          action_category?: "project" | "document" | "package" | "submission" | "comment" | "billing" | "system" | null;
          description?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          project_id?: string | null;
          user_id?: string | null;
          action?: string;
          action_category?: "project" | "document" | "package" | "submission" | "comment" | "billing" | "system" | null;
          description?: string | null;
          metadata?: Json | null;
          created_at?: string;
        };
      };
      payments: {
        Row: {
          id: string;
          user_id: string;
          project_id: string | null;
          stripe_payment_intent_id: string | null;
          stripe_subscription_id: string | null;
          stripe_invoice_id: string | null;
          amount: number;
          currency: string;
          payment_type: "one_time" | "subscription" | "refund" | null;
          status: "pending" | "processing" | "succeeded" | "failed" | "refunded" | "canceled" | null;
          description: string | null;
          metadata: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          project_id?: string | null;
          stripe_payment_intent_id?: string | null;
          stripe_subscription_id?: string | null;
          stripe_invoice_id?: string | null;
          amount: number;
          currency?: string;
          payment_type?: "one_time" | "subscription" | "refund" | null;
          status?: "pending" | "processing" | "succeeded" | "failed" | "refunded" | "canceled" | null;
          description?: string | null;
          metadata?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          project_id?: string | null;
          stripe_payment_intent_id?: string | null;
          stripe_subscription_id?: string | null;
          stripe_invoice_id?: string | null;
          amount?: number;
          currency?: string;
          payment_type?: "one_time" | "subscription" | "refund" | null;
          status?: "pending" | "processing" | "succeeded" | "failed" | "refunded" | "canceled" | null;
          description?: string | null;
          metadata?: Json | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
};

// Helper types
export type Tables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Row"];
export type InsertTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Insert"];
export type UpdateTables<T extends keyof Database["public"]["Tables"]> =
  Database["public"]["Tables"][T]["Update"];

// Convenience types
export type Profile = Tables<"profiles">;
export type Jurisdiction = Tables<"jurisdictions">;
export type ProjectType = Tables<"project_types">;
export type DocumentType = Tables<"document_types">;
export type JurisdictionRequirement = Tables<"jurisdiction_requirements">;
export type Project = Tables<"projects">;
export type Document = Tables<"documents">;
export type CompiledPackage = Tables<"compiled_packages">;
export type PortalSubmission = Tables<"portal_submissions">;
export type PlanReviewComment = Tables<"plan_review_comments">;
export type ActivityLog = Tables<"activity_log">;
export type Payment = Tables<"payments">;

// Extended types with relations
export type ProjectWithRelations = Project & {
  jurisdiction?: Jurisdiction;
  project_type?: ProjectType;
  documents?: Document[];
  compiled_packages?: CompiledPackage[];
  portal_submissions?: PortalSubmission[];
};

export type JurisdictionRequirementWithType = JurisdictionRequirement & {
  document_type?: DocumentType;
};

export type DocumentWithType = Document & {
  document_type?: DocumentType;
  ai_classified_type?: DocumentType;
};




