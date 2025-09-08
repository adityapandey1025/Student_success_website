// Mock data structure for the student success platform

export interface User {
  id: string
  name: string
  email: string
  role: "student" | "teacher" | "parent"
  avatar?: string
}

export interface Student {
  id: string
  name: string
  email: string
  rollNumber: string
  cgpa: number
  attendance: number
  feesStatus: "paid" | "partial" | "overdue"
  assignments: Assignment[]
  placementReadiness: number
  backlogs: number
  skills: string[]
  parentId?: string
}

export interface Assignment {
  id: string
  title: string
  subject: string
  score: number
  maxScore: number
  dueDate: string
  status: "completed" | "pending" | "overdue"
}

export interface Company {
  id: string
  name: string
  minCGPA: number
  maxBacklogs: number
  requiredSkills: string[]
  package: string
  difficulty: string
  description: string
}

export interface Notification {
  id: string
  title: string
  message: string
  type: "info" | "warning" | "error" | "success"
  timestamp: string
  read: boolean
}

// Mock users
export const mockUsers: User[] = [
  { id: "1", name: "John Doe", email: "john@student.edu", role: "student" },
  { id: "2", name: "Jane Smith", email: "jane@student.edu", role: "student" },
  { id: "3", name: "Bob Wilson", email: "bob@student.edu", role: "student" },
  { id: "4", name: "Alice Brown", email: "alice@student.edu", role: "student" },
  { id: "5", name: "Charlie Davis", email: "charlie@student.edu", role: "student" },
  { id: "6", name: "Dr. Sarah Johnson", email: "sarah@teacher.edu", role: "teacher" },
  { id: "7", name: "Prof. Mike Chen", email: "mike@teacher.edu", role: "teacher" },
  { id: "8", name: "Mary Doe", email: "mary@parent.com", role: "parent" },
  { id: "9", name: "Robert Smith", email: "robert@parent.com", role: "parent" },
]

// Mock students data
export const mockStudents: Student[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john@student.edu",
    rollNumber: "CS2021001",
    cgpa: 8.5,
    attendance: 92,
    feesStatus: "paid",
    backlogs: 0,
    skills: ["React", "Node.js", "Python", "SQL"],
    placementReadiness: 85,
    parentId: "8",
    assignments: [
      {
        id: "1",
        title: "Data Structures Assignment",
        subject: "CS",
        score: 85,
        maxScore: 100,
        dueDate: "2024-01-15",
        status: "completed",
      },
      {
        id: "2",
        title: "Web Development Project",
        subject: "IT",
        score: 92,
        maxScore: 100,
        dueDate: "2024-01-20",
        status: "completed",
      },
    ],
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@student.edu",
    rollNumber: "CS2021002",
    cgpa: 7.2,
    attendance: 78,
    feesStatus: "partial",
    backlogs: 1,
    skills: ["Java", "Spring", "MySQL"],
    placementReadiness: 65,
    parentId: "9",
    assignments: [
      {
        id: "3",
        title: "Algorithm Analysis",
        subject: "CS",
        score: 72,
        maxScore: 100,
        dueDate: "2024-01-15",
        status: "completed",
      },
      {
        id: "4",
        title: "Database Project",
        subject: "IT",
        score: 0,
        maxScore: 100,
        dueDate: "2024-01-25",
        status: "pending",
      },
    ],
  },
  {
    id: "3",
    name: "Bob Wilson",
    email: "bob@student.edu",
    rollNumber: "CS2021003",
    cgpa: 6.8,
    attendance: 65,
    feesStatus: "overdue",
    backlogs: 2,
    skills: ["Python", "Django"],
    placementReadiness: 45,
    assignments: [
      {
        id: "5",
        title: "Machine Learning Project",
        subject: "CS",
        score: 68,
        maxScore: 100,
        dueDate: "2024-01-10",
        status: "completed",
      },
      {
        id: "6",
        title: "Software Engineering",
        subject: "IT",
        score: 0,
        maxScore: 100,
        dueDate: "2024-01-18",
        status: "overdue",
      },
    ],
  },
  {
    id: "4",
    name: "Alice Brown",
    email: "alice@student.edu",
    rollNumber: "CS2021004",
    cgpa: 9.1,
    attendance: 96,
    feesStatus: "paid",
    backlogs: 0,
    skills: ["React", "Angular", "Node.js", "MongoDB", "AWS"],
    placementReadiness: 95,
    assignments: [
      {
        id: "7",
        title: "Advanced Algorithms",
        subject: "CS",
        score: 95,
        maxScore: 100,
        dueDate: "2024-01-15",
        status: "completed",
      },
      {
        id: "8",
        title: "Cloud Computing Project",
        subject: "IT",
        score: 98,
        maxScore: 100,
        dueDate: "2024-01-20",
        status: "completed",
      },
    ],
  },
  {
    id: "5",
    name: "Charlie Davis",
    email: "charlie@student.edu",
    rollNumber: "CS2021005",
    cgpa: 7.8,
    attendance: 88,
    feesStatus: "paid",
    backlogs: 0,
    skills: ["JavaScript", "Vue.js", "PHP", "Laravel"],
    placementReadiness: 75,
    assignments: [
      {
        id: "9",
        title: "Web Security Assignment",
        subject: "CS",
        score: 82,
        maxScore: 100,
        dueDate: "2024-01-15",
        status: "completed",
      },
      {
        id: "10",
        title: "Mobile App Development",
        subject: "IT",
        score: 88,
        maxScore: 100,
        dueDate: "2024-01-22",
        status: "completed",
      },
    ],
  },
]

