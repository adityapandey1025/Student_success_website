"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Student } from "@/lib/mock-data"
import { Brain, TrendingDown } from "lucide-react"

interface DropoutRiskCardProps {
  student: Student
}

function computeDropoutProbability(student: Student): { probability: number; level: "green" | "yellow" | "red"; reason: string } {
  // Simple heuristic placeholder for ML prediction
  // Weighted factors: attendance (50%), cgpa (30%), backlogs (15%), fees (5%)
  const attendanceRisk = student.attendance >= 85 ? 0.05 : student.attendance >= 70 ? 0.25 : 0.6
  const cgpaRisk = student.cgpa >= 8.0 ? 0.05 : student.cgpa >= 7.0 ? 0.2 : 0.5
  const backlogRisk = student.backlogs === 0 ? 0.05 : student.backlogs === 1 ? 0.2 : 0.5
  const feesRisk = student.feesStatus === "paid" ? 0.05 : student.feesStatus === "partial" ? 0.25 : 0.5

  const riskScore = attendanceRisk * 0.5 + cgpaRisk * 0.3 + backlogRisk * 0.15 + feesRisk * 0.05
  const probability = Math.min(95, Math.max(1, Math.round(riskScore * 100)))

  let level: "green" | "yellow" | "red" = "green"
  if (probability >= 60) level = "red"
  else if (probability >= 30) level = "yellow"

  let reason = "Strong academic standing"
  if (level === "yellow") reason = "Some risk factors present"
  if (level === "red") reason = "Multiple strong risk indicators"

  return { probability, level, reason }
}

const levelStyles = {
  green: {
    badge: "bg-status-green/10 text-status-green border-status-green/20",
    text: "text-status-green",
    border: "border-status-green/20",
  },
  yellow: {
    badge: "bg-status-yellow/10 text-status-yellow border-status-yellow/20",
    text: "text-status-yellow",
    border: "border-status-yellow/20",
  },
  red: {
    badge: "bg-status-red/10 text-status-red border-status-red/20",
    text: "text-status-red",
    border: "border-status-red/20",
  },
}

export function DropoutRiskCard({ student }: DropoutRiskCardProps) {
  const { probability, level, reason } = computeDropoutProbability(student)

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingDown className="h-5 w-5 text-status-red" />
          <span>Dropout Risk Prediction (ML)</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between p-4 rounded-xl border" 
             data-level={level}>
          <div>
            <div className="text-sm text-muted-foreground">Estimated probability</div>
            <div className={`text-3xl font-bold ${levelStyles[level].text}`}>{probability}%</div>
            <div className="text-xs text-muted-foreground">{reason}</div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs border ${levelStyles[level].badge}`}>
            {level === "green" ? "Low Risk" : level === "yellow" ? "Medium Risk" : "High Risk"}
          </div>
        </div>

        <div className="mt-4 p-3 rounded-xl bg-muted/30">
          <div className="flex items-center space-x-2 mb-1">
            <Brain className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Model note</span>
          </div>
          <p className="text-xs text-muted-foreground">
            This is a heuristic approximation standing in for an ML model. Connect your API to supply
            real predictions and feature attributions.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}


