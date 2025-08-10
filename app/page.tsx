"use client"

import { useState, useEffect } from "react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThemeProvider } from "@/components/theme-provider"
import { ThemeToggle } from "../components/theme-toggle"
import SupervisorDashboard from "../components/supervisor-dashboard"
import StudentView from "../components/student-view"
import type { Student, Supervisor, ProjectTopic } from "../types"
import { generateStudents, mockSupervisors, mockProjectTopics } from "../data/mockData"
import { UserCog, Users, GraduationCap } from "lucide-react"

export default function ProjectAllocationSystem() {
  const [students, setStudents] = useState<Student[]>([])
  const [supervisors] = useState<Supervisor[]>(mockSupervisors)
  const [projectTopics, setProjectTopics] = useState<ProjectTopic[]>(mockProjectTopics)

  useEffect(() => {
    setStudents(generateStudents())
  }, [])

  const handleAssignStudent = (studentId: string, supervisorId: string, topicId: string) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === studentId ? { ...student, supervisor: supervisorId, projectTopic: topicId } : student,
      ),
    )

    setProjectTopics((prev) => prev.map((topic) => (topic.id === topicId ? { ...topic, isAssigned: true } : topic)))
  }

  const handleAddTopic = (newTopic: Omit<ProjectTopic, "id" | "isAssigned">) => {
    const topic: ProjectTopic = {
      ...newTopic,
      id: `topic-${Date.now()}`,
      isAssigned: false,
    }
    setProjectTopics((prev) => [...prev, topic])
  }

  const handleAddStudent = (newStudent: Omit<Student, "id">) => {
    const student: Student = {
      ...newStudent,
      id: `student-${Date.now()}`,
    }
    setStudents((prev) => [...prev, student])
  }

  const handleEditStudent = (studentId: string, updatedStudent: Partial<Student>) => {
    setStudents((prev) =>
      prev.map((student) => (student.id === studentId ? { ...student, ...updatedStudent } : student)),
    )
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange={false}>
      <div className="min-h-screen bg-background transition-colors">
        <div className="container mx-auto py-4 sm:py-6 lg:py-8 px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <Card className="mb-6 lg:mb-8">
            <CardHeader className="text-center relative">
              <div className="absolute right-4 top-4">
                <ThemeToggle />
              </div>
              <div className="flex items-center justify-center gap-3 mb-2">
                <GraduationCap className="h-8 w-8 text-primary" />
                <CardTitle className="text-2xl sm:text-3xl lg:text-4xl font-bold">
                  Student Project Allocation System
                </CardTitle>
              </div>
              <CardDescription className="text-base sm:text-lg">
                Manage and view student project assignments
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Main Content */}
          <Tabs defaultValue="student" className="space-y-6">
            <div className="flex justify-center">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="student" className="flex items-center gap-2 text-xs sm:text-sm">
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline">Student View</span>
                  <span className="sm:hidden">Students</span>
                </TabsTrigger>
                <TabsTrigger value="supervisor" className="flex items-center gap-2 text-xs sm:text-sm">
                  <UserCog className="h-4 w-4" />
                  <span className="hidden sm:inline">Supervisor Dashboard</span>
                  <span className="sm:hidden">Admin</span>
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="student" className="space-y-6">
              <StudentView students={students} supervisors={supervisors} projectTopics={projectTopics} />
            </TabsContent>

            <TabsContent value="supervisor" className="space-y-6">
              <SupervisorDashboard
                students={students}
                supervisors={supervisors}
                projectTopics={projectTopics}
                onAssignStudent={handleAssignStudent}
                onAddTopic={handleAddTopic}
                onAddStudent={handleAddStudent}
                onEditStudent={handleEditStudent}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ThemeProvider>
  )
}
