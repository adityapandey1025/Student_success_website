"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Student } from "@/lib/mock-data"
import { AlertTriangle, Search } from "lucide-react"

interface AtRiskStudentsProps {
  students: Student[]
}

type RiskLevel = "high" | "medium" | "low"
type SortBy = "name" | "attendance" | "cgpa" | "risk"

export function AtRiskStudents({ students }: AtRiskStudentsProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<SortBy>("risk")

  // Safety check for undefined students
  if (!students || students.length === 0) {
    return (
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-primary" />
            <span>At-Risk Students</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">No student data available</p>
        </CardContent>
      </Card>
    )
  }
  const [filterRisk, setFilterRisk] = useState<RiskLevel | "all">("all")

  // Calculate risk level for each student
  const calculateRiskLevel = (student: Student): RiskLevel => {
    let riskScore = 0

    // Attendance risk
    if (student.attendance < 70) riskScore += 3
    else if (student.attendance < 85) riskScore += 1

    // CGPA risk
    if (student.cgpa < 6.0) riskScore += 3
    else if (student.cgpa < 7.0) riskScore += 1

    // Backlogs risk
    riskScore += student.backlogs * 2

    // Fees risk
    if (student.feesStatus === "overdue") riskScore += 2
    else if (student.feesStatus === "partial") riskScore += 1

    // Assignment risk
    const pendingAssignments = student.assignments.filter((a) => a.status === "pending" || a.status === "overdue")
    riskScore += pendingAssignments.length

    if (riskScore >= 6) return "high"
    if (riskScore >= 3) return "medium"
    return "low"
  }

  // Filter and sort students
  const filteredStudents = students
    .map((student) => ({
      ...student,
      riskLevel: calculateRiskLevel(student),
    }))
    .filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesRisk = filterRisk === "all" || student.riskLevel === filterRisk
      return matchesSearch && matchesRisk
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name)
        case "attendance":
          return a.attendance - b.attendance
        case "cgpa":
          return a.cgpa - b.cgpa
        case "risk":
          const riskOrder = { high: 3, medium: 2, low: 1 }
          return riskOrder[b.riskLevel] - riskOrder[a.riskLevel]
        default:
          return 0
      }
    })

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case "high":
        return "bg-status-red/10 text-status-red border-status-red/20"
      case "medium":
        return "bg-status-yellow/10 text-status-yellow border-status-yellow/20"
      case "low":
        return "bg-status-green/10 text-status-green border-status-green/20"
    }
  }

  const getRiskReasons = (student: Student & { riskLevel: RiskLevel }) => {
    const reasons: string[] = []
    if (student.attendance < 75) reasons.push("Low attendance")
    if (student.cgpa < 7.0) reasons.push("Low CGPA")
    if (student.backlogs > 0) reasons.push(`${student.backlogs} backlogs`)
    if (student.feesStatus !== "paid") reasons.push("Fee issues")
    const pendingAssignments = student.assignments.filter((a) => a.status === "pending" || a.status === "overdue")
    if (pendingAssignments.length > 0) reasons.push("Pending assignments")
    return reasons
  }

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5 text-status-red" />
          <span>At-Risk Students</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 rounded-xl"
            />
          </div>
          <Select value={sortBy} onValueChange={(value: SortBy) => setSortBy(value)}>
            <SelectTrigger className="w-full sm:w-40 rounded-xl">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="risk">Risk Level</SelectItem>
              <SelectItem value="name">Name</SelectItem>
              <SelectItem value="attendance">Attendance</SelectItem>
              <SelectItem value="cgpa">CGPA</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterRisk} onValueChange={(value: RiskLevel | "all") => setFilterRisk(value)}>
            <SelectTrigger className="w-full sm:w-40 rounded-xl">
              <SelectValue placeholder="Filter risk" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risks</SelectItem>
              <SelectItem value="high">High Risk</SelectItem>
              <SelectItem value="medium">Medium Risk</SelectItem>
              <SelectItem value="low">Low Risk</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Students List */}
        <div className="space-y-3">
          {filteredStudents.map((student) => (
            <div key={student.id} className="p-4 rounded-xl border bg-card hover:bg-muted/30 transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-medium text-foreground">{student.name}</h4>
                  <p className="text-sm text-muted-foreground">{student.rollNumber}</p>
                </div>
                <Badge className={getRiskColor(student.riskLevel)} variant="outline">
                  {student.riskLevel.toUpperCase()} RISK
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Attendance:</span>
                  <span
                    className={`ml-1 font-medium ${student.attendance < 75 ? "text-status-red" : "text-foreground"}`}
                  >
                    {student.attendance}%
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">CGPA:</span>
                  <span className={`ml-1 font-medium ${student.cgpa < 7.0 ? "text-status-red" : "text-foreground"}`}>
                    {student.cgpa}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Backlogs:</span>
                  <span className={`ml-1 font-medium ${student.backlogs > 0 ? "text-status-red" : "text-foreground"}`}>
                    {student.backlogs}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Fees:</span>
                  <span
                    className={`ml-1 font-medium capitalize ${student.feesStatus !== "paid" ? "text-status-red" : "text-foreground"}`}
                  >
                    {student.feesStatus}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1">
                {getRiskReasons(student).map((reason, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {reason}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">No students found matching your criteria.</div>
        )}
      </CardContent>
    </Card>
  )
}
