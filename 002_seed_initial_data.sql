-- Insert sample crops data
INSERT INTO public.crops (name, scientific_name, category, season, growth_duration, water_requirement, soil_type, climate_requirement, market_price) VALUES
('Rice', 'Oryza sativa', 'Cereal', 'Kharif', 120, 'High', 'Clay loam', 'Tropical', 2500.00),
('Wheat', 'Triticum aestivum', 'Cereal', 'Rabi', 120, 'Medium', 'Loam', 'Temperate', 2200.00),
('Maize', 'Zea mays', 'Cereal', 'Kharif', 90, 'Medium', 'Well-drained loam', 'Tropical', 1800.00),
('Cotton', 'Gossypium hirsutum', 'Cash Crop', 'Kharif', 180, 'Medium', 'Black cotton soil', 'Semi-arid', 5500.00),
('Sugarcane', 'Saccharum officinarum', 'Cash Crop', 'Annual', 365, 'High', 'Rich loam', 'Tropical', 3200.00),
('Tomato', 'Solanum lycopersicum', 'Vegetable', 'All seasons', 75, 'Medium', 'Well-drained loam', 'Temperate', 3000.00),
('Potato', 'Solanum tuberosum', 'Vegetable', 'Rabi', 90, 'Medium', 'Sandy loam', 'Cool temperate', 2000.00),
('Onion', 'Allium cepa', 'Vegetable', 'Rabi', 120, 'Low', 'Well-drained loam', 'Temperate', 2500.00),
('Soybean', 'Glycine max', 'Oilseed', 'Kharif', 100, 'Medium', 'Well-drained loam', 'Temperate', 4000.00),
('Groundnut', 'Arachis hypogaea', 'Oilseed', 'Kharif', 120, 'Low', 'Sandy loam', 'Tropical', 5000.00);

-- Insert sample government schemes
INSERT INTO public.government_schemes (title, description, eligibility_criteria, benefits, application_process, documents_required, deadline, state, category, contact_info, is_active) VALUES
('PM-KISAN Scheme', 'Direct income support to farmers', ARRAY['Small and marginal farmers', 'Land ownership required'], ARRAY['₹6000 per year in 3 installments'], 'Online application through PM-KISAN portal', ARRAY['Aadhaar card', 'Land documents', 'Bank account details'], '2024-12-31', 'All India', 'Income Support', '{"phone": "155261", "website": "pmkisan.gov.in"}', true),
('Crop Insurance Scheme', 'Insurance coverage for crop losses', ARRAY['All farmers', 'Crop cultivation required'], ARRAY['Insurance coverage up to sum insured', 'Premium subsidy'], 'Through banks and insurance companies', ARRAY['Land documents', 'Sowing certificate', 'Aadhaar card'], '2024-06-30', 'All India', 'Insurance', '{"phone": "1800-180-1551", "website": "pmfby.gov.in"}', true),
('Soil Health Card Scheme', 'Soil testing and nutrient management', ARRAY['All farmers'], ARRAY['Free soil testing', 'Fertilizer recommendations'], 'Through agriculture department', ARRAY['Land documents', 'Farmer ID'], '2024-12-31', 'All India', 'Soil Management', '{"phone": "1800-180-1551", "website": "soilhealth.dac.gov.in"}', true);
