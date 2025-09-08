"use client"

import type { Student, Company, Notification } from "@/lib/mock-data"
import { StatusCard } from "./status-card"
import { DropoutRiskCard } from "./dropout-risk-card"
import { PlacementFitCard } from "./placement-fit-card"
import { TipsSection } from "./tips-section"
import { NoticesSection } from "./notices-section"
import { AttendanceTrendChart } from "../charts/attendance-trend-chart"
import { CGPATrendChart } from "../charts/cgpa-trend-chart"
import { AssignmentPerformanceChart } from "../charts/assignment-performance-chart"
import { getStatusColor } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, DollarSign, FileText, TrendingUp, GraduationCap } from "lucide-react"

interface StudentDashboardProps {
  student: Student
  companies: Company[]
  notifications: Notification[]
}

export function StudentDashboard({ student, companies, notifications }: StudentDashboardProps) {
  // Calculate assignment average
  const assignmentAvg =
    student.assignments.length > 0
      ? student.assignments.reduce((sum, assignment) => sum + (assignment.score / assignment.maxScore) * 100, 0) /
        student.assignments.length
      : 0

  // Generate tips for status cards
  const getAttendanceTip = (attendance: number) => {
    if (attendance >= 85) return "Great attendance! Keep it up."
    if (attendance >= 70) return `Attend ${Math.ceil((85 - attendance) / 5)} more classes to reach green status.`
    return "Critical: Attend classes regularly to avoid academic issues."
  }

  const getFeesTip = (status: string) => {
    if (status === "paid") return "All fees are up to date."
    if (status === "partial") return "Complete remaining fee payment soon."
    return "Urgent: Pay overdue fees to avoid penalties."
  }

  const getAssignmentTip = (avg: number) => {
    if (avg >= 80) return "Excellent assignment performance!"
    if (avg >= 60) return "Good work! Aim for higher scores in upcoming assignments."
    return "Focus on improving assignment quality and submission."
  }

  return (
    <div className="space-y-6">
      {/* Status Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatusCard
          title="Attendance"
          value={`${student.attendance}%`}
          status={getStatusColor("attendance", student.attendance) as "green" | "yellow" | "red"}
          icon={Calendar}
          description="Current semester"
          tip={getAttendanceTip(student.attendance)}
        />

        <StatusCard
          title="CGPA"
          value={student.cgpa.toFixed(1)}
          status={getStatusColor("cgpa", student.cgpa) as "green" | "yellow" | "red"}
          icon={GraduationCap}
          description="Cumulative GPA"
        />

        <StatusCard
          title="Fees Status"
          value={student.feesStatus.charAt(0).toUpperCase() + student.feesStatus.slice(1)}
          status={getStatusColor("fees", student.feesStatus) as "green" | "yellow" | "red"}
          icon={DollarSign}
          description="Semester fees"
          tip={getFeesTip(student.feesStatus)}
        />

        <StatusCard
          title="Assignments"
          value={`${Math.round(assignmentAvg)}%`}
          status={getStatusColor("assignment", assignmentAvg) as "green" | "yellow" | "red"}
          icon={FileText}
          description="Average score"
          tip={getAssignmentTip(assignmentAvg)}
        />

        <StatusCard
          title="Placement Readiness"
          value={`${student.placementReadiness}%`}
          status={student.placementReadiness >= 80 ? "green" : student.placementReadiness >= 60 ? "yellow" : "red"}
          icon={TrendingUp}
          description="Based on overall profile"
          tip={
            student.placementReadiness >= 80
              ? "Excellent placement prospects!"
              : "Work on skills and academics to improve readiness."
          }
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <AttendanceTrendChart />
        <CGPATrendChart currentCGPA={student.cgpa} />
      </div>

      {/* Detailed Attendance Section */}
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span>Subject-wise Attendance Details</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { subject: "Mathematics", attended: 18, total: 20, percentage: 90, classesTo80: 0, classesTo85: 0 },
              { subject: "Physics", attended: 16, total: 20, percentage: 80, classesTo80: 0, classesTo85: 1 },
              { subject: "Chemistry", attended: 19, total: 20, percentage: 95, classesTo80: 0, classesTo85: 0 },
              { subject: "Computer Science", attended: 17, total: 20, percentage: 85, classesTo80: 0, classesTo85: 0 },
              { subject: "English", attended: 15, total: 20, percentage: 75, classesTo80: 1, classesTo85: 2 },
              { subject: "Data Structures", attended: 12, total: 20, percentage: 60, classesTo80: 4, classesTo85: 5 },
            ].map((subject, index) => (
              <div key={index} className="p-4 rounded-xl border bg-card">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-foreground">{subject.subject}</h4>
                  <span className={`text-sm font-medium ${
                    subject.percentage >= 85 ? 'text-green-600' : 
                    subject.percentage >= 70 ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {subject.percentage}%
                  </span>
                </div>
                <div className="text-sm text-muted-foreground mb-2">
                  {subject.attended}/{subject.total} classes
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div 
                    className={`h-2 rounded-full ${
                      subject.percentage >= 85 ? 'bg-green-500' : 
                      subject.percentage >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${subject.percentage}%` }}
                  ></div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {subject.classesTo80 === 0 ? "✅ 80% achieved" : `Need ${subject.classesTo80} more for 80%`}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6">
        <AssignmentPerformanceChart assignments={student.assignments} />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <TipsSection student={student} />
          <NoticesSection notifications={notifications} />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <PlacementFitCard student={student} companies={companies} />
          <DropoutRiskCard student={student} />
        </div>
      </div>
    </div>
  )
}
