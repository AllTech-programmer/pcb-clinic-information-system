"use client"

export function NurseHome({ userName }: { userName: string }) {
  const metrics = [
    { label: "Total Students", value: "247", icon: "👥" },
    { label: "Visits This Week", value: "12", icon: "📋" },
    { label: "Pending Requests", value: "5", icon: "⏳" },
    { label: "Low Inventory Items", value: "3", icon: "⚠️" },
  ]

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {metrics.map((metric, idx) => (
          <div key={idx} className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                <p className="text-3xl font-bold text-primary">{metric.value}</p>
              </div>
              <span className="text-2xl">{metric.icon}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats by Program */}
      <div className="card">
        <h3 className="text-xl font-bold text-card-foreground mb-4">Medical Certificates by Program (Today)</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="font-medium text-card-foreground">BSIS</span>
            <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full">5 certificates</span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="font-medium text-card-foreground">BSIT</span>
            <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full">3 certificates</span>
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <span className="font-medium text-card-foreground">BSCS</span>
            <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full">2 certificates</span>
          </div>
          <div className="flex justify-between items-center pb-2">
            <span className="font-medium text-card-foreground">ICS</span>
            <span className="text-sm bg-accent/10 text-accent px-3 py-1 rounded-full">2 certificates</span>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="card">
        <h3 className="text-xl font-bold text-card-foreground mb-4">Recent Activities</h3>
        <div className="space-y-3 text-sm">
          <div className="pb-3 border-b border-border">
            <p className="font-medium text-card-foreground">New certificate request from Maria Abella (BSIT)</p>
            <p className="text-muted-foreground">Medical Certificate - 5 minutes ago</p>
          </div>
          <div className="pb-3 border-b border-border">
            <p className="font-medium text-card-foreground">Medicine inventory updated</p>
            <p className="text-muted-foreground">Paracetamol restocked - 1 hour ago</p>
          </div>
          <div>
            <p className="font-medium text-card-foreground">Low stock alert: Ibuprofen 200mg</p>
            <p className="text-muted-foreground">Only 10 tablets remaining - 2 hours ago</p>
          </div>
        </div>
      </div>
    </div>
  )
}
