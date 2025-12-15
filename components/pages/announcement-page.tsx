"use client"

export function AnnouncementPage() {
  const announcements = [
    {
      id: 1,
      title: "PCB Clinic System Launch",
      date: "2025-11-15",
      content: "The new Clinic Information Management System (CIMS) is now live!",
    },
    {
      id: 2,
      title: "Health Records Now Online",
      date: "2025-11-10",
      content: "Students can now access their health records and book appointments online.",
    },
  ]

  return (
    <div className="p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mt-16 lg:mt-0">
        <h1 className="text-3xl font-bold text-foreground mb-8">Announcements</h1>

        <div className="space-y-4">
          {announcements.map((announcement) => (
            <div key={announcement.id} className="card">
              <h2 className="text-xl font-bold text-foreground mb-2">{announcement.title}</h2>
              <p className="text-sm text-neutral-600 mb-3">{announcement.date}</p>
              <p className="text-foreground">{announcement.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
