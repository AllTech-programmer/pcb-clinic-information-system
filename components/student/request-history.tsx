"use client"

import { useState, useEffect } from "react"
import { getCertificateRequestsByStudentId } from "@/lib/supabase/db"

interface RequestHistoryProps {
  studentNumber: string
}

export function RequestHistory({ studentNumber }: RequestHistoryProps) {
  const [requests, setRequests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        setLoading(true)
        const data = await getCertificateRequestsByStudentId(studentNumber)
        setRequests(data || [])
      } catch (err) {
        console.error("[v0] Error fetching requests:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchRequests()
  }, [studentNumber])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-warning/10 text-warning border-warning/20"
      case "approved":
        return "bg-accent/10 text-accent border-accent/20"
      case "rejected":
        return "bg-danger/10 text-danger border-danger/20"
      default:
        return "bg-muted/10 text-muted-foreground border-muted/20"
    }
  }

  if (loading) {
    return <div className="text-center py-12 text-muted-foreground">Loading requests...</div>
  }

  return (
    <div className="space-y-4">
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Request Type</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Request Date</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request.id} className="border-b border-border/50 hover:bg-muted/50">
                <td className="py-3 px-4 text-foreground font-medium capitalize">{request.certificate_type}</td>
                <td className="py-3 px-4 text-muted-foreground">
                  {new Date(request.requested_at).toLocaleDateString()}
                </td>
                <td className="py-3 px-4">
                  <span
                    className={`text-xs px-3 py-1 rounded-full border capitalize ${getStatusColor(request.status)}`}
                  >
                    {request.status}
                  </span>
                </td>
                <td className="py-3 px-4">
                  {request.status === "approved" && (
                    <button className="text-xs text-primary hover:underline font-medium">Print</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {requests.length === 0 && (
        <div className="card text-center py-12">
          <p className="text-muted-foreground">No requests yet. Start by requesting a certificate above.</p>
        </div>
      )}
    </div>
  )
}
