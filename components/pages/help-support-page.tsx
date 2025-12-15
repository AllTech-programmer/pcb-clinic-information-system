"use client"

export function HelpSupportPage() {
  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mt-16 lg:mt-0">
        <h1 className="text-3xl font-bold text-foreground mb-8">Help & Support</h1>

        <div className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-bold text-foreground mb-3">Contact the Clinic</h2>
            <div className="space-y-2 text-foreground">
              <p>
                <strong>Email:</strong> clinic@pcb.edu.ph
              </p>
              <p>
                <strong>Phone:</strong> 0968-307-5040
              </p>
              <p>
                <strong>Address:</strong> Polytechnic College of Botolan, Botolan, Zambales
              </p>
            </div>
          </div>

          <div className="card">
            <h2 className="text-xl font-bold text-foreground mb-3">Frequently Asked Questions</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-1">How do I book an appointment?</h3>
                <p className="text-neutral-600">
                  Use the appointments section to view available times and book your visit.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Where can I view my health records?</h3>
                <p className="text-neutral-600">
                  Your health records are available in the Student Portal under My Records.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
