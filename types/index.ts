export interface Student {
  id: string
  name: string
  matricNumber: string
  supervisor?: string
  projectTopic?: string
  email: string
}

export interface Supervisor {
  id: string
  name: string
  department: string
  email: string
  maxStudents: number
}

export interface ProjectTopic {
  id: string
  title: string
  description: string
  supervisorId: string
  isAssigned: boolean
}
