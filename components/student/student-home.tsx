"use client"

import { useState, useEffect } from "react"
import { getClinicVisitsByStudentId, getCertificateRequestsByStudentId } from "@/lib/supabase/db"

interface StudentHomeProps {
  studentNumber: string
}

export function StudentHome({ studentNumber }: StudentHomeProps) {
  const [clinicVisits, setClinicVisits] = useState<any[]>([])
  const [certificateRequests, setCertificateRequests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const visits = await getClinicVisitsByStudentId(studentNumber)
        const certificates = await getCertificateRequestsByStudentId(studentNumber)

        setClinicVisits(visits || [])
        setCertificateRequests(certificates || [])
      } catch (err) {
        console.error("[v0] Error fetching student data:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [studentNumber])

  const approvedCerts = certificateRequests.filter((cert) => cert.status === "approved").length
  const pendingRequests = certificateRequests.filter((cert) => cert.status === "pending").length

  if (loading) {
    return <div className="text-center py-12 text-muted-foreground">Loading your records...</div>
  }

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="text-3xl font-bold text-primary mb-2">{clinicVisits.length}</div>
          <p className="text-sm text-muted-foreground">Total Visits</p>
        </div>
        <div className="card">
          <div className="text-3xl font-bold text-accent mb-2">{pendingRequests}</div>
          <p className="text-sm text-muted-foreground">Pending Requests</p>
        </div>
        <div className="card">
          <div className="text-3xl font-bold text-warning mb-2">{approvedCerts}</div>
          <p className="text-sm text-muted-foreground">Approved Certificates</p>
        </div>
      </div>

      {/* Clinic Visits */}
      <div className="card">
        <h2 className="text-2xl font-bold mb-6 text-card-foreground">Your Clinic Visits</h2>
        <div className="space-y-4">
          {clinicVisits.length > 0 ? (
            clinicVisits.map((visit) => (
              <div key={visit.id} className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-card-foreground text-lg">{visit.concern}</h3>
                    <p className="text-sm text-muted-foreground">Medical Visit</p>
                  </div>
                  <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full font-medium">Completed</span>
                </div>
                <div className="flex gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <span>📅</span>
                    <span>{new Date(visit.visit_date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🕐</span>
                    <span>{new Date(visit.visit_date).toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-muted-foreground text-center py-8">No clinic visits yet.</p>
          )}
        </div>
      </div>

      {/* Announcements Section */}
      <div className="card bg-primary/5 border border-primary/20">
        <h3 className="font-semibold text-card-foreground mb-4 flex items-center gap-2">
          <span>📢</span> Recent Announcements
        </h3>
        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-card-foreground">PCB Clinic System Launch</p>
            <p className="text-xs text-muted-foreground">November 15, 2025</p>
            <p className="text-sm text-card-foreground mt-1">
              The new Clinic Information Management System (CIMS) is now live!
            </p>
          </div>
          <div className="border-t border-primary/10 pt-3">
            <p className="text-sm font-medium text-card-foreground">Health Records Now Online</p>
            <p className="text-xs text-muted-foreground">November 10, 2025</p>
            <p className="text-sm text-card-foreground mt-1">
              Students can now access their health records and request certificates online.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
