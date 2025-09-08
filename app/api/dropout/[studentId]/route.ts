import { NextResponse } from "next/server"
import { mockStudents, type Student } from "@/lib/mock-data"

type RiskLevel = "green" | "yellow" | "red"

function computeDropoutProbability(student: Student): {
  probability: number
  level: RiskLevel
  reasons: string[]
} {
  const reasons: string[] = []

  // Heuristic mirroring the UI card; replace with real model later
  const attendanceRisk = student.attendance >= 85 ? 0.05 : student.attendance >= 70 ? 0.25 : 0.6
  if (student.attendance < 70) reasons.push("Low attendance (<70%)")
  else if (student.attendance < 85) reasons.push("Moderate attendance (70-84%)")

  const cgpaRisk = student.cgpa >= 8.0 ? 0.05 : student.cgpa >= 7.0 ? 0.2 : 0.5
  if (student.cgpa < 7.0) reasons.push("Low CGPA (<7.0)")
  else if (student.cgpa < 8.0) reasons.push("Moderate CGPA (7.0-7.9)")

  const backlogRisk = student.backlogs === 0 ? 0.05 : student.backlogs === 1 ? 0.2 : 0.5
  if (student.backlogs > 1) reasons.push("Multiple backlogs (>1)")
  else if (student.backlogs === 1) reasons.push("One backlog")

  const feesRisk = student.feesStatus === "paid" ? 0.05 : student.feesStatus === "partial" ? 0.25 : 0.5
  if (student.feesStatus === "overdue") reasons.push("Overdue fees")
  else if (student.feesStatus === "partial") reasons.push("Partial fee payment")

  const riskScore = attendanceRisk * 0.5 + cgpaRisk * 0.3 + backlogRisk * 0.15 + feesRisk * 0.05
  const probability = Math.min(95, Math.max(1, Math.round(riskScore * 100)))

  let level: RiskLevel = "green"
  if (probability >= 60) level = "red"
  else if (probability >= 30) level = "yellow"

  return { probability, level, reasons }
}

export async function GET(
  _request: Request,
  context: { params: { studentId: string } }
) {
  const { studentId } = context.params

  const student = mockStudents.find((s) => s.id === studentId)
  if (!student) {
    return NextResponse.json({ error: "Student not found" }, { status: 404 })
  }

  const result = computeDropoutProbability(student)
  return NextResponse.json({ studentId, ...result })
}


