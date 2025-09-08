"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Student } from "@/lib/mock-data"
import { Lightbulb } from "lucide-react"

interface TipsSectionProps {
  student: Student
}

export function TipsSection({ student }: TipsSectionProps) {
  const generateTips = (student: Student): string[] => {
    const tips: string[] = []

    // Attendance tips
    if (student.attendance < 85) {
      const classesNeeded = Math.ceil((85 * 100 - student.attendance * 100) / 15)
      tips.push(`Attend ${classesNeeded} extra classes this month to reach green attendance status.`)
    }

    // CGPA tips
    if (student.cgpa < 8.0) {
      tips.push("Focus on upcoming assignments and exams to improve your CGPA for better placement opportunities.")
    }

    // Backlogs tips
    if (student.backlogs > 0) {
      tips.push(
        `Clear your ${student.backlogs} backlog${student.backlogs > 1 ? "s" : ""} to become eligible for more companies.`,
      )
    }

    // Skills tips
    if (student.skills.length < 4) {
      tips.push(
        "Learn additional technical skills like React, Node.js, or cloud technologies to improve placement prospects.",
      )
    }

    // Fees tips
    if (student.feesStatus !== "paid") {
      tips.push("Complete your fee payment to avoid any academic restrictions.")
    }

    // Assignment tips
    const pendingAssignments = student.assignments.filter((a) => a.status === "pending" || a.status === "overdue")
    if (pendingAssignments.length > 0) {
      tips.push(
        `Complete ${pendingAssignments.length} pending assignment${pendingAssignments.length > 1 ? "s" : ""} to maintain good academic standing.`,
      )
    }

    // Default tip if everything is good
    if (tips.length === 0) {
      tips.push("Great job! Keep maintaining your excellent academic performance.")
    }

    return tips
  }

  const tips = generateTips(student)

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Lightbulb className="h-5 w-5 text-accent" />
          <span>Personalized Tips</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {tips.map((tip, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-accent/5 rounded-xl border border-accent/10">
              <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
              <p className="text-sm text-foreground leading-relaxed">{tip}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
