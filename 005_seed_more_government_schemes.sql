-- Insert more comprehensive government schemes data
INSERT INTO public.government_schemes (title, description, eligibility_criteria, benefits, application_process, documents_required, deadline, state, category, contact_info, is_active) VALUES

-- Income Support Schemes
('PM-KISAN Samman Nidhi', 'Direct income support of Rs 6000 per year to small and marginal farmers', 
ARRAY['Small and marginal farmers', 'Cultivable land ownership', 'Valid Aadhaar card'], 
ARRAY['Rs 6000 per year in 3 installments of Rs 2000 each', 'Direct bank transfer', 'No paperwork after registration'], 
'Online registration through PM-KISAN portal or Common Service Centers', 
ARRAY['Aadhaar card', 'Bank account details', 'Land ownership documents', 'Mobile number'], 
'2024-12-31', 'All India', 'Income Support', 
'{"phone": "155261", "email": "pmkisan-ict@gov.in", "website": "pmkisan.gov.in"}', true),

-- Credit and Loan Schemes
('Kisan Credit Card (KCC)', 'Flexible credit facility for farmers to meet agricultural and allied activities', 
ARRAY['All farmers including tenant farmers', 'Sharecroppers', 'Self Help Group members'], 
ARRAY['Credit limit based on cropping pattern', 'Flexible repayment', 'Insurance coverage', 'Lower interest rates'], 
'Apply through banks, cooperative societies, or RRBs', 
ARRAY['Application form', 'Identity proof', 'Address proof', 'Land documents', 'Income proof'], 
'2024-12-31', 'All India', 'Agricultural Credit', 
'{"phone": "1800-180-1551", "email": "kcc@nabard.org", "website": "nabard.org"}', true),

('Agriculture Infrastructure Fund', 'Financing facility for agriculture infrastructure projects', 
ARRAY['Farmers', 'FPOs', 'Agri-entrepreneurs', 'Cooperatives'], 
ARRAY['Rs 1 lakh crore fund', '3% interest subvention', '2% credit guarantee'], 
'Apply through banks with project proposal', 
ARRAY['Project report', 'Land documents', 'Financial statements', 'Registration certificates'], 
'2025-03-31', 'All India', 'Infrastructure Finance', 
'{"phone": "1800-180-1551", "website": "agriinfra.dac.gov.in"}', true),

-- Insurance Schemes
('Pradhan Mantri Fasal Bima Yojana (PMFBY)', 'Comprehensive crop insurance scheme for farmers', 
ARRAY['All farmers growing notified crops', 'Sharecroppers and tenant farmers', 'Loanee and non-loanee farmers'], 
ARRAY['Coverage against natural calamities', 'Low premium rates', 'Quick claim settlement', 'Use of technology for assessment'], 
'Apply through banks, insurance companies, or online portal', 
ARRAY['Application form', 'Aadhaar card', 'Bank account details', 'Land records', 'Sowing certificate'], 
'2024-06-30', 'All India', 'Crop Insurance', 
'{"phone": "1800-266-0700", "email": "support@pmfby.gov.in", "website": "pmfby.gov.in"}', true),

('Weather Based Crop Insurance Scheme', 'Insurance based on weather parameters', 
ARRAY['All farmers', 'Notified crops and areas'], 
ARRAY['Quick settlement', 'Transparent process', 'Weather station based assessment'], 
'Through insurance companies and banks', 
ARRAY['Application form', 'Land documents', 'Aadhaar card', 'Bank details'], 
'2024-12-31', 'All India', 'Weather Insurance', 
'{"phone": "1800-180-1551", "website": "agricoop.nic.in"}', true),

