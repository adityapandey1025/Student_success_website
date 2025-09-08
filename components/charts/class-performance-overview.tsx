"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import type { Student } from "@/lib/mock-data"
import { Users } from "lucide-react"

interface ClassPerformanceOverviewProps {
  students: Student[]
}

export function ClassPerformanceOverview({ students }: ClassPerformanceOverviewProps) {
  // Safety check for undefined students
  if (!students || students.length === 0) {
    return (
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-primary" />
            <span>Class Performance Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">No student data available</p>
        </CardContent>
      </Card>
    )
  }

  // Calculate performance metrics
  const performanceData = [
    {
      metric: "Attendance",
      excellent: students.filter((s) => s.attendance >= 85).length,
      good: students.filter((s) => s.attendance >= 70 && s.attendance < 85).length,
      poor: students.filter((s) => s.attendance < 70).length,
    },
    {
      metric: "CGPA",
      excellent: students.filter((s) => s.cgpa >= 8.0).length,
      good: students.filter((s) => s.cgpa >= 6.5 && s.cgpa < 8.0).length,
      poor: students.filter((s) => s.cgpa < 6.5).length,
    },
    {
      metric: "Fees",
      excellent: students.filter((s) => s.feesStatus === "paid").length,
      good: students.filter((s) => s.feesStatus === "partial").length,
      poor: students.filter((s) => s.feesStatus === "overdue").length,
    },
    {
      metric: "Backlogs",
      excellent: students.filter((s) => s.backlogs === 0).length,
      good: students.filter((s) => s.backlogs === 1).length,
      poor: students.filter((s) => s.backlogs > 1).length,
    },
  ]

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Users className="h-5 w-5 text-primary" />
          <span>Class Performance Overview</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            excellent: {
              label: "Excellent",
              color: "var(--color-status-green)",
            },
            good: {
              label: "Good",
              color: "var(--color-status-yellow)",
            },
            poor: {
              label: "Needs Improvement",
              color: "var(--color-status-red)",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={performanceData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="metric" className="text-muted-foreground" />
              <YAxis className="text-muted-foreground" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="excellent" stackId="a" fill="var(--color-status-green)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="good" stackId="a" fill="var(--color-status-yellow)" radius={[0, 0, 0, 0]} />
              <Bar dataKey="poor" stackId="a" fill="var(--color-status-red)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
