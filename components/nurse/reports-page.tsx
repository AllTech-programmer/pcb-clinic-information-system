"use client"

export function ReportsPage() {
  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mt-16 lg:mt-0">
        <h1 className="text-3xl font-bold text-foreground mb-8">Reports</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="text-lg font-semibold text-foreground mb-2">Monthly Clinic Report</h3>
            <p className="text-sm text-neutral-600 mb-4">
              View monthly statistics on clinic visits and medical concerns
            </p>
            <button className="text-primary hover:underline text-sm font-medium">Generate Report →</button>
          </div>

          <div className="card hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="text-lg font-semibold text-foreground mb-2">Medicine Usage Report</h3>
            <p className="text-sm text-neutral-600 mb-4">Track medicine consumption and inventory usage</p>
            <button className="text-primary hover:underline text-sm font-medium">Generate Report →</button>
          </div>

          <div className="card hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="text-lg font-semibold text-foreground mb-2">Student Health Summary</h3>
            <p className="text-sm text-neutral-600 mb-4">Statistical overview of student health trends</p>
            <button className="text-primary hover:underline text-sm font-medium">Generate Report →</button>
          </div>

          <div className="card hover:shadow-md transition-shadow cursor-pointer">
            <h3 className="text-lg font-semibold text-foreground mb-2">Document Requests Report</h3>
            <p className="text-sm text-neutral-600 mb-4">Monitor pending and completed document requests</p>
            <button className="text-primary hover:underline text-sm font-medium">Generate Report →</button>
          </div>
        </div>
      </div>
    </div>
  )
}
