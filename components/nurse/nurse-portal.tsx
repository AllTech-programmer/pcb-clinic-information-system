"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { NurseHome } from "./nurse-home"
import { StudentListPage } from "./student-list-page"
import { DocumentApproval } from "./document-approval"
import { MedicineInventory } from "./medicine-inventory"
import { NurseReports } from "./nurse-reports"

interface NursePortalProps {
  userName: string
  nurseId: string
}

export function NursePortal({ userName, nurseId }: NursePortalProps) {
  const [activeTab, setActiveTab] = useState("home")

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-primary-foreground">
        <h2 className="text-3xl font-bold mb-2">Welcome, Nurse {userName}!</h2>
        <p className="opacity-90">Manage student records, approve requests, and maintain clinic operations</p>
      </div>

      {/* Tabbed Interface */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-secondary">
          <TabsTrigger value="home">Home</TabsTrigger>
          <TabsTrigger value="students">Students</TabsTrigger>
          <TabsTrigger value="requests">Document Requests</TabsTrigger>
          <TabsTrigger value="inventory">Medicine Inventory</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <div className="mt-6 space-y-6">
          <TabsContent value="home">
            <NurseHome userName={userName} />
          </TabsContent>

          <TabsContent value="students">
            <StudentListPage />
          </TabsContent>

          <TabsContent value="requests">
            <DocumentApproval />
          </TabsContent>

          <TabsContent value="inventory">
            <MedicineInventory />
          </TabsContent>

          <TabsContent value="reports">
            <NurseReports />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  )
}
