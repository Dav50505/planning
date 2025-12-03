-- =====================================================
-- PERMITFLOW SEED DATA
-- Sacramento Region Jurisdictions & Requirements
-- =====================================================

-- -----------------------------------------------------
-- PROJECT TYPES
-- -----------------------------------------------------
INSERT INTO public.project_types (name, short_name, description) VALUES
('Detached ADU', 'ADU-D', 'Detached Accessory Dwelling Unit - standalone structure separate from main residence'),
('Attached ADU / JADU', 'ADU-A', 'Attached Accessory Dwelling Unit or Junior ADU - connected to or within main residence'),
('New Single-Family Residence', 'SFR', 'New construction single-family home on individual lot (not subdivision/tract)');

-- -----------------------------------------------------
-- DOCUMENT TYPES
-- -----------------------------------------------------
INSERT INTO public.document_types (name, short_name, description, category) VALUES
-- Architectural
('Site Plan', 'SP', 'Shows property boundaries, setbacks, existing and proposed structures, parking, landscaping', 'architectural'),
('Floor Plan', 'FP', 'Room layouts, dimensions, door/window locations, fixtures', 'architectural'),
('Elevations', 'EL', 'Exterior views from all sides showing heights, materials, window/door locations', 'architectural'),
('Roof Plan', 'RP', 'Roof layout showing slopes, materials, drainage, vents', 'architectural'),
('Building Sections', 'SEC', 'Cross-section views showing interior construction details', 'architectural'),
('Architectural Details', 'DET', 'Close-up details of specific construction elements', 'architectural'),

-- Structural
('Foundation Plan', 'FN', 'Foundation layout, footings, reinforcement, anchor bolts', 'structural'),
('Framing Plan', 'FR', 'Floor/roof framing layout, beams, posts, connections', 'structural'),
('Structural Details', 'SD', 'Detailed structural connection and reinforcement drawings', 'structural'),
('Structural Calculations', 'SC', 'Engineering calculations for structural elements', 'structural'),

-- MEP (Mechanical, Electrical, Plumbing)
('Electrical Plan', 'EP', 'Electrical circuits, outlets, panels, fixtures, service', 'mep'),
('Plumbing Plan', 'PP', 'Plumbing fixtures, supply lines, waste/vent, water heater', 'mep'),
('Mechanical Plan', 'MP', 'HVAC equipment, ductwork, equipment schedules', 'mep'),

-- Civil
('Grading Plan', 'GP', 'Site grading, drainage, retaining walls', 'civil'),
('Utility Plan', 'UP', 'Utility connections - water, sewer, gas, electric', 'civil'),

-- Compliance
('Title 24 Energy Compliance', 'T24', 'California Energy Code compliance documentation (CF1R, CF2R, CF3R)', 'compliance'),
('CalGreen Checklist', 'CG', 'California Green Building Standards compliance checklist', 'compliance'),
('Fire Sprinkler Plans', 'FS', 'Fire sprinkler layout and calculations (if required)', 'compliance'),
('Soils Report', 'SR', 'Geotechnical investigation and soil report', 'compliance'),

-- Administrative
('Permit Application', 'APP', 'Completed permit application form', 'administrative'),
('Owner Authorization', 'OA', 'Property owner authorization letter for agent submittal', 'administrative'),
('Property Deed', 'PD', 'Copy of property deed or title report', 'administrative'),
('Plot Plan / Survey', 'PLT', 'Professional survey or plot plan showing property boundaries', 'administrative');

