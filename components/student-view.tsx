"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import type { Student, Supervisor, ProjectTopic } from "../types"
import { Search, User, BookOpen, Mail, GraduationCap } from "lucide-react"

interface StudentViewProps {
  students: Student[]
  supervisors: Supervisor[]
  projectTopics: ProjectTopic[]
}

export default function StudentView({ students, supervisors, projectTopics }: StudentViewProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) || student.matricNumber.includes(searchTerm),
  )

  const getSupervisorInfo = (supervisorId: string) => {
    return supervisors.find((s) => s.id === supervisorId)
  }

  const getProjectInfo = (topicId: string) => {
    return projectTopics.find((t) => t.id === topicId)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5" />
            Student Project Allocation System
          </CardTitle>
          <CardDescription>Search for your name to find your assigned supervisor and project topic</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="student-search">Search by Name or Matric Number</Label>
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="student-search"
                placeholder="Enter your name or matric number (e.g., 23101211001)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {searchTerm && filteredStudents.length === 0 && (
          <Card>
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">No students found matching "{searchTerm}"</p>
            </CardContent>
          </Card>
        )}

        {filteredStudents.map((student) => {
          const supervisor = student.supervisor ? getSupervisorInfo(student.supervisor) : null
          const project = student.projectTopic ? getProjectInfo(student.projectTopic) : null

          return (
            <Card key={student.id} className="transition-all hover:shadow-md">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      {student.name}
                    </CardTitle>
                    <CardDescription className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2">
                      <span>Matric: {student.matricNumber}</span>
                      <span className="flex items-center gap-1 break-all">
                        <Mail className="h-3 w-3 shrink-0" />
                        {student.email}
                      </span>
                    </CardDescription>
                  </div>
                  {student.supervisor ? (
                    <Badge variant="default">Assigned</Badge>
                  ) : (
                    <Badge variant="outline">Pending Assignment</Badge>
                  )}
                </div>
              </CardHeader>

              {student.supervisor && supervisor && project && (
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                        Assigned Supervisor
                      </h4>
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="font-medium">{supervisor.name}</p>
                        <p className="text-sm text-muted-foreground">{supervisor.department}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1 break-all">
                          <Mail className="h-3 w-3 shrink-0" />
                          {supervisor.email}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide flex items-center gap-1">
                        <BookOpen className="h-3 w-3" />
                        Project Topic
                      </h4>
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="font-medium break-words">{project.title}</p>
                        <p className="text-sm text-muted-foreground mt-1 break-words">{project.description}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}

              {!student.supervisor && (
                <CardContent>
                  <div className="text-center py-4">
                    <p className="text-muted-foreground">
                      Assignment pending. Please check back later or contact your department.
                    </p>
                  </div>
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>

      {!searchTerm && (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-muted-foreground">
                Enter your name or matric number above to find your assignment details.
              </p>
              <p className="text-sm text-muted-foreground">Matric numbers range from 23101211001 to 23010211377</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
