"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts"
import type { Student } from "@/lib/mock-data"
import { Award } from "lucide-react"

interface PlacementReadinessChartProps {
  students: Student[]
}

export function PlacementReadinessChart({ students }: PlacementReadinessChartProps) {
  // Safety check for undefined students
  if (!students || students.length === 0) {
    return (
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5 text-primary" />
            <span>Placement Readiness</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">No student data available</p>
        </CardContent>
      </Card>
    )
  }

  // Calculate placement readiness distribution
  const readinessData = [
    {
      name: "High Readiness (80%+)",
      value: students.filter((s) => s.placementReadiness >= 80).length,
      color: "var(--color-status-green)",
    },
    {
      name: "Medium Readiness (60-79%)",
      value: students.filter((s) => s.placementReadiness >= 60 && s.placementReadiness < 80).length,
      color: "var(--color-status-yellow)",
    },
    {
      name: "Low Readiness (<60%)",
      value: students.filter((s) => s.placementReadiness < 60).length,
      color: "var(--color-status-red)",
    },
  ].filter((item) => item.value > 0) // Only show categories with students

  const COLORS = readinessData.map((item) => item.color)

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Award className="h-5 w-5 text-primary" />
          <span>Placement Readiness Distribution</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            readiness: {
              label: "Students",
              color: "hsl(var(--chart-1))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={readinessData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value, percent }) => `${value} (${(percent * 100).toFixed(0)}%)`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {readinessData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
