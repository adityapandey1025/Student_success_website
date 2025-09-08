"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Student } from "@/lib/mock-data"
import { Users, Calendar, DollarSign, FileText, TrendingUp } from "lucide-react"

interface OverviewCardsProps {
  students: Student[]
}

export function OverviewCards({ students }: OverviewCardsProps) {
  // Safety check for undefined students
  if (!students || students.length === 0) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">No student data available</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Calculate overview statistics
  const totalStudents = students.length
  const avgAttendance = students.reduce((sum, student) => sum + student.attendance, 0) / totalStudents
  const paidFees = students.filter((s) => s.feesStatus === "paid").length
  const partialFees = students.filter((s) => s.feesStatus === "partial").length
  const overdueFees = students.filter((s) => s.feesStatus === "overdue").length

  // Calculate assignment completion rate
  const totalAssignments = students.reduce((sum, student) => sum + student.assignments.length, 0)
  const completedAssignments = students.reduce(
    (sum, student) => sum + student.assignments.filter((a) => a.status === "completed").length,
    0,
  )
  const assignmentCompletionRate = totalAssignments > 0 ? (completedAssignments / totalAssignments) * 100 : 0

  // Calculate average placement readiness
  const avgPlacementReadiness = students.reduce((sum, student) => sum + student.placementReadiness, 0) / totalStudents

  const overviewData = [
    {
      title: "Total Students",
      value: totalStudents,
      description: "Active students",
      icon: Users,
      color: "text-primary",
    },
    {
      title: "Average Attendance",
      value: `${Math.round(avgAttendance)}%`,
      description: "Class attendance rate",
      icon: Calendar,
      color: avgAttendance >= 85 ? "text-status-green" : avgAttendance >= 70 ? "text-status-yellow" : "text-status-red",
    },
    {
      title: "Fee Collection",
      value: `${paidFees}/${totalStudents}`,
      description: `${partialFees} partial, ${overdueFees} overdue`,
      icon: DollarSign,
      color: overdueFees === 0 ? "text-status-green" : overdueFees <= 2 ? "text-status-yellow" : "text-status-red",
    },
    {
      title: "Assignment Completion",
      value: `${Math.round(assignmentCompletionRate)}%`,
      description: `${completedAssignments}/${totalAssignments} completed`,
      icon: FileText,
      color:
        assignmentCompletionRate >= 80
          ? "text-status-green"
          : assignmentCompletionRate >= 60
            ? "text-status-yellow"
            : "text-status-red",
    },
    {
      title: "Placement Readiness",
      value: `${Math.round(avgPlacementReadiness)}%`,
      description: "Average readiness score",
      icon: TrendingUp,
      color:
        avgPlacementReadiness >= 80
          ? "text-status-green"
          : avgPlacementReadiness >= 60
            ? "text-status-yellow"
            : "text-status-red",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      {overviewData.map((item, index) => (
        <Card key={index} className="rounded-2xl shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{item.title}</CardTitle>
            <item.icon className={`h-4 w-4 ${item.color}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${item.color}`}>{item.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