-- Subsidy Schemes
('Sub-Mission on Agricultural Mechanization', 'Financial assistance for farm mechanization', 
ARRAY['Individual farmers', 'Custom Hiring Centers', 'FPOs'], 
ARRAY['40-50% subsidy on farm equipment', 'Priority to SC/ST/Women farmers', 'Custom hiring center support'], 
'Apply through state agriculture departments', 
ARRAY['Application form', 'Quotations', 'Bank details', 'Caste certificate if applicable'], 
'2024-12-31', 'All India', 'Mechanization Subsidy', 
'{"phone": "1800-180-1551", "website": "agrimachinery.nic.in"}', true),

('National Mission for Sustainable Agriculture', 'Promoting sustainable agriculture practices', 
ARRAY['All farmers', 'FPOs', 'SHGs'], 
ARRAY['Financial assistance for sustainable practices', 'Soil health improvement', 'Water conservation support'], 
'Through state implementing agencies', 
ARRAY['Application form', 'Land documents', 'Project proposal'], 
'2024-12-31', 'All India', 'Sustainability Subsidy', 
'{"phone": "1800-180-1551", "website": "nmsa.dac.gov.in"}', true),

-- Training and Skill Development
('Pradhan Mantri Kaushal Vikas Yojana (Agriculture)', 'Skill development program for agriculture sector', 
ARRAY['Youth aged 18-35 years', 'Farmers and farm workers', 'Rural youth'], 
ARRAY['Free skill training', 'Certification', 'Job placement assistance', 'Financial incentives'], 
'Register through PMKVY centers or online portal', 
ARRAY['Aadhaar card', 'Age proof', 'Educational certificates', 'Passport size photos'], 
'2024-12-31', 'All India', 'Skill Development', 
'{"phone": "1800-123-9626", "email": "info@pmkvyofficial.org", "website": "pmkvyofficial.org"}', true),

('Krishi Vigyan Kendra Training Programs', 'Technical training for farmers and extension workers', 
ARRAY['Farmers', 'Farm women', 'Rural youth', 'Extension workers'], 
ARRAY['Technical knowledge', 'Practical training', 'Demonstration plots', 'Follow-up support'], 
'Contact nearest KVK center', 
ARRAY['Application form', 'Identity proof', 'Educational qualification proof'], 
'2024-12-31', 'All India', 'Technical Training', 
'{"phone": "1800-180-1551", "website": "kvk.icar.gov.in"}', true),

-- State-specific schemes (examples)
('Rythu Bandhu Scheme', 'Investment support for farmers in Telangana', 
ARRAY['Land-owning farmers in Telangana', 'Valid land records'], 
ARRAY['Rs 5000 per acre per season', 'Direct bank transfer', 'Two seasons support'], 
'Automatic enrollment based on land records', 
ARRAY['Land documents', 'Aadhaar card', 'Bank account details'], 
'2024-12-31', 'Telangana', 'State Income Support', 
'{"phone": "1800-425-0794", "website": "rythubandhu.telangana.gov.in"}', true),

('Kalia Scheme', 'Comprehensive support for farmers and landless agricultural laborers in Odisha', 
ARRAY['Small and marginal farmers in Odisha', 'Landless agricultural laborers'], 
ARRAY['Rs 25000 for cultivation support', 'Rs 12500 for landless laborers', 'Life insurance coverage'], 
'Online application through official portal', 
ARRAY['Aadhaar card', 'Bank account details', 'Land documents (if applicable)'], 
'2024-12-31', 'Odisha', 'State Comprehensive Support', 
'{"phone": "1800-345-6770", "website": "kalia.odisha.gov.in"}', true);

-- Update existing schemes with more details
UPDATE public.government_schemes 
SET 
  benefits = ARRAY['Rs 6000 per year in 3 equal installments', 'Direct benefit transfer to bank account', 'No intermediary involvement', 'Covers all landholding farmers'],
  eligibility_criteria = ARRAY['Small and marginal farmers', 'Landholding farmers families', 'Valid Aadhaar card mandatory', 'Bank account linked to Aadhaar'],
  documents_required = ARRAY['Aadhaar card', 'Bank account passbook', 'Land ownership documents', 'Mobile number for SMS alerts']
WHERE title = 'PM-KISAN Scheme';
