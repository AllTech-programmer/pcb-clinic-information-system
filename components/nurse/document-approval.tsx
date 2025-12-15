"use client"

import { useState } from "react"

interface DocumentRequest {
  id: string
  studentName: string
  studentCourse: string
  certificateType: "Medical" | "Dental" | "Sports"
  requestDate: string
  purpose: string
  status: "Pending" | "Approved" | "Disapproved"
}

export function DocumentApproval() {
  const [requests, setRequests] = useState<DocumentRequest[]>([
    {
      id: "1",
      studentName: "Maria Abella",
      studentCourse: "BSIT",
      certificateType: "Medical",
      requestDate: "November 19, 2025",
      purpose: "For sports activity clearance",
      status: "Pending",
    },
    {
      id: "2",
      studentName: "Juan Acosta",
      studentCourse: "EDUC",
      certificateType: "Dental",
      requestDate: "November 18, 2025",
      purpose: "Annual dental checkup record",
      status: "Pending",
    },
    {
      id: "3",
      studentName: "Anna Aquino",
      studentCourse: "BSCS",
      certificateType: "Medical",
      requestDate: "November 17, 2025",
      purpose: "For medical examination",
      status: "Approved",
    },
  ])

  const handleApprove = (id: string) => {
    setRequests((prev) => prev.map((req) => (req.id === id ? { ...req, status: "Approved" } : req)))
  }

  const handleDisapprove = (id: string) => {
    setRequests((prev) => prev.map((req) => (req.id === id ? { ...req, status: "Disapproved" } : req)))
  }

  const getStatusColor = (status: DocumentRequest["status"]) => {
    switch (status) {
      case "Pending":
        return "bg-warning/10 text-warning border-warning/20"
      case "Approved":
        return "bg-accent/10 text-accent border-accent/20"
      case "Disapproved":
        return "bg-danger/10 text-danger border-danger/20"
    }
  }

  return (
    <div className="space-y-4">
      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4">
        {["Pending", "Approved", "Disapproved"].map((status) => (
          <button
            key={status}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-colors border border-border hover:bg-muted"
          >
            {status}
          </button>
        ))}
      </div>

      {/* Requests Table */}
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Student Name</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Course</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Certificate Type</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Request Date</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request.id} className="border-b border-border/50 hover:bg-muted/50">
                <td className="py-3 px-4 text-foreground font-medium">{request.studentName}</td>
                <td className="py-3 px-4 text-muted-foreground">{request.studentCourse}</td>
                <td className="py-3 px-4 text-foreground">{request.certificateType}</td>
                <td className="py-3 px-4 text-muted-foreground">{request.requestDate}</td>
                <td className="py-3 px-4">
                  <span className={`text-xs px-3 py-1 rounded-full border ${getStatusColor(request.status)}`}>
                    {request.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {request.status === "Pending" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleApprove(request.id)}
                        className="text-xs px-2 py-1 rounded bg-accent text-accent-foreground hover:bg-accent/90"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleDisapprove(request.id)}
                        className="text-xs px-2 py-1 rounded bg-danger text-danger-foreground hover:bg-danger/90"
                      >
                        Disapprove
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
