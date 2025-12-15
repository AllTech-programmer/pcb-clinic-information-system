-- Seed sample data for testing
INSERT INTO public.students (student_id, name, course, email, phone, password_hash) VALUES
  ('2024001', 'John Doe', 'BS Computer Science', 'john.doe@pcb.edu.ph', '09123456789', 'password'),
  ('2024002', 'Jane Smith', 'BS Nursing', 'jane.smith@pcb.edu.ph', '09234567890', 'password'),
  ('2024003', 'Maria Garcia', 'BS Education', 'maria.garcia@pcb.edu.ph', '09345678901', 'password')
ON CONFLICT DO NOTHING;

INSERT INTO public.nurses (nurse_id, name, email, phone, department, password_hash) VALUES
  ('N001', 'Dr. Sarah Johnson', 'sarah.johnson@pcb.edu.ph', '09111111111', 'General Medicine', 'password'),
  ('N002', 'Nurse Maria Santos', 'maria.santos@pcb.edu.ph', '09222222222', 'Dental', 'password')
ON CONFLICT DO NOTHING;

INSERT INTO public.medicine_inventory (medicine_name, quantity, unit, expiry_date, supplier) VALUES
  ('Paracetamol', 100, 'tablets', '2026-12-31', 'PharmaCorp'),
  ('Ibuprofen', 50, 'tablets', '2026-06-30', 'HealthSupply'),
  ('Antibiotic Cream', 20, 'tubes', '2025-08-15', 'MediDist'),
  ('Cotton Gauze', 500, 'pieces', '2026-03-31', 'SterileSupply')
ON CONFLICT DO NOTHING;

INSERT INTO public.clinic_visits (student_id, nurse_id, visit_date, concern, notes) VALUES
  ('2024001', 'N001', NOW() - INTERVAL '2 days', 'Headache', 'Given paracetamol'),
  ('2024002', 'N002', NOW() - INTERVAL '5 days', 'Dental check-up', 'Minor cavity found'),
  ('2024003', 'N001', NOW() - INTERVAL '1 day', 'Flu symptoms', 'Rest and fluids recommended')
ON CONFLICT DO NOTHING;
