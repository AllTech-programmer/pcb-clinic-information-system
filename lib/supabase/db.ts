import { supabase } from "./client"

// ============================================
// STUDENTS TABLE - CRUD Operations
// ============================================

export async function getStudents() {
  const { data, error } = await supabase.from("students").select("*").order("name", { ascending: true })

  if (error) throw error
  return data
}

export async function getStudentById(studentId: string) {
  const { data, error } = await supabase.from("students").select("*").eq("student_id", studentId).single()

  if (error) throw error
  return data
}

export async function createStudent(student: {
  student_id: string
  name: string
  course: string
  email: string
  phone: string
}) {
  const { data, error } = await supabase.from("students").insert([student]).select().single()

  if (error) throw error
  return data
}

export async function updateStudent(studentId: string, updates: Partial<any>) {
  const { data, error } = await supabase.from("students").update(updates).eq("student_id", studentId).select().single()

  if (error) throw error
  return data
}

export async function deleteStudent(studentId: string) {
  const { error } = await supabase.from("students").delete().eq("student_id", studentId)

  if (error) throw error
}

// ============================================
// NURSES TABLE - CRUD Operations
// ============================================

export async function getNurses() {
  const { data, error } = await supabase.from("nurses").select("*").order("name", { ascending: true })

  if (error) throw error
  return data
}

export async function getNurseById(nurseId: string) {
  const { data, error } = await supabase.from("nurses").select("*").eq("nurse_id", nurseId).single()

  if (error) throw error
  return data
}

export async function createNurse(nurse: {
  nurse_id: string
  name: string
  email: string
  phone: string
  department: string
}) {
  const { data, error } = await supabase.from("nurses").insert([nurse]).select().single()

  if (error) throw error
  return data
}

export async function updateNurse(nurseId: string, updates: Partial<any>) {
  const { data, error } = await supabase.from("nurses").update(updates).eq("nurse_id", nurseId).select().single()

  if (error) throw error
  return data
}

export async function deleteNurse(nurseId: string) {
  const { error } = await supabase.from("nurses").delete().eq("nurse_id", nurseId)

  if (error) throw error
}

// ============================================
// CERTIFICATE_REQUESTS TABLE - CRUD Operations
// ============================================

export async function getCertificateRequests() {
  const { data, error } = await supabase
    .from("certificate_requests")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) throw error
  return data
}

export async function getCertificateRequestsByStudentId(studentId: string) {
  const { data, error } = await supabase
    .from("certificate_requests")
    .select("*")
    .eq("student_id", studentId)
    .order("created_at", { ascending: false })

  if (error) throw error
  return data
}

export async function createCertificateRequest(request: {
  student_id: string
  certificate_type: string
  status: string
  requested_at: string
}) {
  const { data, error } = await supabase.from("certificate_requests").insert([request]).select().single()

  if (error) throw error
  return data
}

export async function updateCertificateRequest(requestId: string, updates: Partial<any>) {
  const { data, error } = await supabase
    .from("certificate_requests")
    .update(updates)
    .eq("id", requestId)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteCertificateRequest(requestId: string) {
  const { error } = await supabase.from("certificate_requests").delete().eq("id", requestId)

  if (error) throw error
}

// ============================================
// MEDICINE_INVENTORY TABLE - CRUD Operations
// ============================================

export async function getMedicineInventory() {
  const { data, error } = await supabase
    .from("medicine_inventory")
    .select("*")
    .order("medicine_name", { ascending: true })

  if (error) throw error
  return data
}

export async function getMedicineById(medicineId: string) {
  const { data, error } = await supabase.from("medicine_inventory").select("*").eq("id", medicineId).single()

  if (error) throw error
  return data
}

export async function createMedicine(medicine: {
  medicine_name: string
  quantity: number
  unit: string
  expiry_date: string
  supplier: string
}) {
  const { data, error } = await supabase.from("medicine_inventory").insert([medicine]).select().single()

  if (error) throw error
  return data
}

export async function updateMedicine(medicineId: string, updates: Partial<any>) {
  const { data, error } = await supabase
    .from("medicine_inventory")
    .update(updates)
    .eq("id", medicineId)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function dispenseMedicine(medicineId: string, quantityToDispense: number) {
  // Get current quantity
  const medicine = await getMedicineById(medicineId)
  const newQuantity = Math.max(0, medicine.quantity - quantityToDispense)

  // Update with new quantity
  return updateMedicine(medicineId, { quantity: newQuantity })
}

export async function deleteMedicine(medicineId: string) {
  const { error } = await supabase.from("medicine_inventory").delete().eq("id", medicineId)

  if (error) throw error
}

// ============================================
// CLINIC_VISITS TABLE - CRUD Operations
// ============================================

export async function getClinicVisits() {
  const { data, error } = await supabase.from("clinic_visits").select("*").order("visit_date", { ascending: false })

  if (error) throw error
  return data
}

export async function getClinicVisitsByStudentId(studentId: string) {
  const { data, error } = await supabase
    .from("clinic_visits")
    .select("*")
    .eq("student_id", studentId)
    .order("visit_date", { ascending: false })

  if (error) throw error
  return data
}

export async function createClinicVisit(visit: {
  student_id: string
  nurse_id: string
  visit_date: string
  concern: string
  notes: string
}) {
  const { data, error } = await supabase.from("clinic_visits").insert([visit]).select().single()

  if (error) throw error
  return data
}

export async function updateClinicVisit(visitId: string, updates: Partial<any>) {
  const { data, error } = await supabase.from("clinic_visits").update(updates).eq("id", visitId).select().single()

  if (error) throw error
  return data
}

export async function deleteClinicVisit(visitId: string) {
  const { error } = await supabase.from("clinic_visits").delete().eq("id", visitId)

  if (error) throw error
}
