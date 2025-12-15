import { supabase } from "./client"

/**
 * Student Login Function
 * Takes student_number and password, authenticates against students table
 * Returns student data if successful
 */
export async function loginStudent(studentNumber: string, password: string) {
  try {
    const { data: student, error } = await supabase
      .from("students")
      .select("*")
      .eq("student_id", studentNumber)
      .eq("password", password)
      .single()

    if (error) {
      console.error("[v0] Student login error:", error.message)
      return null
    }

    if (!student) {
      console.error("[v0] Invalid student credentials")
      return null
    }

    return { role: 1, user: student }
  } catch (err) {
    console.error("[v0] Student login exception:", err)
    return null
  }
}

/**
 * Nurse Login Function
 * Takes staff_id and password, authenticates against nurses table
 * Returns nurse data if successful
 */
export async function loginNurse(staffId: string, password: string) {
  try {
    const { data: nurse, error } = await supabase
      .from("nurses")
      .select("*")
      .eq("nurse_id", staffId)
      .eq("password", password)
      .single()

    if (error) {
      console.error("[v0] Nurse login error:", error.message)
      return null
    }

    if (!nurse) {
      console.error("[v0] Invalid nurse credentials")
      return null
    }

    return { role: 0, user: nurse }
  } catch (err) {
    console.error("[v0] Nurse login exception:", err)
    return null
  }
}
