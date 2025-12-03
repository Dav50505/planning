# PermitFlow - Product Requirements Document

**Version:** 1.0  
**Date:** December 2, 2025  
**Author:** PermitFlow Product Team  
**Status:** Draft

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Problem Statement](#2-problem-statement)
3. [Product Overview](#3-product-overview)
4. [Functional Requirements](#4-functional-requirements)
5. [Technical Requirements](#5-technical-requirements)
6. [AI/ML Requirements](#6-aiml-requirements)
7. [Portal Automation Requirements](#7-portal-automation-requirements)
8. [Non-Functional Requirements](#8-non-functional-requirements)
9. [User Experience Requirements](#9-user-experience-requirements)
10. [Billing & Monetization](#10-billing--monetization)
11. [Success Metrics](#11-success-metrics)
12. [Roadmap](#12-roadmap)
13. [Risks & Mitigation](#13-risks--mitigation)
14. [Appendices](#14-appendices)

---

## 1. Executive Summary

### 1.1 Product Vision

PermitFlow is a comprehensive SaaS platform that automates the permit submittal process for residential construction projects in the Sacramento, California region. By leveraging AI-powered document classification, intelligent workflow automation, and direct integration with municipal portals, PermitFlow transforms a traditionally manual, error-prone process into a streamlined, efficient workflow.

### 1.2 Target Market

**Primary Users:**
- Residential designers and architects (50-70% of user base)
- Drafters and design firms
- ADU specialists

**Market Size:**
- Sacramento region: ~500+ active design professionals
- 10,000+ residential permit applications annually in target area
- ADU market growing 20%+ year-over-year in California

### 1.3 Key Differentiators

| Feature | PermitFlow | Traditional Process |
|---------|------------|---------------------|
| Requirements Research | Automated, jurisdiction-specific | Manual, hours per project |
| Document Organization | AI-powered classification | Manual sorting |
| Package Compilation | One-click generation | Hours of manual work |
| Portal Submission | Automated | Manual portal navigation |
| Review Comments | AI translation to plain English | Expert interpretation required |
| Multi-jurisdiction Support | Unified interface | Different process per city |

---

## 2. Problem Statement

### 2.1 User Pain Points

**Pain Point 1: Jurisdiction Complexity**
- Each of 15+ jurisdictions has unique requirements
- Requirements change frequently without notice
- No centralized source of truth
- *Impact:* 2-4 hours research per new jurisdiction

**Pain Point 2: Document Management Chaos**
- Plans spread across multiple files and formats
- Manual organization and naming
- Easy to miss required documents
- *Impact:* 1-2 hours per submittal package

**Pain Point 3: Portal Frustration**
- Different login for each jurisdiction
- Inconsistent UX across portals
- Forms require repetitive data entry
- Upload failures and timeouts
- *Impact:* 30-60 minutes per submission

**Pain Point 4: Review Comment Interpretation**
- Dense, technical language
- Jargon varies by reviewer
- Clients can't understand comments
- *Impact:* 30+ minutes translating for clients

**Pain Point 5: Multi-Project Tracking**
- No unified view across jurisdictions
- Manual status tracking
- Missed deadlines
- *Impact:* Ongoing cognitive overhead

### 2.2 Market Opportunity

**Quantified Opportunity:**
- Average designer handles 20-50 projects/year
- Current time per submittal: 4-8 hours
- PermitFlow reduces to: 30-60 minutes
- *Time savings:* 70-100 hours/year per user
- *Value at $100/hour:* $7,000-$10,000/year savings per user

---

## 3. Product Overview

### 3.1 Core Features

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        PERMITFLOW CORE FEATURES                         │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   PROJECT    │  │   DOCUMENT   │  │   PACKAGE    │  │   PORTAL     │ │
│  │   CREATION   │  │   MANAGEMENT │  │  COMPILATION │  │  SUBMISSION  │ │
│  │              │  │              │  │              │  │              │ │
│  │ • Wizard     │  │ • Upload     │  │ • Auto-order │  │ • Auto-login │ │
│  │ • Auto-reqs  │  │ • AI classify│  │ • Cover sheet│  │ • Form fill  │ │
│  │ • Checklist  │  │ • Validate   │  │ • PDF merge  │  │ • Upload     │ │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘ │
│                                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │   COMMENT    │  │   CLIENT     │  │   BILLING    │  │   DASHBOARD  │ │
│  │   MANAGEMENT │  │   COMMS      │  │   (STRIPE)   │  │   & REPORTS  │ │
│  │              │  │              │  │              │  │              │ │
│  │ • AI parse   │  │ • Auto email │  │ • Per-project│  │ • All projects│
│  │ • Translate  │  │ • Summaries  │  │ • Subscript. │  │ • Status view│ │
│  │ • Categorize │  │ • Client view│  │ • Invoicing  │  │ • Analytics  │ │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘ │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

### 3.2 User Personas

**Persona 1: Sarah - Independent ADU Designer**
- **Background:** 5 years experience, sole proprietor
- **Projects:** 15-25 ADUs/year across 8 jurisdictions
- **Pain Points:** Keeping up with requirement changes, portal frustration
- **Goals:** Reduce admin time, take on more projects
- **Tech Comfort:** Moderate, uses basic software tools

**Persona 2: Mike - Design Firm Project Manager**
- **Background:** 10 years experience, manages team of 4
- **Projects:** 50-80 projects/year (ADUs + SFRs)
- **Pain Points:** Team coordination, consistent quality across submittals
- **Goals:** Standardize processes, improve throughput
- **Tech Comfort:** High, early adopter

**Persona 3: Elena - Architect (Occasional Residential)**
- **Background:** 15 years experience, primarily commercial
- **Projects:** 5-10 residential/year
- **Pain Points:** Unfamiliar with residential requirements, infrequent submittals
- **Goals:** Efficient residential workflow without deep expertise
- **Tech Comfort:** Moderate

### 3.3 Use Cases

**UC-1: New ADU Project Submittal**
1. Designer creates new project (ADU, City of Sacramento)
2. System displays Sacramento ADU requirements checklist
3. Designer uploads plans (10 PDF files)
4. AI classifies each document and maps to checklist
5. System validates completeness and flags missing items
6. Designer uploads remaining documents
7. System compiles jurisdiction-ready package
8. Designer triggers automated submission
9. System submits to portal and returns confirmation
10. Designer receives email confirmation with tracking info

**UC-2: Plan Review Response**
1. Designer receives plan review comments from jurisdiction
2. Designer uploads comments PDF to PermitFlow
3. AI extracts and categorizes each comment
4. AI translates comments to plain English
5. Designer reviews AI translations
6. Designer generates client-ready summary email
7. Designer tracks response progress per comment

**UC-3: Multi-Project Management**
1. Designer logs into dashboard
2. Views all 15 active projects across 6 jurisdictions
3. Filters by status: "Under Review"
4. Sees 5 projects awaiting jurisdiction response
5. Clicks project to view timeline and recent activity
6. Receives notification: comments received on Project X
7. Navigates directly to comment management

---

## 4. Functional Requirements

### 4.1 Authentication & User Management

**FR-AUTH-001: User Registration**
- Users can register with email/password
- OAuth support (Google) for faster onboarding
- Email verification required before full access
- **Acceptance Criteria:**
  - [ ] User can complete registration in < 2 minutes
  - [ ] Email verification sent within 30 seconds
  - [ ] OAuth login completes in single click

**FR-AUTH-002: User Profile**
- Profile fields: name, firm name, license number, phone, email
- Billing information (managed via Stripe)
- Jurisdiction preferences (frequently used)
- **Acceptance Criteria:**
  - [ ] All profile fields editable
  - [ ] Changes saved immediately
  - [ ] Validation on required fields

**FR-AUTH-003: Onboarding Wizard**
- Step 1: Profile completion
- Step 2: Project type preferences (ADU, SFR, both)
- Step 3: Jurisdiction selection (multi-select from coverage area)
- **Acceptance Criteria:**
  - [ ] Wizard skippable but encouraged
  - [ ] Preferences influence default selections
  - [ ] Progress saved if user exits mid-wizard

### 4.2 Project Management

**FR-PROJ-001: Project Creation Wizard**

*Step 1: Project Basics*
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Project Name | Text | Yes | User-defined identifier |
| Project Type | Dropdown | Yes | Detached ADU, Attached ADU/JADU, New SFR |
| Jurisdiction | Searchable dropdown | Yes | From coverage area list |
| Address | Text | Yes | Street address |
| City | Text | Yes | Auto-filled from jurisdiction |
| ZIP | Text | Yes | Validated format |
| APN | Text | No | Assessor's Parcel Number |
| Lot Size | Number | No | Square feet |
| Corner Lot | Boolean | No | Affects some requirements |

*Step 2: Project Team*
| Field | Type | Required | Notes |
|-------|------|----------|-------|
| Owner Name | Text | Yes | Property owner |
| Owner Email | Email | No | For client communications |
| Owner Phone | Phone | No | Contact number |
| Designer | Text | Yes | Auto-filled from profile |
| Structural Engineer | Text | No | If applicable |
| Other Consultants | Text | No | Free-form |

*Step 3: Requirements Review*
- System displays auto-generated checklist
- User confirms or adjusts requirements
- **Acceptance Criteria:**
  - [ ] Wizard completable in < 5 minutes
  - [ ] Progress saved between steps
  - [ ] Back navigation preserves data
  - [ ] Requirements checklist accurate for jurisdiction+type

**FR-PROJ-002: Project Dashboard**
- Card or table view of all projects
- Filterable by: status, jurisdiction, project type, date range
- Sortable by: date created, name, status, jurisdiction
- Quick actions: view, edit, delete, duplicate
- **Acceptance Criteria:**
  - [ ] Loads < 2 seconds for 100 projects
  - [ ] Filters apply instantly
  - [ ] Search by project name or address

**FR-PROJ-003: Project Status Management**
- Status values: Draft, Ready to Submit, Submitted, Under Review, Approved, On Hold, Rejected
- Status transitions logged in activity feed
- Automatic status updates where possible
- **Acceptance Criteria:**
  - [ ] Status visible on all project views
  - [ ] Manual status override available
  - [ ] Activity log shows all transitions

### 4.3 Document Management

**FR-DOC-001: Document Upload**
- Drag-and-drop interface
- Multi-file upload support
- Supported formats: PDF (primary), PNG, JPG (for photos/sketches)
- Max file size: 100MB per file
- **Acceptance Criteria:**
  - [ ] Upload progress indicator shown
  - [ ] Failed uploads show clear error
  - [ ] Successful uploads appear immediately in list

**FR-DOC-002: AI Document Classification**
- Automatic classification on upload
- Document types: Site Plan, Floor Plan, Elevations, Roof Plan, Foundation Plan, Framing Plan, Electrical Plan, Mechanical Plan, Plumbing Plan, Structural Calculations, Title 24, Application Form, Other
- Confidence score displayed
- Manual override available
- **Acceptance Criteria:**
  - [ ] Classification completes < 30 seconds
  - [ ] Confidence > 0.7 auto-assigns to checklist
  - [ ] Low confidence flagged for review
  - [ ] User can reassign with one click

**FR-DOC-003: Document Validation**
- AI scans for: title block presence, address match, sheet numbering, blank pages
- Validation results shown per document
- Issues flagged with explanations
- **Acceptance Criteria:**
  - [ ] Validation runs automatically after classification
  - [ ] Issues displayed clearly with fix suggestions
  - [ ] User can dismiss false positives

**FR-DOC-004: Requirements Checklist**
- Auto-generated from jurisdiction + project type
- Shows: document name, description, required/optional, status
- Status: Not Uploaded, Uploaded, Validated, Issue Detected
- **Acceptance Criteria:**
  - [ ] Checklist accurate for all supported jurisdiction/type combinations
  - [ ] Visual indicators for completion status
  - [ ] Links to upload interface per item

### 4.4 Package Compilation

**FR-PKG-001: Compile Submittal Package**
- One-click compilation
- Documents ordered per jurisdiction requirements
- Cover sheet generated with: project info, applicant info, table of contents
- All PDFs merged into single file
- **Acceptance Criteria:**
  - [ ] Compilation completes < 60 seconds for 20 documents
  - [ ] Output file named per jurisdiction convention
  - [ ] Cover sheet includes all required info

**FR-PKG-002: Package Preview**
- In-browser PDF preview
- Page thumbnails for navigation
- Option to reorder documents manually
- **Acceptance Criteria:**
  - [ ] Preview loads < 5 seconds
  - [ ] Drag-and-drop reorder functional
  - [ ] Changes reflected in final package

**FR-PKG-003: Package Download**
- Download as single PDF
- Option to download individual documents
- Download history tracked
- **Acceptance Criteria:**
  - [ ] Download starts immediately
  - [ ] File name descriptive and consistent

### 4.5 Portal Submission

**FR-SUB-001: Credential Management**
- Secure storage for portal credentials per jurisdiction
- Per-user credentials (not shared)
- Encryption at rest (AES-256)
- **Acceptance Criteria:**
  - [ ] Credentials never exposed in UI after entry
  - [ ] Option to update or delete credentials
  - [ ] Clear indication of which jurisdictions have saved credentials

**FR-SUB-002: Automated Submission**
- Select jurisdiction portal
- Confirm project data mapping
- Trigger submission
- System logs into portal, fills forms, uploads package
- Capture confirmation number
- **Acceptance Criteria:**
  - [ ] User informed of each step during submission
  - [ ] Submission completes < 5 minutes (portal-dependent)
  - [ ] Confirmation number captured and stored
  - [ ] Failure triggers fallback flow

**FR-SUB-003: Manual Submission Fallback**
- Step-by-step instructions per jurisdiction
- Screenshots or diagrams where helpful
- "Mark as Submitted" button
- Manual entry of confirmation number
- **Acceptance Criteria:**
  - [ ] Instructions clear and current
  - [ ] Printable format available
  - [ ] Manual submission tracked in system

### 4.6 Plan Review Comment Management

**FR-CMT-001: Comment Upload**
- Upload plan review comments (PDF or text)
- OCR for scanned documents
- **Acceptance Criteria:**
  - [ ] PDF text extraction accurate
  - [ ] OCR available for image-based PDFs
  - [ ] Processing completes < 60 seconds

**FR-CMT-002: AI Comment Processing**
- Extract individual comments
- Categorize by discipline: Building, Structural, Electrical, Plumbing, Fire, Planning
- Translate to plain English
- Assign severity: Critical, Standard, Minor
- **Acceptance Criteria:**
  - [ ] Comments parsed correctly (numbered/bulleted formats)
  - [ ] Categorization accuracy > 90%
  - [ ] Plain English understandable by non-experts
  - [ ] Severity assignments reasonable

**FR-CMT-003: Comment Response Worksheet**
- Table view: original, translation, discipline, severity
- Response field per comment
- Export as PDF
- **Acceptance Criteria:**
  - [ ] All comments displayed clearly
  - [ ] Response fields save automatically
  - [ ] PDF export formatted professionally

### 4.7 Client Communication

**FR-COM-001: Auto-Generated Emails**
- Templates: Submission Confirmation, Comments Received, Approval Notification
- AI-generated content based on project data
- Preview and edit before sending
- **Acceptance Criteria:**
  - [ ] Emails professional in tone
  - [ ] Project details accurate
  - [ ] User can edit all content before sending

**FR-COM-002: Client Portal (Future - Phase 3)**
- Shareable link for client access
- Read-only project status view
- Document download (approved plans)
- **Acceptance Criteria:**
  - [ ] Link access without login
  - [ ] Secure, expiring links
  - [ ] Mobile-friendly view

---

## 5. Technical Requirements

### 5.1 Tech Stack

| Layer | Technology | Rationale |
|-------|------------|-----------|
| Frontend | Next.js 14+ (App Router) | SSR/SSG, React ecosystem, Vercel deployment |
| Styling | Tailwind CSS | Utility-first, rapid development |
| State | Zustand + React Query | Simple state + powerful data fetching |
| Backend | Next.js API Routes + Node.js | Unified deployment, TypeScript throughout |
| Database | Supabase (PostgreSQL) | Managed, real-time, auth included |
| Auth | Supabase Auth | Integrated, OAuth support |
| Storage | Supabase Storage | Integrated, S3-compatible |
| Payments | Stripe | Industry standard, comprehensive |
| AI | OpenAI API (GPT-4) | Best-in-class for document understanding |
| Automation | Playwright | More reliable than Puppeteer, better API |
| Email | Resend | Modern, developer-friendly |
| Hosting | Vercel | Optimal for Next.js |
| Monitoring | Sentry | Error tracking, performance |

### 5.2 System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              PERMITFLOW ARCHITECTURE                             │
└─────────────────────────────────────────────────────────────────────────────────┘

                                    ┌─────────────┐
                                    │   USERS     │
                                    │  (Browser)  │
                                    └──────┬──────┘
                                           │
                                           │ HTTPS
                                           │
                              ┌────────────▼────────────┐
                              │      VERCEL EDGE        │
                              │   (CDN + Edge Functions)│
                              └────────────┬────────────┘
                                           │
                    ┌──────────────────────┼──────────────────────┐
                    │                      │                      │
           ┌────────▼────────┐    ┌───────▼───────┐    ┌────────▼────────┐
           │   NEXT.JS APP   │    │   API ROUTES  │    │  SERVERLESS FN  │
           │   (Frontend)    │    │   (Backend)   │    │  (Long-running) │
           │                 │    │               │    │                 │
           │ • React 18      │    │ • REST API    │    │ • PDF compile   │
           │ • Tailwind      │    │ • Auth check  │    │ • Portal submit │
           │ • Zustand       │    │ • Validation  │    │ • AI processing │
           └────────┬────────┘    └───────┬───────┘    └────────┬────────┘
                    │                     │                     │
                    └──────────────┬──────┴─────────────────────┘
                                   │
         ┌─────────────────────────┼─────────────────────────┐
         │                         │                         │
┌────────▼────────┐      ┌────────▼────────┐      ┌────────▼────────┐
│    SUPABASE     │      │  EXTERNAL APIs  │      │  MUNICIPAL      │
│                 │      │                 │      │  PORTALS        │
│ ┌─────────────┐ │      │ • OpenAI        │      │                 │
│ │ PostgreSQL  │ │      │ • Stripe        │      │ • Sacramento    │
│ └─────────────┘ │      │ • Resend        │      │ • Elk Grove     │
│ ┌─────────────┐ │      │ • Sentry        │      │ • Roseville     │
│ │    Auth     │ │      │                 │      │ • (etc.)        │
│ └─────────────┘ │      │                 │      │                 │
│ ┌─────────────┐ │      └─────────────────┘      └─────────────────┘
│ │   Storage   │ │                                   ▲
│ └─────────────┘ │                                   │
│ ┌─────────────┐ │                                   │
│ │  Realtime   │ │       ┌─────────────────┐         │
│ └─────────────┘ │       │   PLAYWRIGHT    │─────────┘
│                 │       │   (Automation)  │
└─────────────────┘       └─────────────────┘
```

### 5.3 Data Model

```sql
-- =====================================================
-- PERMITFLOW DATABASE SCHEMA
-- =====================================================

-- -----------------------------------------------------
-- USERS (extends Supabase auth.users)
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
-- SUBMISSION INSTRUCTIONS
-- -----------------------------------------------------
CREATE TABLE public.submission_instructions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    jurisdiction_id UUID NOT NULL REFERENCES public.jurisdictions(id) ON DELETE CASCADE,
    project_type_id UUID NOT NULL REFERENCES public.project_types(id) ON DELETE CASCADE,
    
    instructions JSONB NOT NULL,
    last_verified_at TIMESTAMPTZ,
    
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(jurisdiction_id, project_type_id)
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

-- Users can only access their own data
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own projects" ON public.projects FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own projects" ON public.projects FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own projects" ON public.projects FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own projects" ON public.projects FOR DELETE USING (auth.uid() = user_id);

-- Similar policies for other tables...
```

### 5.4 API Endpoints

```yaml
# =====================================================
# PERMITFLOW API SPECIFICATION
# =====================================================

# -----------------------------------------------------
# AUTHENTICATION
# -----------------------------------------------------
auth:
  POST /api/auth/signup:
    description: Register new user
    body: { email, password, full_name }
    response: { user, session }
    
  POST /api/auth/login:
    description: Login existing user
    body: { email, password }
    response: { user, session }
    
  POST /api/auth/logout:
    description: Logout current user
    response: { success: true }
    
  GET /api/auth/me:
    description: Get current user profile
    response: { user, profile }
    
  POST /api/auth/reset-password:
    description: Send password reset email
    body: { email }
    response: { success: true }

# -----------------------------------------------------
# PROFILES
# -----------------------------------------------------
profiles:
  GET /api/profile:
    description: Get current user's profile
    response: { profile }
    
  PATCH /api/profile:
    description: Update current user's profile
    body: { full_name?, firm_name?, license_number?, phone? }
    response: { profile }
    
  POST /api/profile/complete-onboarding:
    description: Complete onboarding wizard
    body: { preferred_jurisdictions, preferred_project_types }
    response: { profile }

# -----------------------------------------------------
# JURISDICTIONS
# -----------------------------------------------------
jurisdictions:
  GET /api/jurisdictions:
    description: List all active jurisdictions
    query: { type?, automation_status? }
    response: { jurisdictions[] }
    
  GET /api/jurisdictions/:id:
    description: Get jurisdiction details
    response: { jurisdiction, requirements_summary }
    
  GET /api/jurisdictions/:id/requirements:
    description: Get requirements for jurisdiction + project type
    query: { project_type_id }
    response: { requirements[] }

# -----------------------------------------------------
# PROJECT TYPES
# -----------------------------------------------------
project-types:
  GET /api/project-types:
    description: List all active project types
    response: { project_types[] }

# -----------------------------------------------------
# PROJECTS
# -----------------------------------------------------
projects:
  GET /api/projects:
    description: List user's projects
    query: { status?, jurisdiction_id?, project_type_id?, page?, limit?, sort? }
    response: { projects[], total, page, limit }
    
  POST /api/projects:
    description: Create new project
    body: { project_name, project_type_id, jurisdiction_id, address, city, zip, owner_name, ... }
    response: { project, requirements_checklist }
    
  GET /api/projects/:id:
    description: Get project details
    response: { project, documents, packages, submissions, recent_activity }
    
  PATCH /api/projects/:id:
    description: Update project
    body: { ...updateable_fields }
    response: { project }
    
  DELETE /api/projects/:id:
    description: Delete project
    response: { success: true }
    
  GET /api/projects/:id/requirements:
    description: Get project requirements checklist with status
    response: { requirements[] with document_status }
    
  GET /api/projects/:id/activity:
    description: Get project activity log
    query: { page?, limit? }
    response: { activities[], total }

# -----------------------------------------------------
# DOCUMENTS
# -----------------------------------------------------
documents:
  GET /api/projects/:id/documents:
    description: List project documents
    response: { documents[] }
    
  POST /api/projects/:id/documents:
    description: Upload document(s)
    body: FormData { files[], document_type_id? }
    response: { documents[] }
    
  GET /api/documents/:id:
    description: Get document details
    response: { document, validation_details }
    
  PATCH /api/documents/:id:
    description: Update document (e.g., change classification)
    body: { document_type_id?, ... }
    response: { document }
    
  DELETE /api/documents/:id:
    description: Delete document
    response: { success: true }
    
  POST /api/documents/:id/classify:
    description: Trigger AI classification
    response: { document, classification_result }
    
  POST /api/documents/:id/validate:
    description: Trigger AI validation
    response: { document, validation_result }
    
  GET /api/documents/:id/download:
    description: Get signed download URL
    response: { download_url, expires_at }

# -----------------------------------------------------
# PACKAGES
# -----------------------------------------------------
packages:
  GET /api/projects/:id/packages:
    description: List compiled packages for project
    response: { packages[] }
    
  POST /api/projects/:id/packages/compile:
    description: Compile submittal package
    body: { document_ids?, include_cover_sheet?, custom_order? }
    response: { package, compilation_job_id }
    
  GET /api/packages/:id:
    description: Get package details
    response: { package }
    
  GET /api/packages/:id/download:
    description: Get signed download URL for package
    response: { download_url, expires_at }
    
  GET /api/packages/:id/preview:
    description: Get preview URL (for in-browser viewing)
    response: { preview_url }

# -----------------------------------------------------
# SUBMISSIONS
# -----------------------------------------------------
submissions:
  POST /api/projects/:id/submit:
    description: Submit to jurisdiction portal
    body: { package_id, submission_method: 'automated' | 'manual', portal_credentials? }
    response: { submission, job_id }
    
  GET /api/projects/:id/submissions:
    description: List submissions for project
    response: { submissions[] }
    
  GET /api/submissions/:id:
    description: Get submission details
    response: { submission, detailed_status }
    
  POST /api/submissions/:id/mark-manual:
    description: Mark as manually submitted
    body: { confirmation_number?, notes? }
    response: { submission }
    
  GET /api/submissions/:id/instructions:
    description: Get manual submission instructions
    response: { instructions }

# -----------------------------------------------------
# PORTAL CREDENTIALS
# -----------------------------------------------------
credentials:
  GET /api/credentials:
    description: List saved portal credentials (metadata only)
    response: { credentials[] with jurisdiction info, no passwords }
    
  POST /api/credentials:
    description: Save portal credentials
    body: { jurisdiction_id, username, password }
    response: { credential_id }
    
  DELETE /api/credentials/:id:
    description: Delete saved credentials
    response: { success: true }
    
  POST /api/credentials/:id/test:
    description: Test credentials (attempt login)
    response: { success: boolean, error?: string }

# -----------------------------------------------------
# PLAN REVIEW COMMENTS
# -----------------------------------------------------
comments:
  POST /api/projects/:id/comments/upload:
    description: Upload plan review comments document
    body: FormData { file }
    response: { processing_job_id }
    
  GET /api/projects/:id/comments:
    description: List comments for project
    response: { comments[] }
    
  GET /api/comments/:id:
    description: Get comment details
    response: { comment }
    
  PATCH /api/comments/:id:
    description: Update comment (e.g., response)
    body: { response_text?, response_status? }
    response: { comment }
    
  POST /api/projects/:id/comments/export:
    description: Export comments as PDF worksheet
    response: { download_url }
    
  POST /api/projects/:id/comments/generate-email:
    description: Generate client email summarizing comments
    body: { template?: string }
    response: { email_content }

# -----------------------------------------------------
# BILLING (STRIPE)
# -----------------------------------------------------
billing:
  GET /api/billing/status:
    description: Get current billing status
    response: { subscription, usage, invoices_summary }
    
  POST /api/billing/create-checkout:
    description: Create Stripe checkout session
    body: { price_id, success_url, cancel_url, project_id? }
    response: { checkout_url }
    
  POST /api/billing/create-portal-session:
    description: Create Stripe customer portal session
    body: { return_url }
    response: { portal_url }
    
  GET /api/billing/invoices:
    description: List user's invoices
    response: { invoices[] }
    
  POST /api/webhooks/stripe:
    description: Stripe webhook handler
    headers: { stripe-signature }
    body: Stripe Event
    response: { received: true }

# -----------------------------------------------------
# ADMIN (Future)
# -----------------------------------------------------
admin:
  # CRUD for jurisdictions, project_types, document_types, requirements
  # Portal automation management
  # User management
  # Analytics
```

### 5.5 Third-Party Integrations

| Service | Purpose | Integration Method |
|---------|---------|-------------------|
| Supabase | Database, Auth, Storage | SDK (@supabase/supabase-js) |
| OpenAI | AI classification, translation | REST API (openai npm) |
| Stripe | Payments, subscriptions | SDK (stripe npm) |
| Resend | Transactional email | REST API (resend npm) |
| Playwright | Portal automation | Library (playwright npm) |
| Sentry | Error monitoring | SDK (@sentry/nextjs) |
| Vercel | Hosting, serverless | Platform |

---

## 6. AI/ML Requirements

### 6.1 Document Classification

**AI-DOC-001: PDF Document Type Classification**

*Input:*
- PDF file (1-100 pages)
- First page rendered as image (primary)
- Extracted text (secondary)

*Output:*
```json
{
  "document_type": "floor_plan",
  "confidence": 0.92,
  "extracted_metadata": {
    "project_address": "123 Main St, Sacramento, CA",
    "sheet_number": "A-2",
    "sheet_title": "Floor Plan",
    "scale": "1/4\" = 1'-0\"",
    "designer_name": "Smith Design Co",
    "date": "2025-01-15"
  },
  "issues_detected": []
}
```

*Classification Categories:*
| Category | Document Types |
|----------|---------------|
| Architectural | Site Plan, Floor Plan, Elevations, Roof Plan, Sections, Details |
| Structural | Foundation Plan, Framing Plan, Structural Details, Structural Calcs |
| MEP | Electrical Plan, Plumbing Plan, Mechanical Plan, MEP Calcs |
| Civil | Grading Plan, Drainage Plan, Utility Plan |
| Compliance | Title 24, CalGreen, Fire Sprinkler, Soils Report |
| Administrative | Application Form, Owner Authorization, Property Deed |

*Prompt Template:*
```
You are an expert in construction document analysis. Analyze this architectural/engineering drawing and identify:

1. Document Type - classify as one of: [list of types]
2. Confidence - your confidence level (0.0-1.0)
3. Metadata - extract from title block if visible:
   - Project address
   - Sheet number
   - Sheet title
   - Scale
   - Designer/architect name
   - Date
4. Issues - flag any problems:
   - Missing title block
   - Illegible text
   - Incomplete drawing
   - Wrong orientation

Return as JSON: {document_type, confidence, extracted_metadata, issues_detected}
```

*Accuracy Target:* >85% correct classification without user intervention

### 6.2 Document Validation

**AI-DOC-002: Completeness and Quality Checks**

*Checks Performed:*
1. Title block presence and completeness
2. Address consistency across documents
3. Sheet numbering sequence
4. Required elements present (north arrow, scale, etc.)
5. No blank or duplicate pages

*Output:*
```json
{
  "validation_status": "issues_detected",
  "issues": [
    {
      "type": "missing_element",
      "severity": "warning",
      "description": "No north arrow visible on site plan",
      "suggestion": "Add north arrow to site plan for orientation"
    },
    {
      "type": "inconsistent_data",
      "severity": "error",
      "description": "Address on sheet A-3 (124 Main St) doesn't match project address (123 Main St)",
      "suggestion": "Verify correct address and update title block"
    }
  ]
}
```

### 6.3 Plan Review Comment Processing

**AI-CMT-001: Comment Extraction and Translation**

*Input:*
- PDF of plan review comments (typically 1-10 pages)
- Or text copied from email/portal

*Processing Steps:*
1. Extract text from PDF (OCR if needed)
2. Split into individual comments (by number, bullet, or paragraph)
3. For each comment:
   - Categorize by discipline
   - Assign severity
   - Translate to plain English
   - Suggest action if applicable

*Prompt Template:*
```
You are an expert in building codes and permit review. For each plan review comment below:

1. Categorize the discipline: Building, Structural, Electrical, Plumbing, Mechanical, Fire, Planning, Other
2. Assign severity:
   - Critical: Must address before approval
   - Standard: Required correction
   - Minor: Recommended improvement
   - Informational: FYI, no action needed
3. Translate to plain English that a homeowner could understand
4. Suggest what action the designer should take

Comment: "[original comment text]"

Return as JSON: {
  discipline: string,
  severity: string,
  plain_english: string,
  suggested_action: string
}
```

*Example:*
| Original | Translation |
|----------|-------------|
| "Provide calculations demonstrating compliance with CBC Section 1613 for seismic design requirements" | "Submit structural calculations showing the building meets California earthquake safety standards" |
| "Show 36" clear width at all egress doors per CBC 1010.1.1" | "All exit doors need to be at least 36 inches wide - please show this on your plans" |

### 6.4 Email Generation

**AI-COM-001: Client Communication Templates**

*Templates:*
1. Submission Confirmation
2. Plan Review Comments Received
3. Corrections Submitted
4. Permit Approved
5. General Project Update

*Prompt Template (Submission Confirmation):*
```
Generate a professional email to a homeowner client informing them that their permit application has been submitted.

Project Details:
- Project Type: {project_type}
- Address: {address}
- Jurisdiction: {jurisdiction}
- Confirmation Number: {confirmation}
- Submission Date: {date}
- Expected Review Timeline: {timeline}

Requirements:
- Tone: Professional but friendly
- Length: 150-250 words
- Include: confirmation details, what happens next, timeline expectations, contact info
- Avoid: technical jargon, uncertain language

Return the email body only (no subject line).
```

---

## 7. Portal Automation Requirements

### 7.1 Automation Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    PORTAL AUTOMATION SYSTEM                      │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Request    │     │   Executor   │     │   Portal     │
│   Queue      │────▶│   Service    │────▶│   Config     │
│   (Redis)    │     │   (Node.js)  │     │   Database   │
└──────────────┘     └──────┬───────┘     └──────────────┘
                           │
                           ▼
                    ┌──────────────┐
                    │  Playwright  │
                    │   Browser    │
                    └──────┬───────┘
                           │
                           ▼
              ┌────────────────────────┐
              │    City/County Portal   │
              │    (Sacramento, etc.)   │
              └────────────────────────┘
```

### 7.2 Portal Configuration Schema

```json
{
  "jurisdiction_id": "uuid",
  "portal_name": "Sacramento ePermitting",
  "portal_url": "https://permits.cityofsacramento.org",
  "automation_version": "1.0",
  "steps": [
    {
      "id": "login",
      "type": "form",
      "url": "https://permits.cityofsacramento.org/login",
      "fields": [
        { "selector": "#username", "value": "{{username}}" },
        { "selector": "#password", "value": "{{password}}" }
      ],
      "submit": { "selector": "#login-btn" },
      "success_indicator": { "selector": ".dashboard", "timeout": 10000 }
    },
    {
      "id": "new_application",
      "type": "navigation",
      "url": "https://permits.cityofsacramento.org/apply/new",
      "wait_for": { "selector": "#application-form" }
    },
    {
      "id": "project_type",
      "type": "form",
      "fields": [
        { "selector": "#permit-type", "type": "select", "value": "{{permit_type_mapping}}" },
        { "selector": "#project-address", "value": "{{address}}" }
      ]
    },
    {
      "id": "upload_documents",
      "type": "upload",
      "selector": "#file-upload",
      "file": "{{package_path}}",
      "wait_for": { "selector": ".upload-complete", "timeout": 120000 }
    },
    {
      "id": "submit",
      "type": "click",
      "selector": "#submit-application",
      "confirmation": {
        "selector": ".confirmation-number",
        "extract": "text"
      }
    }
  ],
  "error_patterns": [
    { "pattern": "session expired", "action": "retry_login" },
    { "pattern": "captcha", "action": "manual_fallback" }
  ],
  "field_mappings": {
    "permit_type": {
      "detached_adu": "ADU - Detached",
      "attached_adu": "ADU - Attached/JADU",
      "new_sfr": "New Single Family"
    }
  }
}
```

### 7.3 Automation Execution Flow

```
1. User triggers submission
   ├── Validate package exists and is current
   ├── Check credentials exist and are valid
   └── Queue automation job

2. Executor picks up job
   ├── Load portal configuration
   ├── Decrypt user credentials
   ├── Launch Playwright browser (headless)
   └── Begin step execution

3. For each step:
   ├── Navigate/wait as needed
   ├── Fill form fields with mapped data
   ├── Handle dynamic elements
   ├── Capture screenshots at key points
   └── Check for error patterns

4. On success:
   ├── Extract confirmation number
   ├── Capture final screenshot
   ├── Update project status
   └── Send notification to user

5. On failure:
   ├── Log error with context
   ├── Capture error screenshot
   ├── Trigger fallback flow
   └── Notify user with manual instructions
```

### 7.4 Error Handling & Fallbacks

| Error Type | Detection | Action |
|------------|-----------|--------|
| Login failure | Wrong credentials message | Prompt user to update credentials |
| Session timeout | Session expired message | Retry with fresh login |
| CAPTCHA | CAPTCHA element detected | Fallback to manual |
| Portal down | Connection timeout | Retry later, notify user |
| Form validation error | Error message on form | Extract error, notify user |
| Upload failure | Upload timeout/error | Retry once, then fallback |
| Portal changed | Selector not found | Mark for maintenance, fallback |

### 7.5 Security Requirements

- **Credential Storage:** AES-256 encryption, separate key per user
- **Browser Isolation:** Each job runs in isolated context
- **No Credential Logging:** Credentials never written to logs
- **Secure Cleanup:** Browser data cleared after each job
- **Audit Trail:** All automation actions logged (without sensitive data)

---

## 8. Non-Functional Requirements

### 8.1 Performance

| Metric | Target | Measurement |
|--------|--------|-------------|
| Page Load Time | < 2 seconds | Time to First Contentful Paint |
| API Response Time | < 500ms (95th percentile) | Server response time |
| Document Upload | < 30 seconds for 100MB | Upload complete time |
| AI Classification | < 30 seconds | Time from upload to classification |
| Package Compilation | < 60 seconds for 20 documents | Compilation complete time |
| Dashboard Load | < 2 seconds for 100 projects | Full data load |

### 8.2 Scalability

| Dimension | MVP Target | Future Target |
|-----------|------------|---------------|
| Concurrent Users | 100 | 1,000 |
| Total Users | 500 | 10,000 |
| Projects per User | 100 | Unlimited |
| Storage per User | 10 GB | 100 GB |
| API Requests | 10,000/day | 100,000/day |

### 8.3 Availability

- **Uptime Target:** 99.5% (excludes scheduled maintenance)
- **Scheduled Maintenance:** Sundays 2-4 AM Pacific
- **Incident Response:** < 1 hour for critical issues
- **Data Backup:** Daily, 30-day retention
- **Disaster Recovery:** < 4 hour RTO, < 1 hour RPO

### 8.4 Security

| Requirement | Implementation |
|-------------|----------------|
| Authentication | Supabase Auth with email verification |
| Authorization | Row-Level Security (RLS) in PostgreSQL |
| Data Encryption (Transit) | TLS 1.3 |
| Data Encryption (Rest) | AES-256 (Supabase default) |
| Sensitive Data | Additional encryption for credentials |
| Session Management | JWT with 24-hour expiry |
| Password Policy | Min 8 chars, complexity required |
| Rate Limiting | 100 requests/minute per user |

### 8.5 Compliance

- **GDPR:** Data export and deletion capabilities
- **CCPA:** Privacy policy, opt-out mechanisms
- **PCI DSS:** No card data stored (Stripe handles all)
- **Accessibility:** WCAG 2.1 AA compliance target

### 8.6 Accessibility

| Requirement | Standard |
|-------------|----------|
| Color Contrast | Minimum 4.5:1 ratio |
| Keyboard Navigation | All functions accessible via keyboard |
| Screen Reader | Proper ARIA labels and semantic HTML |
| Focus Indicators | Visible focus states on all interactive elements |
| Text Scaling | Supports 200% zoom without horizontal scroll |

---

## 9. User Experience Requirements

### 9.1 Design Principles

1. **Clarity First:** Every screen has a clear purpose and obvious next action
2. **Progressive Disclosure:** Show complexity only when needed
3. **Trust Through Transparency:** Always show what the system is doing
4. **Efficiency for Experts:** Keyboard shortcuts, bulk actions for power users
5. **Mobile Awareness:** Responsive design, key actions work on mobile

### 9.2 Design System

**Color Palette:**
- Primary: Deep Blue (#1E40AF) - Trust, professionalism
- Secondary: Teal (#0D9488) - Action, progress
- Success: Green (#059669)
- Warning: Amber (#D97706)
- Error: Red (#DC2626)
- Neutrals: Slate scale (#0F172A to #F8FAFC)

**Typography:**
- Headings: Inter (600/700 weight)
- Body: Inter (400/500 weight)
- Monospace: JetBrains Mono (code, IDs)

**Spacing:** 4px base unit (4, 8, 12, 16, 24, 32, 48, 64)

**Border Radius:** 6px (sm), 8px (md), 12px (lg)

### 9.3 Key Screens

**Dashboard (Home)**
```
┌─────────────────────────────────────────────────────────────┐
│  PermitFlow                    [Search]        [+ New Project]│
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Welcome back, Sarah!                                         │
│                                                               │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐            │
│  │    3    │ │    5    │ │    2    │ │    8    │            │
│  │  Draft  │ │Submitted│ │ Review  │ │Approved │            │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘            │
│                                                               │
│  Recent Projects                              [View All →]    │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ 📁 123 Oak Street ADU      Sacramento    Under Review   ││
│  │ 📁 456 Elm Ave SFR         Elk Grove     Draft          ││
│  │ 📁 789 Pine Rd ADU         Roseville     Submitted      ││
│  └─────────────────────────────────────────────────────────┘│
│                                                               │
│  Action Required                                              │
│  ⚠️ Comments received: 123 Oak Street ADU    [View Comments] │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

**Project Detail**
```
┌─────────────────────────────────────────────────────────────┐
│  ← Back    123 Oak Street ADU                    [Edit] [⋮] │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  [Overview] [Documents] [Package] [Submission] [Comments]    │
│  ───────────────────────────────────────────────────────────│
│                                                               │
│  Status: Under Review              Submitted: Nov 28, 2025   │
│  ════════════════●─────────────────────────────────────────  │
│  Draft → Submitted → Under Review → Approved                 │
│                                                               │
│  Project Details                                              │
│  ┌──────────────────────┬──────────────────────┐            │
│  │ Address              │ 123 Oak Street       │            │
│  │ Jurisdiction         │ City of Sacramento   │            │
│  │ Project Type         │ Detached ADU         │            │
│  │ APN                  │ 123-456-789          │            │
│  │ Confirmation #       │ SAC-2025-12345       │            │
│  └──────────────────────┴──────────────────────┘            │
│                                                               │
│  Recent Activity                                              │
│  • Nov 28 - Application submitted to portal                  │
│  • Nov 27 - Package compiled (v2)                            │
│  • Nov 25 - All documents uploaded                           │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

**Document Upload**
```
┌─────────────────────────────────────────────────────────────┐
│  Documents                                   [Upload Files]  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Requirements Checklist          │  Uploaded Documents       │
│  ┌────────────────────────────┐  │  ┌────────────────────┐  │
│  │ ✅ Site Plan      Required │  │  │ site_plan.pdf     │  │
│  │ ✅ Floor Plans    Required │  │  │ floor_plans.pdf   │  │
│  │ ✅ Elevations     Required │  │  │ elevations.pdf    │  │
│  │ ⚠️ Structural     Required │  │  │ structural.pdf ⚠  │  │
│  │ ○  Title 24       Required │  │  │                    │  │
│  │ ○  Application    Required │  │  └────────────────────┘  │
│  └────────────────────────────┘  │                           │
│                                   │  ┌────────────────────┐  │
│  Legend:                          │  │                    │  │
│  ✅ Uploaded & Valid              │  │   Drop files here  │  │
│  ⚠️ Uploaded, Issues Detected     │  │   or click to      │  │
│  ○  Not Yet Uploaded              │  │   browse           │  │
│                                   │  │                    │  │
│                                   │  └────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### 9.4 Responsive Design

| Breakpoint | Width | Layout Adjustments |
|------------|-------|-------------------|
| Mobile | < 640px | Single column, bottom nav, simplified tables |
| Tablet | 640-1024px | Two column where appropriate, side nav |
| Desktop | > 1024px | Full layout, all features visible |

---

## 10. Billing & Monetization

### 10.1 Pricing Model

**Per-Project Pricing (Pay-as-you-go):**
| Service | Price | Includes |
|---------|-------|----------|
| Package Compilation | $29 | AI classification, validation, compiled PDF |
| Full Submittal | $49 | Compilation + automated portal submission |
| Comment Management | $19 | AI translation, response worksheet |
| Full Service Bundle | $79 | All of the above per project |

**Subscription Plans:**
| Plan | Monthly | Annual | Includes |
|------|---------|--------|----------|
| Basic | $99/mo | $990/yr | 5 projects/month, email support |
| Pro | $249/mo | $2,490/yr | Unlimited projects, priority support, API access |
| Enterprise | Custom | Custom | Multi-user, SSO, dedicated support |

**Subscription Benefits:**
- Discounted per-project fees (20% off)
- Priority processing for AI features
- Extended document storage
- Advanced reporting

### 10.2 Stripe Integration

**Checkout Flow:**
1. User selects service/plan
2. Frontend creates checkout session via API
3. API calls Stripe to create Checkout Session
4. User redirected to Stripe Checkout
5. User completes payment
6. Stripe webhook notifies backend
7. Backend provisions service/updates subscription
8. User redirected to success page

**Webhook Events to Handle:**
- `checkout.session.completed` - Provision service
- `invoice.paid` - Subscription renewed
- `invoice.payment_failed` - Notify user, pause service
- `customer.subscription.updated` - Sync plan changes
- `customer.subscription.deleted` - Cancel subscription

**Implementation:**
```typescript
// Create checkout session
const session = await stripe.checkout.sessions.create({
  customer: stripeCustomerId,
  line_items: [{
    price: priceId,
    quantity: 1,
  }],
  mode: isSubscription ? 'subscription' : 'payment',
  success_url: `${baseUrl}/billing/success?session_id={CHECKOUT_SESSION_ID}`,
  cancel_url: `${baseUrl}/billing/cancel`,
  metadata: {
    userId: userId,
    projectId: projectId, // for one-time payments
  },
});
```

---

## 11. Success Metrics

### 11.1 Product KPIs

| Metric | Definition | MVP Target | Year 1 Target |
|--------|------------|------------|---------------|
| Active Users | Users with activity in last 30 days | 50 | 300 |
| Projects Created | Total projects across all users | 200 | 2,000 |
| Packages Compiled | Successful compilations | 150 | 1,500 |
| Automated Submissions | Successful portal submissions | 50 | 500 |
| AI Classification Accuracy | % correct without override | 85% | 92% |
| Automation Success Rate | % successful automated submissions | 70% | 85% |

### 11.2 Business KPIs

| Metric | Definition | MVP Target | Year 1 Target |
|--------|------------|------------|---------------|
| MRR | Monthly Recurring Revenue | $5,000 | $30,000 |
| ARPU | Average Revenue Per User | $100 | $120 |
| CAC | Customer Acquisition Cost | < $200 | < $150 |
| LTV | Customer Lifetime Value | > $600 | > $1,000 |
| Churn | Monthly subscriber churn | < 10% | < 5% |
| NPS | Net Promoter Score | > 30 | > 50 |

### 11.3 Analytics Implementation

**Events to Track:**
- User signup, login, logout
- Onboarding steps completed
- Project created, updated, deleted
- Document uploaded, classified, validated
- Package compiled, downloaded
- Submission triggered, completed, failed
- Comments uploaded, processed
- Payment initiated, completed, failed

**Tools:**
- Vercel Analytics (page views, web vitals)
- Custom event tracking (Supabase + custom)
- Stripe Dashboard (revenue metrics)
- Sentry (errors, performance)

---

## 12. Roadmap

### Phase 1: MVP (Months 1-3)

**Month 1: Foundation**
- [ ] Project setup (Next.js, Supabase, Tailwind)
- [ ] Authentication (signup, login, profile)
- [ ] Database schema and migrations
- [ ] Basic UI components and design system
- [ ] Jurisdiction and project type data entry (5-10 jurisdictions)

**Month 2: Core Features**
- [ ] Project creation wizard
- [ ] Document upload and storage
- [ ] AI document classification (basic)
- [ ] Requirements checklist
- [ ] Package compilation (manual order)

**Month 3: Polish & Launch**
- [ ] Package preview and download
- [ ] Manual submission instructions
- [ ] Stripe integration (per-project payments)
- [ ] Error handling and edge cases
- [ ] Testing and bug fixes
- [ ] Soft launch to beta users

### Phase 2: Automation (Months 4-6)

**Month 4:**
- [ ] Portal automation framework (Playwright)
- [ ] Sacramento portal automation
- [ ] AI completeness validation

**Month 5:**
- [ ] 2-3 additional portal automations
- [ ] Plan review comment processing
- [ ] Comment translation and worksheet

**Month 6:**
- [ ] Subscription billing (Stripe)
- [ ] Email generation
- [ ] Expand to 15-20 jurisdictions
- [ ] Public launch

### Phase 3: Scale (Months 7-9)

**Month 7-8:**
- [ ] Full Sacramento region coverage
- [ ] Client portal (shareable status)
- [ ] Advanced analytics dashboard
- [ ] API for integrations

**Month 9:**
- [ ] Mobile-optimized experience
- [ ] Bulk operations
- [ ] White-label exploration
- [ ] Performance optimization

### Future Considerations

- Expansion to Bay Area and Los Angeles
- Commercial project support
- AI-powered pre-submission plan review
- Marketplace for design services
- Native mobile apps

---

## 13. Risks & Mitigation

### 13.1 Technical Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Portal automation breaks | High | High | Robust fallback to manual; monitoring; quick update capability |
| AI classification inaccuracy | Medium | Medium | User override; continuous improvement; clear confidence indicators |
| Scalability issues | Low | High | Load testing; auto-scaling infrastructure; database optimization |
| Security breach | Low | Critical | Security audit; encryption; penetration testing; incident response plan |

### 13.2 Business Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Low user adoption | Medium | High | Beta program; user feedback; iterate on value prop |
| Jurisdiction pushback | Low | Medium | Clear disclaimers; manual fallback; build relationships |
| Competition | Medium | Medium | Focus on UX; build switching costs; expand features |
| Pricing too high/low | Medium | Medium | A/B testing; user research; flexible tiers |

### 13.3 Legal/Compliance Risks

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Liability for errors | Medium | High | Clear ToS disclaimers; user verification steps; insurance |
| Portal ToS violations | Medium | Medium | Legal review; jurisdictional relationships; manual fallback |
| Data privacy issues | Low | High | GDPR/CCPA compliance; privacy policy; data minimization |

---

## 14. Appendices

### 14.1 Glossary

| Term | Definition |
|------|------------|
| ADU | Accessory Dwelling Unit - secondary housing unit on a residential lot |
| JADU | Junior Accessory Dwelling Unit - smaller ADU within existing structure |
| SFR | Single-Family Residence |
| APN | Assessor's Parcel Number - unique ID for property parcels |
| Title 24 | California Building Energy Efficiency Standards |
| CalGreen | California Green Building Standards Code |
| Plan Check | Jurisdiction review of submitted plans for code compliance |
| Correction Letter | List of issues to address from plan check review |

### 14.2 Jurisdiction Portal References

| Jurisdiction | Portal URL | Notes |
|--------------|------------|-------|
| City of Sacramento | https://permits.cityofsacramento.org | ePermit system |
| Sacramento County | https://building.saccounty.net | SacCounty portal |
| City of Elk Grove | https://www.elkgrovecity.org/building | Online submissions |
| City of Roseville | https://www.roseville.ca.us/building | Accela Citizen Access |
| City of Folsom | https://www.folsom.ca.us/building | Building division |
| Placer County | https://www.placer.ca.gov/building | County system |

### 14.3 Document Type Reference

| Type | Code | Category | Typical Content |
|------|------|----------|-----------------|
| Site Plan | SP | Architectural | Property boundaries, setbacks, structures, parking |
| Floor Plan | FP | Architectural | Room layouts, dimensions, fixtures |
| Elevations | EL | Architectural | Exterior views from all sides |
| Roof Plan | RP | Architectural | Roof layout, slopes, materials |
| Foundation Plan | FN | Structural | Foundation layout, footings, reinforcement |
| Framing Plan | FR | Structural | Floor/roof framing, beams, posts |
| Electrical Plan | EP | MEP | Circuits, outlets, panels, fixtures |
| Plumbing Plan | PP | MEP | Fixtures, supply, waste, vents |
| Title 24 | T24 | Compliance | Energy compliance documentation |
| Structural Calculations | SC | Structural | Engineering calculations |

---

*Document Version: 1.0*
*Last Updated: December 2, 2025*
*Status: Ready for Development*




