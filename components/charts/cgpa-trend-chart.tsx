"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { TrendingUp } from "lucide-react"

interface CGPATrendChartProps {
  studentName?: string
  currentCGPA?: number
}

export function CGPATrendChart({ studentName, currentCGPA = 8.5 }: CGPATrendChartProps) {
  // Mock CGPA data over semesters
  const cgpaData = [
    { semester: "Sem 1", cgpa: 7.2, target: 8.0 },
    { semester: "Sem 2", cgpa: 7.8, target: 8.0 },
    { semester: "Sem 3", cgpa: 8.1, target: 8.0 },
    { semester: "Sem 4", cgpa: 8.3, target: 8.0 },
    { semester: "Sem 5", cgpa: currentCGPA, target: 8.0 },
  ]

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <span>CGPA Progression {studentName && `- ${studentName}`}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            cgpa: {
              label: "CGPA",
              color: "hsl(var(--chart-1))",
            },
            target: {
              label: "Target (8.0)",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[300px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={cgpaData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="semester" className="text-muted-foreground" />
              <YAxis domain={[6, 10]} className="text-muted-foreground" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="cgpa"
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
