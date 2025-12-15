"use client"

import { useState } from "react"

interface NavigationProps {
  role: "student" | "nurse"
  currentPage: string
  onPageChange: (page: string) => void
  onLogout: () => void
}

export function Navigation({ role, currentPage, onPageChange, onLogout }: NavigationProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const studentMenu = [
    { id: "home", label: "Home" },
    { id: "message", label: "Messages" },
    { id: "documents", label: "Request Documents" },
    { id: "announcements", label: "Announcements" },
    { id: "help", label: "Help & Support" },
  ]

  const nurseMenu = [
    { id: "home", label: "Home" },
    { id: "students", label: "Students" },
    { id: "message", label: "Messages" },
    { id: "documents", label: "Document Requests" },
    { id: "medicine", label: "Medicine Inventory" },
    { id: "reports", label: "Reports" },
    { id: "announcements", label: "Announcements" },
    { id: "help", label: "Help & Support" },
  ]

  const menu = role === "student" ? studentMenu : nurseMenu

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`w-64 bg-primary text-white shadow-lg transition-transform duration-300 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 fixed lg:relative h-screen z-40`}
      >
        <div className="p-4">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center font-bold">
              PCB
            </div>
            <div>
              <h1 className="font-bold text-sm">PCB Clinic</h1>
              <p className="text-xs opacity-75">{role === "student" ? "Student Portal" : "Nurse Portal"}</p>
            </div>
          </div>

          <nav className="space-y-2">
            {menu.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onPageChange(item.id)
                  setIsMobileOpen(false)
                }}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  currentPage === item.id ? "bg-blue-900 text-white" : "hover:bg-blue-900 text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Logout Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-900">
          <button
            onClick={onLogout}
            className="w-full px-4 py-2 bg-danger text-white rounded-lg hover:bg-red-600 transition-colors text-sm font-medium"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-primary text-white shadow-lg h-16 flex items-center justify-between px-4 z-50">
        <h1 className="font-bold">PCB Clinic</h1>
        <button onClick={() => setIsMobileOpen(!isMobileOpen)} className="p-2 hover:bg-blue-900 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30" onClick={() => setIsMobileOpen(false)} />
      )}
    </>
  )
}
