"use client"

import { useState } from "react"

export function NurseReports() {
  const [reportType, setReportType] = useState<"daily" | "monthly">("daily")

  const dailyData = {
    BSIS: { medical: 5, dental: 2, sports: 1 },
    BSIT: { medical: 3, dental: 1, sports: 2 },
    BSCS: { medical: 2, dental: 0, sports: 1 },
    ICS: { medical: 2, dental: 1, sports: 0 },
    EDUC: { medical: 1, dental: 0, sports: 0 },
  }

  const monthlyData = {
    BSIS: { medical: 45, dental: 10, sports: 15 },
    BSIT: { medical: 32, dental: 8, sports: 12 },
    BSCS: { medical: 28, dental: 6, sports: 10 },
    ICS: { medical: 20, dental: 5, sports: 8 },
    EDUC: { medical: 15, dental: 3, sports: 5 },
  }

  const data = reportType === "daily" ? dailyData : monthlyData

  return (
    <div className="space-y-6">
      {/* Report Type Selection */}
      <div className="flex gap-2">
        <button
          onClick={() => setReportType("daily")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            reportType === "daily" ? "bg-primary text-primary-foreground" : "border border-border hover:bg-muted"
          }`}
        >
          Daily Report
        </button>
        <button
          onClick={() => setReportType("monthly")}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            reportType === "monthly" ? "bg-primary text-primary-foreground" : "border border-border hover:bg-muted"
          }`}
        >
          Monthly Report
        </button>
      </div>

      {/* Summary Card */}
      <div className="card bg-primary/5 border border-primary/20">
        <h3 className="text-lg font-bold text-card-foreground mb-2">
          {reportType === "daily" ? "Today's Summary" : "Monthly Summary"}
        </h3>
        <div className="grid grid-cols-3 gap-4">
          {Object.entries(data).map(([program, stats]) => {
            const total = Object.values(stats).reduce((a, b) => a + b, 0)
            return (
              <div key={program} className="text-center">
                <p className="text-sm text-muted-foreground mb-1">{program}</p>
                <p className="text-2xl font-bold text-primary">{total}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Detailed Report Table */}
      <div className="card overflow-x-auto">
        <h3 className="text-lg font-bold text-card-foreground mb-4">
          Certificates by Program - {reportType === "daily" ? "Today" : "This Month"}
        </h3>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-card-foreground">Program</th>
              <th className="text-center py-3 px-4 font-semibold text-card-foreground">Medical</th>
              <th className="text-center py-3 px-4 font-semibold text-card-foreground">Dental</th>
              <th className="text-center py-3 px-4 font-semibold text-card-foreground">Sports</th>
              <th className="text-center py-3 px-4 font-semibold text-card-foreground">Total</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(data).map(([program, stats]) => {
              const total = Object.values(stats).reduce((a, b) => a + b, 0)
              return (
                <tr key={program} className="border-b border-border/50 hover:bg-muted/50">
                  <td className="py-3 px-4 text-foreground font-semibold">{program}</td>
                  <td className="py-3 px-4 text-center text-foreground">{stats.medical}</td>
                  <td className="py-3 px-4 text-center text-foreground">{stats.dental}</td>
                  <td className="py-3 px-4 text-center text-foreground">{stats.sports}</td>
                  <td className="py-3 px-4 text-center font-bold text-primary">{total}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Export Button */}
      <button className="w-full py-2 rounded-lg font-semibold transition-colors border border-primary text-primary hover:bg-primary/5">
        Download Report as PDF
      </button>
    </div>
  )
}
