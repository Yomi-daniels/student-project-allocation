"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import type { Student, Supervisor, ProjectTopic } from "../types"
import { Plus, Users, BookOpen, UserCheck } from "lucide-react"

interface SupervisorDashboardProps {
  students: Student[]
  supervisors: Supervisor[]
  projectTopics: ProjectTopic[]
  onAssignStudent: (studentId: string, supervisorId: string, topicId: string) => void
  onAddTopic: (topic: Omit<ProjectTopic, "id" | "isAssigned">) => void
  onAddStudent: (student: Omit<Student, "id">) => void
  onEditStudent: (studentId: string, updatedStudent: Partial<Student>) => void
}

export default function SupervisorDashboard({
  students,
  supervisors,
  projectTopics,
  onAssignStudent,
  onAddTopic,
  onAddStudent,
  onEditStudent,
}: SupervisorDashboardProps) {
  const [selectedStudent, setSelectedStudent] = useState("")
  const [selectedSupervisor, setSelectedSupervisor] = useState("")
  const [selectedTopic, setSelectedTopic] = useState("")
  const [newTopic, setNewTopic] = useState({
    title: "",
    description: "",
    supervisorId: "",
  })
  const [searchTerm, setSearchTerm] = useState("")
  const [newStudent, setNewStudent] = useState({
    name: "",
    matricNumber: "",
    email: "",
  })
  const [editingStudent, setEditingStudent] = useState<Student | null>(null)
  const [editForm, setEditForm] = useState({
    name: "",
    matricNumber: "",
    email: "",
  })

  const handleAssignment = () => {
    if (selectedStudent && selectedSupervisor && selectedTopic) {
      onAssignStudent(selectedStudent, selectedSupervisor, selectedTopic)
      setSelectedStudent("")
      setSelectedSupervisor("")
      setSelectedTopic("")
    }
  }

  const handleAddTopic = () => {
    if (newTopic.title && newTopic.description && newTopic.supervisorId) {
      onAddTopic(newTopic)
      setNewTopic({ title: "", description: "", supervisorId: "" })
    }
  }

  const handleAddStudent = () => {
    if (newStudent.name && newStudent.matricNumber && newStudent.email) {
      onAddStudent(newStudent)
      setNewStudent({ name: "", matricNumber: "", email: "" })
    }
  }

  const handleEditStudent = (student: Student) => {
    setEditingStudent(student)
    setEditForm({
      name: student.name,
      matricNumber: student.matricNumber,
      email: student.email,
    })
  }

  const handleSaveEdit = () => {
    if (editingStudent && editForm.name && editForm.matricNumber && editForm.email) {
      onEditStudent(editingStudent.id, editForm)
      setEditingStudent(null)
      setEditForm({ name: "", matricNumber: "", email: "" })
    }
  }

  const handleCancelEdit = () => {
    setEditingStudent(null)
    setEditForm({ name: "", matricNumber: "", email: "" })
  }

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) || student.matricNumber.includes(searchTerm),
  )

  const assignedStudents = students.filter((s) => s.supervisor)
  const unassignedStudents = students.filter((s) => !s.supervisor)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{students.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Assigned Students</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{assignedStudents.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Topics</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectTopics.filter((t) => !t.isAssigned).length}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Add New Student</CardTitle>
            <CardDescription>Register a new student in the system</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="student-name">Student Name</Label>
              <Input
                id="student-name"
                value={newStudent.name}
                onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
                placeholder="Enter student full name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="student-matric">Matric Number</Label>
              <Input
                id="student-matric"
                value={newStudent.matricNumber}
                onChange={(e) => setNewStudent({ ...newStudent, matricNumber: e.target.value })}
                placeholder="e.g., 23101211001"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="student-email">Email Address</Label>
              <Input
                id="student-email"
                type="email"
                value={newStudent.email}
                onChange={(e) => setNewStudent({ ...newStudent, email: e.target.value })}
                placeholder="student@university.edu.ng"
              />
            </div>

            <Button onClick={handleAddStudent} className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Add Student
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Assign Student to Project</CardTitle>
            <CardDescription>Select a student, supervisor, and project topic</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="student-select">Student</Label>
              <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a student" />
                </SelectTrigger>
                <SelectContent>
                  {unassignedStudents.map((student) => (
                    <SelectItem key={student.id} value={student.id}>
                      {student.name} ({student.matricNumber})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="supervisor-select">Supervisor</Label>
              <Select value={selectedSupervisor} onValueChange={setSelectedSupervisor}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a supervisor" />
                </SelectTrigger>
                <SelectContent>
                  {supervisors.map((supervisor) => (
                    <SelectItem key={supervisor.id} value={supervisor.id}>
                      {supervisor.name} - {supervisor.department}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="topic-select">Project Topic</Label>
              <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a project topic" />
                </SelectTrigger>
                <SelectContent>
                  {projectTopics
                    .filter((topic) => !topic.isAssigned && topic.supervisorId === selectedSupervisor)
                    .map((topic) => (
                      <SelectItem key={topic.id} value={topic.id}>
                        {topic.title}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleAssignment} className="w-full">
              Assign Student
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Project Topic</CardTitle>
          <CardDescription>Create a new project topic for students</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="topic-title">Topic Title</Label>
              <Input
                id="topic-title"
                value={newTopic.title}
                onChange={(e) => setNewTopic({ ...newTopic, title: e.target.value })}
                placeholder="Enter project title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="topic-supervisor">Supervisor</Label>
              <Select
                value={newTopic.supervisorId}
                onValueChange={(value) => setNewTopic({ ...newTopic, supervisorId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select supervisor" />
                </SelectTrigger>
                <SelectContent>
                  {supervisors.map((supervisor) => (
                    <SelectItem key={supervisor.id} value={supervisor.id}>
                      {supervisor.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="topic-description">Description</Label>
            <Textarea
              id="topic-description"
              value={newTopic.description}
              onChange={(e) => setNewTopic({ ...newTopic, description: e.target.value })}
              placeholder="Enter project description"
              rows={3}
            />
          </div>

          <Button onClick={handleAddTopic} className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Topic
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Student Management</CardTitle>
          <CardDescription>View, edit, and manage all students</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 mb-4">
            <Label htmlFor="search">Search Students</Label>
            <Input
              id="search"
              placeholder="Search by name or matric number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-3 border rounded-lg gap-3"
              >
                {editingStudent?.id === student.id ? (
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                    <Input
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      placeholder="Student name"
                    />
                    <Input
                      value={editForm.matricNumber}
                      onChange={(e) => setEditForm({ ...editForm, matricNumber: e.target.value })}
                      placeholder="Matric number"
                    />
                    <Input
                      value={editForm.email}
                      onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                      placeholder="Email address"
                    />
                  </div>
                ) : (
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.matricNumber}</p>
                    <p className="text-xs text-muted-foreground truncate">{student.email}</p>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 shrink-0">
                  {editingStudent?.id === student.id ? (
                    <div className="flex gap-2">
                      <Button size="sm" onClick={handleSaveEdit}>
                        Save
                      </Button>
                      <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleEditStudent(student)}
                        className="w-full sm:w-auto"
                      >
                        Edit
                      </Button>
                      <div className="text-right w-full sm:w-auto">
                        {student.supervisor ? (
                          <div>
                            <Badge variant="secondary" className="mb-1 text-xs">
                              {supervisors.find((s) => s.id === student.supervisor)?.name}
                            </Badge>
                            <p className="text-xs text-muted-foreground truncate max-w-32">
                              {projectTopics.find((t) => t.id === student.projectTopic)?.title}
                            </p>
                          </div>
                        ) : (
                          <Badge variant="outline">Unassigned</Badge>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
