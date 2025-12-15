"use client"

import { useState } from "react"
import { LoginPage } from "@/components/login-page"
import { SinglePageDashboard } from "@/components/single-page-dashboard"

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

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<0 | 1 | null>(null)
  const [userData, setUserData] = useState<StudentData | NurseData | null>(null)

  const handleLogin = (role: 0 | 1, data: StudentData | NurseData) => {
    setUserRole(role)
    setUserData(data)
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setUserRole(null)
    setUserData(null)
  }

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />
  }

  return <SinglePageDashboard role={userRole!} userData={userData!} onLogout={handleLogout} />
}
