"use client"

import type React from "react"

import { useState } from "react"

interface DocumentRequestPageProps {
  role: "student" | "nurse"
}

export function DocumentRequestPage({ role }: DocumentRequestPageProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    course: "",
    documentType: "medical",
    hasHealth: false,
    other: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert("Document request submitted successfully!")
  }

  if (role === "nurse") {
    return (
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        <div className="mt-16 lg:mt-0">
          <h1 className="text-3xl font-bold text-foreground mb-8">Student Document Requests</h1>

          <div className="card">
            <p className="text-neutral-600 text-center py-12">View and manage student document requests.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mt-16 lg:mt-0">
        <h1 className="text-3xl font-bold text-foreground mb-8">Request Documents</h1>

        <form onSubmit={handleSubmit} className="card">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">Course</label>
            <select
              name="course"
              value={formData.course}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select Course</option>
              <option value="EDUC">EDUC</option>
              <option value="ICS">ICS</option>
              <option value="BECAED">BECAED</option>
              <option value="BECED">BECED</option>
              <option value="BSIT">BSIT</option>
              <option value="BSIS">BSIS</option>
              <option value="BSCS">BSCS</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-foreground mb-2">Document Type</label>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="documentType"
                  value="medical"
                  checked={formData.documentType === "medical"}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                <span className="text-foreground">Medical Certificate</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="documentType"
                  value="dental"
                  checked={formData.documentType === "dental"}
                  onChange={handleChange}
                  className="w-4 h-4"
                />
                <span className="text-foreground">Dental Certificate</span>
              </label>
            </div>
          </div>

          <div className="mb-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                name="hasHealth"
                checked={formData.hasHealth}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <span className="text-foreground">I have health concerns mentioned</span>
            </label>
          </div>

          {formData.hasHealth && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-foreground mb-2">Specify Other Concerns</label>
              <input
                type="text"
                name="other"
                value={formData.other}
                onChange={handleChange}
                placeholder="Please describe..."
                className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-colors bg-primary text-primary-foreground hover:bg-blue-900"
          >
            Submit Request
          </button>
        </form>
      </div>
    </div>
  )
}
