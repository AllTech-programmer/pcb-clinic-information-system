"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { StudentHome } from "./student-home"
import { CertificateRequest } from "./certificate-request"
import { RequestHistory } from "./request-history"

interface StudentPortalProps {
  userName: string
  studentNumber: string
}

export function StudentPortal({ userName, studentNumber }: StudentPortalProps) {
  const [activeTab, setActiveTab] = useState("home")

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-primary-foreground">
        <h2 className="text-3xl font-bold mb-2">Welcome, {userName}!</h2>
        <p className="opacity-90">Manage your health records and request medical documents</p>
      </div>

      {/* Tabbed Interface */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-secondary">
          <TabsTrigger value="home">Home</TabsTrigger>
          <TabsTrigger value="certificates">Request Certificate</TabsTrigger>
          <TabsTrigger value="requests">Request History</TabsTrigger>
        </TabsList>

        <div className="mt-6 space-y-6">
          <TabsContent value="home">
            <StudentHome studentNumber={studentNumber} />
          </TabsContent>

          <TabsContent value="certificates">
            <CertificateRequest studentNumber={studentNumber} studentName={userName} />
          </TabsContent>

          <TabsContent value="requests">
            <RequestHistory studentNumber={studentNumber} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
