"use client"
import { StudentPortal } from "./student/student-portal"
import { NursePortal } from "./nurse/nurse-portal"
import Image from "next/image"

interface StudentData {
  studentNumber: string
  password: string
  name: string
}

interface NurseData {
  nurseid: string
  password: string
  name: string
}

interface SinglePageDashboardProps {
  role: 0 | 1
  userData: StudentData | NurseData
  onLogout: () => void
}

export function SinglePageDashboard({ role, userData, onLogout }: SinglePageDashboardProps) {
  const userName = userData.name

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg border-b-4 border-accent sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/pcb-clinic-logo.png" alt="PCB Clinic Logo" width={50} height={50} className="rounded-lg" />
            <div>
              <h1 className="text-2xl font-bold">PCB Clinic System</h1>
              <p className="text-sm opacity-90">{role === 1 ? "Student Portal" : "Nurse/Staff Portal"}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-semibold">{userName}</p>
              <p className="text-sm opacity-75">{role === 1 ? "Student" : "Nurse"}</p>
            </div>
            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area - Single Page */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {role === 1 ? (
          <StudentPortal userName={userName} studentNumber={(userData as StudentData).studentNumber} />
        ) : (
          <NursePortal userName={userName} nurseId={(userData as NurseData).nurseid} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground mt-12 py-6 border-t-4 border-accent">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm opacity-90">
          <p>PCB Clinic Information System &copy; 2025 - Polytechnic College of Botolan</p>
        </div>
      </footer>
    </div>
  )
}
