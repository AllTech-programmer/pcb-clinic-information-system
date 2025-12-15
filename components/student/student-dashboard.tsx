"use client"

import { useState } from "react"
import { Navigation } from "../navigation"
import { StudentHome } from "./student-home"
import { MessagePage } from "../pages/message-page"
import { DocumentRequestPage } from "../pages/document-request-page"
import { AnnouncementPage } from "../pages/announcement-page"
import { HelpSupportPage } from "../pages/help-support-page"

interface StudentDashboardProps {
  userName: string
  onLogout: () => void
}

export function StudentDashboard({ userName, onLogout }: StudentDashboardProps) {
  const [currentPage, setCurrentPage] = useState("home")

  return (
    <div className="flex h-screen bg-neutral-50">
      <Navigation role="student" currentPage={currentPage} onPageChange={setCurrentPage} onLogout={onLogout} />

      <main className="flex-1 overflow-auto">
        {currentPage === "home" && <StudentHome userName={userName} />}
        {currentPage === "message" && <MessagePage role="student" />}
        {currentPage === "documents" && <DocumentRequestPage role="student" />}
        {currentPage === "announcements" && <AnnouncementPage />}
        {currentPage === "help" && <HelpSupportPage />}
      </main>
    </div>
  )
}
