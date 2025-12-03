-- =====================================================
-- PERMITFLOW DATABASE SCHEMA
-- =====================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- -----------------------------------------------------
-- PROFILES (extends Supabase auth.users)
-- -----------------------------------------------------
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    firm_name TEXT,
    license_number TEXT,
    phone TEXT,
    avatar_url TEXT,
    stripe_customer_id TEXT UNIQUE,
    subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'basic', 'pro')),
    subscription_status TEXT DEFAULT 'active' CHECK (subscription_status IN ('active', 'canceled', 'past_due', 'trialing')),
    preferred_jurisdictions UUID[],
    preferred_project_types UUID[],
    onboarding_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- JURISDICTIONS
-- -----------------------------------------------------
CREATE TABLE public.jurisdictions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    short_name TEXT,
    type TEXT NOT NULL CHECK (type IN ('city', 'county', 'town')),
    state TEXT DEFAULT 'CA',
    county TEXT,
    portal_url TEXT,
    portal_login_type TEXT CHECK (portal_login_type IN ('username_password', 'sso', 'manual', 'email')),
    submission_method TEXT CHECK (submission_method IN ('online_portal', 'email', 'in_person', 'mail')),
    automation_status TEXT DEFAULT 'unavailable' CHECK (automation_status IN ('available', 'unavailable', 'beta', 'maintenance')),
    typical_review_days_min INTEGER,
    typical_review_days_max INTEGER,
    notes TEXT,
    contact_email TEXT,
    contact_phone TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- PROJECT TYPES
-- -----------------------------------------------------
CREATE TABLE public.project_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    short_name TEXT NOT NULL,
    description TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- DOCUMENT TYPES
-- -----------------------------------------------------
CREATE TABLE public.document_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    short_name TEXT NOT NULL,
    description TEXT,
    category TEXT CHECK (category IN ('architectural', 'structural', 'mep', 'civil', 'compliance', 'administrative')),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- JURISDICTION REQUIREMENTS
-- -----------------------------------------------------
CREATE TABLE public.jurisdiction_requirements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    jurisdiction_id UUID NOT NULL REFERENCES public.jurisdictions(id) ON DELETE CASCADE,
    project_type_id UUID NOT NULL REFERENCES public.project_types(id) ON DELETE CASCADE,
    document_type_id UUID NOT NULL REFERENCES public.document_types(id) ON DELETE CASCADE,
    display_name TEXT,
    description TEXT,
    is_required BOOLEAN DEFAULT TRUE,
    order_index INTEGER DEFAULT 0,
    notes TEXT,
    special_conditions JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(jurisdiction_id, project_type_id, document_type_id)
);

-- -----------------------------------------------------
-- PROJECTS
-- -----------------------------------------------------
CREATE TABLE public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    project_name TEXT NOT NULL,
    project_type_id UUID NOT NULL REFERENCES public.project_types(id),
    jurisdiction_id UUID NOT NULL REFERENCES public.jurisdictions(id),
    
    -- Address info
    address TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT DEFAULT 'CA',
    zip TEXT NOT NULL,
    apn TEXT,
    
    -- Lot details
    lot_size NUMERIC,
    is_corner_lot BOOLEAN DEFAULT FALSE,
    has_existing_structures BOOLEAN DEFAULT FALSE,
    
    -- Owner/client info
    owner_name TEXT NOT NULL,
    owner_email TEXT,
    owner_phone TEXT,
    
    -- Project team
    designer_name TEXT,
    designer_license TEXT,
    structural_engineer TEXT,
    other_consultants TEXT,
    
    -- Status
    status TEXT DEFAULT 'draft' CHECK (status IN (
        'draft', 'ready_to_submit', 'submitted', 'under_review', 
        'corrections_required', 'approved', 'on_hold', 'rejected', 'expired'
    )),
    
    -- Submission details
    portal_confirmation_number TEXT,
    submission_date TIMESTAMPTZ,
    approval_date TIMESTAMPTZ,
    
    -- Portal credentials (encrypted reference)
    portal_credentials_id UUID,
    
    -- Metadata
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- DOCUMENTS
-- -----------------------------------------------------
CREATE TABLE public.documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
    document_type_id UUID REFERENCES public.document_types(id),
    
    -- File info
    file_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_size INTEGER,
    file_type TEXT,
    page_count INTEGER,
    
    -- AI classification
    ai_classified_type_id UUID REFERENCES public.document_types(id),
    ai_classification_confidence NUMERIC(3,2),
    ai_extracted_metadata JSONB,
    user_confirmed_classification BOOLEAN DEFAULT FALSE,
    
    -- Validation
    validation_status TEXT DEFAULT 'pending' CHECK (validation_status IN ('pending', 'valid', 'issues_detected', 'skipped')),
    validation_issues JSONB,
    
    -- Status
    is_active BOOLEAN DEFAULT TRUE,
    uploaded_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- COMPILED PACKAGES
