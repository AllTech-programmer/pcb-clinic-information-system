"use client"
import { StudentDashboard } from "./student/student-dashboard"
import { NurseDashboard } from "./nurse/nurse-dashboard"

interface DashboardProps {
  role: "student" | "nurse"
  userName: string
  onLogout: () => void
}

export function Dashboard({ role, userName, onLogout }: DashboardProps) {
  return (
    <div className="min-h-screen bg-neutral-50">
      {role === "student" ? (
        <StudentDashboard userName={userName} onLogout={onLogout} />
      ) : (
        <NurseDashboard userName={userName} onLogout={onLogout} />
      )}
    </div>
  )
}