-- -----------------------------------------------------
-- JURISDICTIONS
-- -----------------------------------------------------
INSERT INTO public.jurisdictions (name, short_name, type, county, portal_url, portal_login_type, submission_method, automation_status, typical_review_days_min, typical_review_days_max, notes) VALUES
('City of Sacramento', 'SAC', 'city', 'Sacramento', 'https://permits.cityofsacramento.org', 'username_password', 'online_portal', 'beta', 14, 28, 'Main portal for City of Sacramento. ADUs may require separate planning and building applications.'),
('Sacramento County', 'SACCO', 'county', 'Sacramento', 'https://building.saccounty.net', 'username_password', 'online_portal', 'unavailable', 28, 56, 'For unincorporated Sacramento County areas. Soils report typically required.'),
('City of Elk Grove', 'EG', 'city', 'Sacramento', 'https://www.elkgrovecity.org/city_hall/departments_divisions/development_services/building', 'username_password', 'online_portal', 'unavailable', 21, 42, 'Streamlined process for pre-approved ADU designs available.'),
('City of Roseville', 'ROS', 'city', 'Placer', 'https://www.roseville.ca.us/government/departments/development_services/building_services', 'username_password', 'online_portal', 'unavailable', 14, 35, 'Accela Citizen Access portal.'),
('City of Folsom', 'FOL', 'city', 'Sacramento', 'https://www.folsom.ca.us/government/community-development/building-division', 'username_password', 'online_portal', 'unavailable', 21, 42, 'Historic district may have additional requirements.'),
('City of Citrus Heights', 'CH', 'city', 'Sacramento', 'https://www.citrusheights.net/162/Building-Division', 'manual', 'email', 'unavailable', 21, 35, 'Submit via email or in-person.'),
('City of Rancho Cordova', 'RC', 'city', 'Sacramento', 'https://www.cityofranchocordova.org/residents/building-permits', 'username_password', 'online_portal', 'unavailable', 21, 42, 'Online submittal available.'),
('City of Rocklin', 'ROC', 'city', 'Placer', 'https://www.rocklin.ca.us/building', 'username_password', 'online_portal', 'unavailable', 21, 35, 'Part of Placer County system.'),
('Town of Loomis', 'LOM', 'town', 'Placer', 'https://loomis.ca.gov/planning-building/', 'manual', 'in_person', 'unavailable', 21, 35, 'Some areas require design review.'),
('City of Placerville', 'PLA', 'city', 'El Dorado', 'https://www.cityofplacerville.org/building', 'manual', 'email', 'unavailable', 28, 42, 'Historic district has additional requirements.'),
('Placer County', 'PLACO', 'county', 'Placer', 'https://www.placer.ca.gov/2aborcd', 'username_password', 'online_portal', 'unavailable', 28, 56, 'For unincorporated Placer County areas.'),
('City of Lincoln', 'LIN', 'city', 'Placer', 'https://www.lincolnca.gov/en/living-here/building-permits.aspx', 'username_password', 'online_portal', 'unavailable', 21, 42, 'Growing city with active ADU program.'),
('City of Auburn', 'AUB', 'city', 'Placer', 'https://www.auburn.ca.gov/199/Building-Division', 'manual', 'in_person', 'unavailable', 21, 35, 'Historic downtown area has special requirements.'),
('City of Galt', 'GALT', 'city', 'Sacramento', 'https://www.ci.galt.ca.us/departments/community_development/building_division/index.php', 'manual', 'in_person', 'unavailable', 21, 42, 'Smaller jurisdiction, in-person preferred.'),
('City of West Sacramento', 'WSAC', 'city', 'Yolo', 'https://www.cityofwestsacramento.org/residents/building-permits', 'username_password', 'online_portal', 'unavailable', 21, 42, 'In Yolo County but closely tied to Sacramento region.');

-- -----------------------------------------------------
-- JURISDICTION REQUIREMENTS
-- Get IDs for reference
-- -----------------------------------------------------

-- Sacramento City - Detached ADU Requirements
INSERT INTO public.jurisdiction_requirements (jurisdiction_id, project_type_id, document_type_id, display_name, is_required, order_index, description)
SELECT 
    j.id,
    pt.id,
    dt.id,
    dt.name,
    CASE 
        WHEN dt.short_name IN ('SP', 'FP', 'EL', 'FN', 'FR', 'T24', 'APP') THEN TRUE
        ELSE FALSE
    END,
    CASE dt.short_name
        WHEN 'APP' THEN 1
        WHEN 'SP' THEN 2
        WHEN 'FP' THEN 3
        WHEN 'EL' THEN 4
        WHEN 'RP' THEN 5
        WHEN 'SEC' THEN 6
        WHEN 'FN' THEN 7
        WHEN 'FR' THEN 8
        WHEN 'SC' THEN 9
        WHEN 'EP' THEN 10
        WHEN 'PP' THEN 11
        WHEN 'MP' THEN 12
        WHEN 'T24' THEN 13
        ELSE 20
    END,
    dt.description
