"use client"

import { useState } from "react"
import { Navigation } from "../navigation"
import { NurseHome } from "./nurse-home"
import { StudentListPage } from "./student-list-page"
import { MessagePage } from "../pages/message-page"
import { DocumentRequestPage } from "../pages/document-request-page"
import { AnnouncementPage } from "../pages/announcement-page"
import { HelpSupportPage } from "../pages/help-support-page"
import { MedicineInventory } from "./medicine-inventory"
import { ReportsPage } from "./reports-page"

interface NurseDashboardProps {
  userName: string
  onLogout: () => void
}

export function NurseDashboard({ userName, onLogout }: NurseDashboardProps) {
  const [currentPage, setCurrentPage] = useState("home")
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null)

  return (
    <div className="flex h-screen bg-neutral-50">
      <Navigation role="nurse" currentPage={currentPage} onPageChange={setCurrentPage} onLogout={onLogout} />

      <main className="flex-1 overflow-auto">
        {currentPage === "home" && <NurseHome userName={userName} />}
        {currentPage === "students" && <StudentListPage onSelectStudent={setSelectedStudent} />}
        {currentPage === "message" && <MessagePage role="nurse" />}
        {currentPage === "documents" && <DocumentRequestPage role="nurse" />}
        {currentPage === "announcements" && <AnnouncementPage />}
        {currentPage === "medicine" && <MedicineInventory />}
        {currentPage === "reports" && <ReportsPage />}
        {currentPage === "help" && <HelpSupportPage />}
      </main>
    </div>
  )
}
