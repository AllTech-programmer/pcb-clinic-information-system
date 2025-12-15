-- Create students table
CREATE TABLE IF NOT EXISTS public.students (
  student_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  course TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  password_hash TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create nurses table
CREATE TABLE IF NOT EXISTS public.nurses (
  nurse_id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  phone TEXT,
  department TEXT,
  password_hash TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create certificate_requests table
CREATE TABLE IF NOT EXISTS public.certificate_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.students(student_id) ON DELETE CASCADE,
  certificate_type TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  approved_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create medicine_inventory table
CREATE TABLE IF NOT EXISTS public.medicine_inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  medicine_name TEXT NOT NULL,
  quantity INTEGER NOT NULL,
  unit TEXT,
  expiry_date DATE,
  supplier TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create clinic_visits table
CREATE TABLE IF NOT EXISTS public.clinic_visits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id TEXT NOT NULL REFERENCES public.students(student_id) ON DELETE CASCADE,
  nurse_id TEXT NOT NULL REFERENCES public.nurses(nurse_id) ON DELETE CASCADE,
  visit_date TIMESTAMP NOT NULL,
  concern TEXT,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_certificate_requests_student_id ON public.certificate_requests(student_id);
CREATE INDEX IF NOT EXISTS idx_clinic_visits_student_id ON public.clinic_visits(student_id);
CREATE INDEX IF NOT EXISTS idx_clinic_visits_nurse_id ON public.clinic_visits(nurse_id);

-- Enable Row Level Security (optional but recommended for security)
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nurses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificate_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.medicine_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinic_visits ENABLE ROW LEVEL SECURITY;

-- Create basic RLS policies to allow all authenticated users to read
-- Note: In production, you should create more restrictive policies
CREATE POLICY "Allow all to read students" ON public.students FOR SELECT USING (true);
CREATE POLICY "Allow all to read nurses" ON public.nurses FOR SELECT USING (true);
CREATE POLICY "Allow all to read certificate_requests" ON public.certificate_requests FOR SELECT USING (true);
CREATE POLICY "Allow all to read medicine_inventory" ON public.medicine_inventory FOR SELECT USING (true);
CREATE POLICY "Allow all to read clinic_visits" ON public.clinic_visits FOR SELECT USING (true);