FROM public.jurisdictions j
CROSS JOIN public.project_types pt
CROSS JOIN public.document_types dt
WHERE j.short_name = 'SAC' 
  AND pt.short_name = 'ADU-D'
  AND dt.short_name IN ('APP', 'SP', 'FP', 'EL', 'RP', 'SEC', 'FN', 'FR', 'SC', 'EP', 'PP', 'MP', 'T24', 'CG');

-- Sacramento City - Attached ADU Requirements (similar to detached)
INSERT INTO public.jurisdiction_requirements (jurisdiction_id, project_type_id, document_type_id, display_name, is_required, order_index, description)
SELECT 
    j.id,
    pt.id,
    dt.id,
    dt.name,
    CASE 
        WHEN dt.short_name IN ('SP', 'FP', 'EL', 'T24', 'APP') THEN TRUE
        ELSE FALSE
    END,
    CASE dt.short_name
        WHEN 'APP' THEN 1
        WHEN 'SP' THEN 2
        WHEN 'FP' THEN 3
        WHEN 'EL' THEN 4
        WHEN 'RP' THEN 5
        WHEN 'SEC' THEN 6
        WHEN 'EP' THEN 10
        WHEN 'PP' THEN 11
        WHEN 'T24' THEN 13
        ELSE 20
    END,
    dt.description
FROM public.jurisdictions j
CROSS JOIN public.project_types pt
CROSS JOIN public.document_types dt
WHERE j.short_name = 'SAC' 
  AND pt.short_name = 'ADU-A'
  AND dt.short_name IN ('APP', 'SP', 'FP', 'EL', 'RP', 'SEC', 'EP', 'PP', 'T24', 'CG');

-- Sacramento City - New SFR Requirements
INSERT INTO public.jurisdiction_requirements (jurisdiction_id, project_type_id, document_type_id, display_name, is_required, order_index, description)
SELECT 
    j.id,
    pt.id,
    dt.id,
    dt.name,
    CASE 
        WHEN dt.short_name IN ('SP', 'FP', 'EL', 'RP', 'FN', 'FR', 'SC', 'EP', 'PP', 'MP', 'T24', 'APP') THEN TRUE
        ELSE FALSE
    END,
    CASE dt.short_name
        WHEN 'APP' THEN 1
        WHEN 'SP' THEN 2
        WHEN 'FP' THEN 3
        WHEN 'EL' THEN 4
        WHEN 'RP' THEN 5
        WHEN 'SEC' THEN 6
        WHEN 'FN' THEN 7
        WHEN 'FR' THEN 8
        WHEN 'SD' THEN 9
        WHEN 'SC' THEN 10
        WHEN 'EP' THEN 11
        WHEN 'PP' THEN 12
        WHEN 'MP' THEN 13
        WHEN 'T24' THEN 14
        WHEN 'CG' THEN 15
        ELSE 20
    END,
    dt.description
FROM public.jurisdictions j
CROSS JOIN public.project_types pt
CROSS JOIN public.document_types dt
WHERE j.short_name = 'SAC' 
  AND pt.short_name = 'SFR'
  AND dt.short_name IN ('APP', 'SP', 'FP', 'EL', 'RP', 'SEC', 'FN', 'FR', 'SD', 'SC', 'EP', 'PP', 'MP', 'GP', 'T24', 'CG', 'SR');