-- -----------------------------------------------------
CREATE TABLE public.compiled_packages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
    
    -- File info
    file_name TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_size INTEGER,
    page_count INTEGER,
    
    -- Compilation details
    documents_included UUID[],
    cover_sheet_included BOOLEAN DEFAULT TRUE,
    compilation_settings JSONB,
    
    -- Status
    version INTEGER DEFAULT 1,
    is_current BOOLEAN DEFAULT TRUE,
    compiled_at TIMESTAMPTZ DEFAULT NOW(),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- PORTAL SUBMISSIONS
-- -----------------------------------------------------
CREATE TABLE public.portal_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
    package_id UUID REFERENCES public.compiled_packages(id),
    
    -- Submission details
    submission_method TEXT CHECK (submission_method IN ('automated', 'manual')),
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'success', 'failed', 'manual_required')),
    
    -- Results
    confirmation_number TEXT,
    portal_response JSONB,
    error_message TEXT,
    error_details JSONB,
    screenshot_path TEXT,
    
    -- Timing
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- PLAN REVIEW COMMENTS
-- -----------------------------------------------------
CREATE TABLE public.plan_review_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
    
    -- Original comment
    original_text TEXT NOT NULL,
    comment_number TEXT,
    source_document_path TEXT,
    
    -- AI processing
    discipline TEXT CHECK (discipline IN ('building', 'structural', 'electrical', 'plumbing', 'mechanical', 'fire', 'planning', 'other')),
    severity TEXT CHECK (severity IN ('critical', 'standard', 'minor', 'informational')),
    plain_english_translation TEXT,
    suggested_action TEXT,
    
    -- Response tracking
    response_text TEXT,
    response_status TEXT DEFAULT 'pending' CHECK (response_status IN ('pending', 'in_progress', 'addressed', 'not_applicable')),
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- ACTIVITY LOG
-- -----------------------------------------------------
CREATE TABLE public.activity_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    
    action TEXT NOT NULL,
    action_category TEXT CHECK (action_category IN ('project', 'document', 'package', 'submission', 'comment', 'billing', 'system')),
    description TEXT,
    metadata JSONB,
    
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- PAYMENTS
-- -----------------------------------------------------
CREATE TABLE public.payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    project_id UUID REFERENCES public.projects(id) ON DELETE SET NULL,
    
    -- Stripe references
    stripe_payment_intent_id TEXT,
    stripe_subscription_id TEXT,
    stripe_invoice_id TEXT,
    
    -- Payment details
    amount INTEGER NOT NULL,
    currency TEXT DEFAULT 'usd',
    payment_type TEXT CHECK (payment_type IN ('one_time', 'subscription', 'refund')),
    status TEXT CHECK (status IN ('pending', 'processing', 'succeeded', 'failed', 'refunded', 'canceled')),
    
    -- Description
    description TEXT,
    metadata JSONB,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- -----------------------------------------------------
-- PORTAL CREDENTIALS (encrypted)
-- -----------------------------------------------------
CREATE TABLE public.portal_credentials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    jurisdiction_id UUID NOT NULL REFERENCES public.jurisdictions(id) ON DELETE CASCADE,
    
    -- Encrypted credentials
    encrypted_username TEXT NOT NULL,
    encrypted_password TEXT NOT NULL,
    encryption_key_id TEXT NOT NULL,
    
    -- Metadata
    last_used_at TIMESTAMPTZ,
    last_success_at TIMESTAMPTZ,
    is_valid BOOLEAN DEFAULT TRUE,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, jurisdiction_id)
);

