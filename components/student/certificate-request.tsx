"use client"

import type React from "react"
import { useState } from "react"
import { createCertificateRequest } from "@/lib/supabase/db"

interface CertificateRequestProps {
  studentNumber: string
  studentName: string
}

export function CertificateRequest({ studentNumber, studentName }: CertificateRequestProps) {
  const [selectedType, setSelectedType] = useState<"medical" | "dental" | "sports" | null>(null)
  const [reason, setReason] = useState("")
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const certificateTypes = [
    { id: "medical", name: "Medical Certificate", description: "For general health purposes" },
    { id: "dental", name: "Dental Certificate", description: "For dental health records (once per year)" },
    { id: "sports", name: "Sports Certificate", description: "For athletic or sports activities" },
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await createCertificateRequest({
        student_id: studentNumber,
        certificate_type: selectedType || "medical",
        status: "pending",
        requested_at: new Date().toISOString(),
      })

      setSubmitted(true)
      setTimeout(() => {
        setSubmitted(false)
        setSelectedType(null)
        setReason("")
      }, 2000)
    } catch (err) {
      console.error("[v0] Error submitting request:", err)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="card bg-accent/10 border border-accent/20">
        <div className="flex gap-3">
          <div className="text-2xl">✓</div>
          <div>
            <h3 className="font-semibold text-card-foreground">Request Submitted Successfully!</h3>
            <p className="text-sm text-muted-foreground mt-1">
              Your certificate request has been submitted. The nurse will review it and notify you when it's ready for
              pickup.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Certificate Types Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {certificateTypes.map((cert) => (
          <button
            key={cert.id}
            onClick={() => setSelectedType(cert.id as "medical" | "dental" | "sports")}
            className={`card text-left transition-all border-2 ${
              selectedType === cert.id ? "border-primary bg-primary/5" : "border-transparent hover:border-border"
            }`}
          >
            <h3 className="font-semibold text-card-foreground mb-1">{cert.name}</h3>
            <p className="text-sm text-muted-foreground">{cert.description}</p>
          </button>
        ))}
      </div>

      {/* Request Form */}
      {selectedType && (
        <form onSubmit={handleSubmit} className="card space-y-4">
          <h3 className="font-semibold text-card-foreground text-lg">Request Details</h3>

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">Student Name</label>
            <input
              type="text"
              value={studentName}
              disabled
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted text-foreground"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">Student Number</label>
            <input
              type="text"
              value={studentNumber}
              disabled
              className="w-full px-4 py-2 border border-border rounded-lg bg-muted text-foreground"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">Purpose/Reason</label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Describe the purpose of this certificate..."
              required
              rows={4}
              className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-lg font-semibold transition-colors bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Request"}
          </button>
        </form>
      )}

      {/* Info Box */}
      <div className="card bg-blue-50 border border-blue-200">
        <h4 className="font-semibold text-foreground mb-2">How it works:</h4>
        <ol className="text-sm text-foreground space-y-1 list-decimal list-inside">
          <li>Select the certificate type you need</li>
          <li>Fill in the request details</li>
          <li>Submit for nurse approval</li>
          <li>Once approved, print from your request history</li>
        </ol>
      </div>
    </div>
  )
}
