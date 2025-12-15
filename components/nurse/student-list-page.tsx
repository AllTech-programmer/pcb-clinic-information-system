"use client"

import { useState } from "react"
import { StudentRecord } from "./student-record"

interface StudentListPageProps {
  onSelectStudent: (studentId: string) => void
}

// Mock data
const mockStudents = [
  {
    id: "1",
    firstName: "Maria",
    lastName: "Abella",
    course: "BSIT",
    healthConcerns: [
      { date: "2025-11-15", time: "14:30", concern: "Regular checkup", type: "Medical" },
      { date: "2025-10-20", time: "10:00", concern: "Dental cleaning", type: "Dental" },
    ],
  },
  {
    id: "2",
    firstName: "Juan",
    lastName: "Acosta",
    course: "EDUC",
    healthConcerns: [{ date: "2025-11-10", time: "13:00", concern: "Wound dressing", type: "Medical" }],
  },
  {
    id: "3",
    firstName: "Anna",
    lastName: "Aquino",
    course: "BSCS",
    healthConcerns: [{ date: "2025-11-18", time: "15:45", concern: "Cavity filling", type: "Dental" }],
  },
  {
    id: "4",
    firstName: "Carlos",
    lastName: "Castillo",
    course: "ICS",
    healthConcerns: [{ date: "2025-11-12", time: "11:30", concern: "Blood pressure check", type: "Medical" }],
  },
  {
    id: "5",
    firstName: "Diana",
    lastName: "De Santos",
    course: "BSIS",
    healthConcerns: [],
  },
]

export function StudentListPage({ onSelectStudent }: StudentListPageProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterCourse, setFilterCourse] = useState("")
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null)

  // Sort students alphabetically
  const sortedStudents = [...mockStudents].sort((a, b) => a.lastName.localeCompare(b.lastName))

  // Filter students
  const filteredStudents = sortedStudents.filter((student) => {
    const fullName = `${student.firstName} ${student.lastName}`.toLowerCase()
    const matchesSearch = fullName.includes(searchTerm.toLowerCase())
    const matchesCourse = !filterCourse || student.course === filterCourse
    return matchesSearch && matchesCourse
  })

  // Group by course
  const studentsByCoure = filteredStudents.reduce(
    (acc, student) => {
      if (!acc[student.course]) {
        acc[student.course] = []
      }
      acc[student.course].push(student)
      return acc
    },
    {} as Record<string, typeof mockStudents>,
  )

  if (selectedStudent) {
    const student = mockStudents.find((s) => s.id === selectedStudent)
    if (student) {
      return <StudentRecord student={student} onBack={() => setSelectedStudent(null)} />
    }
  }

  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="mt-16 lg:mt-0">
        <h1 className="text-3xl font-bold text-foreground mb-8">Student Records</h1>

        {/* Filters */}
        <div className="card mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Search Student</label>
              <input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Filter by Course</label>
              <select
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
                className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">All Courses</option>
                <option value="EDUC">EDUC</option>
                <option value="ICS">ICS</option>
                <option value="BECAED">BECAED</option>
                <option value="BECED">BECED</option>
                <option value="BSIT">BSIT</option>
                <option value="BSIS">BSIS</option>
                <option value="BSCS">BSCS</option>
              </select>
            </div>
          </div>
        </div>

        {/* Students List by Course */}
        <div className="space-y-6">
          {Object.entries(studentsByCoure).map(([course, students]) => (
            <div key={course}>
              <h2 className="text-lg font-semibold text-primary mb-3">{course}</h2>
              <div className="space-y-2">
                {students.map((student) => (
                  <button
                    key={student.id}
                    onClick={() => setSelectedStudent(student.id)}
                    className="w-full card !p-4 text-left hover:shadow-md transition-shadow border border-neutral-200"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {student.lastName}, {student.firstName}
                        </h3>
                        <p className="text-sm text-neutral-600">
                          {student.healthConcerns.length} visit{student.healthConcerns.length !== 1 ? "s" : ""}
                        </p>
                      </div>
                      <svg className="w-5 h-5 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