-- -----------------------------------------------------
-- INDEXES
-- -----------------------------------------------------
CREATE INDEX idx_projects_user_id ON public.projects(user_id);
CREATE INDEX idx_projects_status ON public.projects(status);
CREATE INDEX idx_projects_jurisdiction ON public.projects(jurisdiction_id);
CREATE INDEX idx_documents_project_id ON public.documents(project_id);
CREATE INDEX idx_activity_log_project_id ON public.activity_log(project_id);
CREATE INDEX idx_payments_user_id ON public.payments(user_id);
CREATE INDEX idx_jurisdiction_requirements_lookup ON public.jurisdiction_requirements(jurisdiction_id, project_type_id);

-- -----------------------------------------------------
-- ROW LEVEL SECURITY
-- -----------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.compiled_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portal_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plan_review_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portal_credentials ENABLE ROW LEVEL SECURITY;

-- Public tables (no RLS needed)
-- jurisdictions, project_types, document_types, jurisdiction_requirements

-- Profiles RLS
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Projects RLS
CREATE POLICY "Users can view own projects" ON public.projects FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own projects" ON public.projects FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own projects" ON public.projects FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own projects" ON public.projects FOR DELETE USING (auth.uid() = user_id);

-- Documents RLS
CREATE POLICY "Users can view project documents" ON public.documents FOR SELECT 
    USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = documents.project_id AND projects.user_id = auth.uid()));
CREATE POLICY "Users can insert project documents" ON public.documents FOR INSERT 
    WITH CHECK (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = project_id AND projects.user_id = auth.uid()));
CREATE POLICY "Users can update project documents" ON public.documents FOR UPDATE 
    USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = documents.project_id AND projects.user_id = auth.uid()));
CREATE POLICY "Users can delete project documents" ON public.documents FOR DELETE 
    USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = documents.project_id AND projects.user_id = auth.uid()));

-- Compiled packages RLS
CREATE POLICY "Users can view project packages" ON public.compiled_packages FOR SELECT 
    USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = compiled_packages.project_id AND projects.user_id = auth.uid()));
CREATE POLICY "Users can insert project packages" ON public.compiled_packages FOR INSERT 
    WITH CHECK (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = project_id AND projects.user_id = auth.uid()));

-- Portal submissions RLS
CREATE POLICY "Users can view project submissions" ON public.portal_submissions FOR SELECT 
    USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = portal_submissions.project_id AND projects.user_id = auth.uid()));
CREATE POLICY "Users can insert project submissions" ON public.portal_submissions FOR INSERT 
    WITH CHECK (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = project_id AND projects.user_id = auth.uid()));

-- Plan review comments RLS
CREATE POLICY "Users can view project comments" ON public.plan_review_comments FOR SELECT 
    USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = plan_review_comments.project_id AND projects.user_id = auth.uid()));
CREATE POLICY "Users can manage project comments" ON public.plan_review_comments FOR ALL 
    USING (EXISTS (SELECT 1 FROM public.projects WHERE projects.id = plan_review_comments.project_id AND projects.user_id = auth.uid()));

-- Activity log RLS
CREATE POLICY "Users can view own activity" ON public.activity_log FOR SELECT 
    USING (user_id = auth.uid() OR EXISTS (SELECT 1 FROM public.projects WHERE projects.id = activity_log.project_id AND projects.user_id = auth.uid()));
CREATE POLICY "Users can insert activity" ON public.activity_log FOR INSERT 
    WITH CHECK (user_id = auth.uid());

-- Payments RLS
CREATE POLICY "Users can view own payments" ON public.payments FOR SELECT USING (auth.uid() = user_id);

-- Portal credentials RLS
CREATE POLICY "Users can manage own credentials" ON public.portal_credentials FOR ALL USING (auth.uid() = user_id);

-- -----------------------------------------------------
-- FUNCTIONS & TRIGGERS
-- -----------------------------------------------------

-- Auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to relevant tables
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON public.projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_documents_updated_at BEFORE UPDATE ON public.documents
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_jurisdictions_updated_at BEFORE UPDATE ON public.jurisdictions
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_project_types_updated_at BEFORE UPDATE ON public.project_types
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_document_types_updated_at BEFORE UPDATE ON public.document_types
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Handle new user signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, firm_name)
    VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
        COALESCE(NEW.raw_user_meta_data->>'firm_name', '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION handle_new_user();




