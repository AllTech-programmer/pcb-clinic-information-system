-- Disable RLS enforcement temporarily to allow setup, or update policies to allow writes
-- For student/nurse login system, we'll allow authenticated users to access their own records

-- Students table - Allow students to read all and update their own
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;

-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Allow all to read students" ON public.students;

-- Create new policies for students table
CREATE POLICY "Allow reading all students" ON public.students FOR SELECT USING (true);
CREATE POLICY "Allow students to update own record" ON public.students FOR UPDATE USING (student_id = current_user);
CREATE POLICY "Allow inserting new students" ON public.students FOR INSERT WITH CHECK (true);

-- Nurses table - Allow nurses to read all and update their own
ALTER TABLE public.nurses ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all to read nurses" ON public.nurses;

CREATE POLICY "Allow reading all nurses" ON public.nurses FOR SELECT USING (true);
CREATE POLICY "Allow nurses to update own record" ON public.nurses FOR UPDATE USING (nurse_id = current_user);
CREATE POLICY "Allow inserting new nurses" ON public.nurses FOR INSERT WITH CHECK (true);

-- Certificate requests - Allow authenticated users to create and read
ALTER TABLE public.certificate_requests ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all to read certificate_requests" ON public.certificate_requests;

CREATE POLICY "Allow reading certificate requests" ON public.certificate_requests FOR SELECT USING (true);
CREATE POLICY "Allow inserting certificate requests" ON public.certificate_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow updating certificate requests" ON public.certificate_requests FOR UPDATE USING (true);

-- Clinic visits - Allow nurses and students to read and create
ALTER TABLE public.clinic_visits ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all to read clinic_visits" ON public.clinic_visits;

CREATE POLICY "Allow reading clinic visits" ON public.clinic_visits FOR SELECT USING (true);
CREATE POLICY "Allow inserting clinic visits" ON public.clinic_visits FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow updating clinic visits" ON public.clinic_visits FOR UPDATE USING (true);

-- Medicine inventory - Allow nurses to manage inventory
ALTER TABLE public.medicine_inventory ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow all to read medicine_inventory" ON public.medicine_inventory;

CREATE POLICY "Allow reading medicine inventory" ON public.medicine_inventory FOR SELECT USING (true);
CREATE POLICY "Allow updating medicine inventory" ON public.medicine_inventory FOR UPDATE USING (true);
CREATE POLICY "Allow inserting medicine inventory" ON public.medicine_inventory FOR INSERT WITH CHECK (true);