// Mock companies with realistic difficulty levels
export const mockCompanies: Company[] = [
  {
    id: "1",
    name: "Google",
    minCGPA: 8.5,
    maxBacklogs: 0,
    requiredSkills: ["React", "Node.js", "Python", "System Design", "Algorithms"],
    package: "₹25-35 LPA",
    difficulty: "Very Hard",
    description: "Extremely competitive with rigorous technical interviews"
  },
  {
    id: "2",
    name: "Microsoft",
    minCGPA: 8.0,
    maxBacklogs: 0,
    requiredSkills: ["JavaScript", "C#", "Azure", "System Design"],
    package: "₹22-30 LPA",
    difficulty: "Hard",
    description: "High standards with focus on problem-solving skills"
  },
  {
    id: "3",
    name: "Amazon",
    minCGPA: 7.5,
    maxBacklogs: 0,
    requiredSkills: ["Java", "AWS", "Python", "Data Structures"],
    package: "₹20-28 LPA",
    difficulty: "Hard",
    description: "Challenging interviews with emphasis on leadership principles"
  },
  {
    id: "4",
    name: "TCS",
    minCGPA: 6.0,
    maxBacklogs: 2,
    requiredSkills: ["Java", "SQL", "Basic Programming"],
    package: "₹3.5-4.5 LPA",
    difficulty: "Easy",
    description: "Entry-level friendly with basic technical requirements"
  },
  {
    id: "5",
    name: "Infosys",
    minCGPA: 6.5,
    maxBacklogs: 1,
    requiredSkills: ["Java", "Spring", "MySQL", "Basic Web Development"],
    package: "₹4-5.5 LPA",
    difficulty: "Easy",
    description: "Good starting point for freshers with moderate requirements"
  },
  {
    id: "6",
    name: "Wipro",
    minCGPA: 6.0,
    maxBacklogs: 2,
    requiredSkills: ["Java", "Python", "SQL"],
    package: "₹3.5-4.5 LPA",
    difficulty: "Easy",
    description: "Accessible for students with average academic performance"
  },
  {
    id: "7",
    name: "Accenture",
    minCGPA: 7.0,
    maxBacklogs: 1,
    requiredSkills: ["Java", "Python", "Cloud Computing", "Agile"],
    package: "₹5-7 LPA",
    difficulty: "Medium",
    description: "Balanced requirements with good growth opportunities"
  },
  {
    id: "8",
    name: "Cognizant",
    minCGPA: 6.5,
    maxBacklogs: 1,
    requiredSkills: ["Java", "Python", "Database", "Testing"],
    package: "₹4-6 LPA",
    difficulty: "Medium",
    description: "Moderate difficulty with focus on practical skills"
  }
]

// Mock notifications
export const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Assignment Due",
    message: "Database Project is due in 2 days",
    type: "warning",
    timestamp: "2024-01-23T10:00:00Z",
    read: false,
  },
  {
    id: "2",
    title: "Low Attendance Alert",
    message: "Your attendance is below 75%. Attend more classes to avoid academic issues.",
    type: "error",
    timestamp: "2024-01-22T14:30:00Z",
    read: false,
  },
  {
    id: "3",
    title: "Placement Drive",
    message: "Google is conducting campus placement on Feb 15th. Register now!",
    type: "info",
    timestamp: "2024-01-21T09:00:00Z",
    read: true,
  },
  {
    id: "4",
    title: "Fee Payment Reminder",
    message: "Your semester fees are overdue. Please pay immediately to avoid penalties.",
    type: "error",
    timestamp: "2024-01-20T11:00:00Z",
    read: false,
  },
]

// Helper functions
export const getStatusColor = (
  type: "attendance" | "fees" | "assignment" | "cgpa",
  value: number | string
) => {
  if (type === "attendance") {
    const attendance = value as number
    if (attendance >= 85) return "green"
    if (attendance >= 70) return "yellow"
    return "red"
  }

  if (type === "fees") {
    const status = value as string
    if (status === "paid") return "green"
    if (status === "partial") return "yellow"
    return "red"
  }

  if (type === "assignment") {
    const score = value as number
    if (score >= 80) return "green"
    if (score >= 60) return "yellow"
    return "red"
  }

  if (type === "cgpa") {
    const cgpa = value as number
    if (cgpa >= 8.0) return "green"
    if (cgpa >= 7.0) return "yellow"
    return "red"
  }

  return "red"
}

export const getPlacementFit = (student: Student, company: Company) => {
  const meetsCGPA = student.cgpa >= company.minCGPA
  const meetsBacklogs = student.backlogs <= company.maxBacklogs
  const hasSkills = company.requiredSkills.some((skill) => student.skills.includes(skill))

  if (meetsCGPA && meetsBacklogs && hasSkills) return "meets"
  if ((meetsCGPA && meetsBacklogs) || (meetsCGPA && hasSkills)) return "close"
  return "not-yet"
}
