"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { Calendar } from "lucide-react"

interface AttendanceTrendChartProps {
  studentName?: string
}

export function AttendanceTrendChart({ studentName }: AttendanceTrendChartProps) {
  // Mock attendance data over time
  const attendanceData = [
    { month: "Aug", attendance: 88, target: 85 },
    { month: "Sep", attendance: 92, target: 85 },
    { month: "Oct", attendance: 85, target: 85 },
    { month: "Nov", attendance: 78, target: 85 },
    { month: "Dec", attendance: 82, target: 85 },
    { month: "Jan", attendance: 89, target: 85 },
  ]

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Calendar className="h-5 w-5 text-primary" />
          <span>Attendance Trend {studentName && `- ${studentName}`}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            attendance: {
              label: "Attendance %",
              color: "hsl(var(--chart-1))",
            },
            target: {
              label: "Target (85%)",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={attendanceData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="month" className="text-muted-foreground" />
              <YAxis domain={[60, 100]} className="text-muted-foreground" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="attendance"
                stroke="var(--color-chart-1)"
                strokeWidth={3}
                dot={{ fill: "var(--color-chart-1)", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: "var(--color-chart-1)", strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="target"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
