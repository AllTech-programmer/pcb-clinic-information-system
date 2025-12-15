"use client"

interface StudentData {
  id: string
  firstName: string
  lastName: string
  course: string
  healthConcerns: Array<{
    date: string
    time: string
    concern: string
    type: string
  }>
}

interface StudentRecordProps {
  student: StudentData
  onBack: () => void
}

export function StudentRecord({ student, onBack }: StudentRecordProps) {
  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mt-16 lg:mt-0">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="text-primary hover:text-blue-900 text-sm font-medium mb-6 flex items-center gap-1"
        >
          ← Back to Students
        </button>

        {/* Student Header */}
        <div className="card mb-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-1">
                {student.lastName}, {student.firstName}
              </h1>
              <p className="text-neutral-600">Course: {student.course}</p>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium text-neutral-600">Student ID</div>
              <div className="text-xl font-bold text-primary">PCB-{String(student.id).padStart(5, "0")}</div>
            </div>
          </div>
        </div>

        {/* Clinic Records */}
        <div className="card">
          <h2 className="text-2xl font-bold text-foreground mb-6">Clinic Records</h2>

          {student.healthConcerns.length === 0 ? (
            <p className="text-neutral-600 text-center py-8">No clinic records found for this student.</p>
          ) : (
            <div className="space-y-4">
              {student.healthConcerns.map((record, index) => (
                <div key={index} className="border border-neutral-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">{record.concern}</h3>
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            record.type === "Medical"
                              ? "bg-blue-100 text-primary"
                              : "bg-accent-light bg-opacity-20 text-accent"
                          }`}
                        >
                          {record.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 text-sm text-neutral-600">
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span>{record.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span>{record.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
