"use client"

import type { Student, Notification } from "@/lib/mock-data"
import { OverviewCards } from "./overview-cards"
import { AtRiskStudents } from "./at-risk-students"
import { UploadSection } from "./upload-section"
import { NoticesManagement } from "./notices-management"
import { MLInsights } from "./ml-insights"
import { PlacementReadinessChart } from "../charts/placement-readiness-chart"
import { ClassPerformanceOverview } from "../charts/class-performance-overview"

interface TeacherDashboardProps {
  students: Student[]
  notifications: Notification[]
}

export function TeacherDashboard({ students, notifications }: TeacherDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <OverviewCards students={students} />

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <ClassPerformanceOverview students={students} />
        <PlacementReadinessChart students={students} />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          <AtRiskStudents students={students} />
          <UploadSection />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <NoticesManagement />
        </div>
      </div>

      {/* ML Insights */}
      <MLInsights students={students} />
    </div>
  )
}
