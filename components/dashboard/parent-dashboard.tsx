"use client"

import type { Student, Company, Notification } from "@/lib/mock-data"
import { ParentStatusCard } from "./parent-status-card"
import { ChildProgressSummary } from "./child-progress-summary"
import { ParentNotifications } from "./parent-notifications"
import { AttendanceTrendChart } from "../charts/attendance-trend-chart"
import { CGPATrendChart } from "../charts/cgpa-trend-chart"
import { AssignmentPerformanceChart } from "../charts/assignment-performance-chart"
import { getStatusColor } from "@/lib/mock-data"
import { Calendar, DollarSign, FileText, TrendingUp } from "lucide-react"

interface ParentDashboardProps {
  student: Student
  companies: Company[]
  notifications: Notification[]
}

export function ParentDashboard({ student, companies, notifications }: ParentDashboardProps) {
  // Calculate assignment average
  const completedAssignments = student.assignments.filter((a) => a.status === "completed")
  const assignmentAvg =
    completedAssignments.length > 0
      ? completedAssignments.reduce((sum, assignment) => sum + (assignment.score / assignment.maxScore) * 100, 0) /
        completedAssignments.length
      : 0

  // Generate parent-friendly status messages and actions
  const getAttendanceStatus = (attendance: number) => {
    if (attendance >= 85) {
      return {
        statusText: `${student.name} has excellent attendance at ${attendance}%.`,
        actionText: "Keep encouraging regular class attendance to maintain this great record.",
      }
    }
    if (attendance >= 70) {
      const classesNeeded = Math.ceil((85 - attendance) / 5)
      return {
        statusText: `${student.name}'s attendance is ${attendance}% - needs improvement.`,
        actionText: `Encourage attending ${classesNeeded} more classes per week to reach the recommended 85%.`,
      }
    }
    return {
      statusText: `${student.name}'s attendance is critically low at ${attendance}%.`,
      actionText:
        "Immediate action required. Please discuss with your child about attending classes regularly to avoid academic penalties.",
    }
  }

  const getFeesStatus = (status: string) => {
    if (status === "paid") {
      return {
        statusText: "All semester fees have been paid successfully.",
        actionText: "No action needed. Keep track of next semester's fee schedule.",
      }
    }
    if (status === "partial") {
      return {
        statusText: "Semester fees are partially paid.",
        actionText: "Please complete the remaining fee payment as soon as possible to avoid late penalties.",
      }
    }
    return {
      statusText: "Semester fees are overdue and need immediate attention.",
      actionText: "Pay the overdue fees immediately to prevent academic restrictions and additional penalties.",
    }
  }

  const getAssignmentStatus = (avg: number, total: number, completed: number) => {
    const pending = total - completed
    if (avg >= 80 && pending === 0) {
      return {
        statusText: `${student.name} is performing excellently with ${Math.round(avg)}% average.`,
        actionText: "Continue encouraging this excellent work and study habits.",
      }
    }
    if (avg >= 60) {
      return {
        statusText: `${student.name} has a ${Math.round(avg)}% assignment average${pending > 0 ? ` with ${pending} pending` : ""}.`,
        actionText:
          pending > 0
            ? `Help your child complete ${pending} pending assignment${pending > 1 ? "s" : ""} and aim for higher scores.`
            : "Encourage your child to aim for higher scores in upcoming assignments.",
      }
    }
    return {
      statusText: `${student.name}'s assignment performance needs significant improvement (${Math.round(avg)}%).`,
      actionText: "Please discuss study habits with your child and consider additional academic support if needed.",
    }
  }

  const getPlacementStatus = (readiness: number) => {
    if (readiness >= 80) {
      return {
        statusText: `${student.name} has excellent placement prospects at ${readiness}%.`,
        actionText: "Continue supporting skill development and maintain academic performance for top companies.",
      }
    }
    if (readiness >= 60) {
      return {
        statusText: `${student.name}'s placement readiness is moderate at ${readiness}%.`,
        actionText:
          "Encourage skill development, improve academics, and participate in placement preparation activities.",
      }
    }
    return {
      statusText: `${student.name}'s placement readiness needs improvement (${readiness}%).`,
      actionText:
        "Focus on improving academics, clearing backlogs, and developing technical skills for better job prospects.",
    }
  }

  const attendanceInfo = getAttendanceStatus(student.attendance)
  const feesInfo = getFeesStatus(student.feesStatus)
  const assignmentInfo = getAssignmentStatus(assignmentAvg, student.assignments.length, completedAssignments.length)
  const placementInfo = getPlacementStatus(student.placementReadiness)

  return (
    <div className="space-y-6">
      {/* Child Info Header */}
      <div className="bg-primary/5 rounded-2xl p-6 border border-primary/10">
        <h2 className="text-2xl font-bold text-foreground mb-2">{student.name}'s Academic Progress</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Roll Number:</span>
            <span className="ml-2 font-medium text-foreground">{student.rollNumber}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Current CGPA:</span>
            <span className="ml-2 font-medium text-foreground">{student.cgpa}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Backlogs:</span>
            <span className={`ml-2 font-medium ${student.backlogs > 0 ? "text-status-red" : "text-status-green"}`}>
              {student.backlogs}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground">Skills:</span>
            <span className="ml-2 font-medium text-foreground">{student.skills.length}</span>
          </div>
        </div>
      </div>

      {/* Status Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ParentStatusCard
          title="Class Attendance"
          value={`${student.attendance}%`}
          status={getStatusColor("attendance", student.attendance) as "green" | "yellow" | "red"}
          icon={Calendar}
          statusText={attendanceInfo.statusText}
          actionText={attendanceInfo.actionText}
          description="Regular attendance is crucial for academic success"
        />

        <ParentStatusCard
          title="Fee Payment Status"
          value={student.feesStatus.charAt(0).toUpperCase() + student.feesStatus.slice(1)}
          status={getStatusColor("fees", student.feesStatus) as "green" | "yellow" | "red"}
          icon={DollarSign}
          statusText={feesInfo.statusText}
          actionText={feesInfo.actionText}
          description="Semester fee payment status"
        />

        <ParentStatusCard
          title="Assignment Performance"
          value={`${Math.round(assignmentAvg)}%`}
          status={getStatusColor("assignment", assignmentAvg) as "green" | "yellow" | "red"}
          icon={FileText}
          statusText={assignmentInfo.statusText}
          actionText={assignmentInfo.actionText}
          description={`${completedAssignments.length}/${student.assignments.length} assignments completed`}
        />

        <ParentStatusCard
          title="Placement Readiness"
          value={`${student.placementReadiness}%`}
          status={student.placementReadiness >= 80 ? "green" : student.placementReadiness >= 60 ? "yellow" : "red"}
          icon={TrendingUp}
          statusText={placementInfo.statusText}
          actionText={placementInfo.actionText}
          description="Overall readiness for campus placements"
        />
      </div>

      {/* Progress Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <AttendanceTrendChart studentName={student.name} />
        <CGPATrendChart studentName={student.name} currentCGPA={student.cgpa} />
      </div>

      <div className="grid grid-cols-1 gap-6">
        <AssignmentPerformanceChart assignments={student.assignments} studentName={student.name} />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <ChildProgressSummary student={student} />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <ParentNotifications student={student} notifications={notifications} />
        </div>
      </div>
    </div>
  )
}
