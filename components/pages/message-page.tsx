"use client"

interface MessagePageProps {
  role: "student" | "nurse"
}

export function MessagePage({ role }: MessagePageProps) {
  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mt-16 lg:mt-0">
        <h1 className="text-3xl font-bold text-foreground mb-8">Messages</h1>

        <div className="card">
          <p className="text-neutral-600 text-center py-12">
            {role === "student"
              ? "Communicate with the clinic staff about your health concerns."
              : "Send important health updates and messages to students."}
          </p>
        </div>
      </div>
    </div>
  )
}