-- Sacramento County - Detached ADU (includes soils report requirement)
INSERT INTO public.jurisdiction_requirements (jurisdiction_id, project_type_id, document_type_id, display_name, is_required, order_index, description)
SELECT 
    j.id,
    pt.id,
    dt.id,
    dt.name,
    CASE 
        WHEN dt.short_name IN ('SP', 'FP', 'EL', 'FN', 'FR', 'T24', 'APP', 'SR') THEN TRUE
        ELSE FALSE
    END,
    CASE dt.short_name
        WHEN 'APP' THEN 1
        WHEN 'SP' THEN 2
        WHEN 'FP' THEN 3
        WHEN 'EL' THEN 4
        WHEN 'RP' THEN 5
        WHEN 'FN' THEN 7
        WHEN 'FR' THEN 8
        WHEN 'SC' THEN 9
        WHEN 'EP' THEN 10
        WHEN 'PP' THEN 11
        WHEN 'T24' THEN 12
        WHEN 'SR' THEN 13
        ELSE 20
    END,
    dt.description
FROM public.jurisdictions j
CROSS JOIN public.project_types pt
CROSS JOIN public.document_types dt
WHERE j.short_name = 'SACCO' 
  AND pt.short_name = 'ADU-D'
  AND dt.short_name IN ('APP', 'SP', 'FP', 'EL', 'RP', 'FN', 'FR', 'SC', 'EP', 'PP', 'T24', 'CG', 'SR');

-- Elk Grove - Detached ADU
INSERT INTO public.jurisdiction_requirements (jurisdiction_id, project_type_id, document_type_id, display_name, is_required, order_index, description)
SELECT 
    j.id,
    pt.id,
    dt.id,
    dt.name,
    CASE 
        WHEN dt.short_name IN ('SP', 'FP', 'EL', 'FN', 'FR', 'T24', 'APP') THEN TRUE
        ELSE FALSE
    END,
    CASE dt.short_name
        WHEN 'APP' THEN 1
        WHEN 'SP' THEN 2
        WHEN 'FP' THEN 3
        WHEN 'EL' THEN 4
        WHEN 'RP' THEN 5
        WHEN 'FN' THEN 7
        WHEN 'FR' THEN 8
        WHEN 'SC' THEN 9
        WHEN 'EP' THEN 10
        WHEN 'PP' THEN 11
        WHEN 'T24' THEN 12
        ELSE 20
    END,
    dt.description
FROM public.jurisdictions j
CROSS JOIN public.project_types pt
CROSS JOIN public.document_types dt
WHERE j.short_name = 'EG' 
  AND pt.short_name = 'ADU-D'
  AND dt.short_name IN ('APP', 'SP', 'FP', 'EL', 'RP', 'FN', 'FR', 'SC', 'EP', 'PP', 'T24', 'CG');

-- Roseville - Detached ADU
INSERT INTO public.jurisdiction_requirements (jurisdiction_id, project_type_id, document_type_id, display_name, is_required, order_index, description)
SELECT 
    j.id,
    pt.id,
    dt.id,
    dt.name,
    CASE 
        WHEN dt.short_name IN ('SP', 'FP', 'EL', 'FN', 'FR', 'T24', 'APP') THEN TRUE
        ELSE FALSE
    END,
    CASE dt.short_name
        WHEN 'APP' THEN 1
        WHEN 'SP' THEN 2
        WHEN 'FP' THEN 3
        WHEN 'EL' THEN 4
        WHEN 'RP' THEN 5
        WHEN 'FN' THEN 7
        WHEN 'FR' THEN 8
        WHEN 'SC' THEN 9
        WHEN 'EP' THEN 10
        WHEN 'PP' THEN 11
        WHEN 'T24' THEN 12
        ELSE 20
    END,
    dt.description
FROM public.jurisdictions j
CROSS JOIN public.project_types pt
CROSS JOIN public.document_types dt
WHERE j.short_name = 'ROS' 
  AND pt.short_name = 'ADU-D'
  AND dt.short_name IN ('APP', 'SP', 'FP', 'EL', 'RP', 'FN', 'FR', 'SC', 'EP', 'PP', 'T24', 'CG');




