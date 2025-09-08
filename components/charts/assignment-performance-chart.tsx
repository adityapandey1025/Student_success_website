"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import type { Assignment } from "@/lib/mock-data"
import { FileText } from "lucide-react"

interface AssignmentPerformanceChartProps {
  assignments: Assignment[]
  studentName?: string
}

export function AssignmentPerformanceChart({ assignments, studentName }: AssignmentPerformanceChartProps) {
  // Process assignments data for chart
  const chartData = assignments
    .filter((a) => a.status === "completed")
    .map((assignment) => ({
      title: assignment.title.length > 20 ? assignment.title.substring(0, 20) + "..." : assignment.title,
      score: Math.round((assignment.score / assignment.maxScore) * 100),
      subject: assignment.subject,
    }))
    .slice(0, 6) // Show last 6 assignments

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-primary" />
          <span>Assignment Performance {studentName && `- ${studentName}`}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            score: {
              label: "Score %",
              color: "hsl(var(--chart-1))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="title" className="text-muted-foreground" angle={-45} textAnchor="end" height={80} />
              <YAxis domain={[0, 100]} className="text-muted-foreground" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar
                dataKey="score"
                fill="var(--color-chart-1)"
                radius={[4, 4, 0, 0]}
                className="hover:opacity-80 transition-opacity"
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
