"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Student } from "@/lib/mock-data"
import { GraduationCap, Award, Target } from "lucide-react"

interface ChildProgressSummaryProps {
  student: Student
}

export function ChildProgressSummary({ student }: ChildProgressSummaryProps) {
  // Calculate assignment completion rate
  const completedAssignments = student.assignments.filter((a) => a.status === "completed").length
  const totalAssignments = student.assignments.length
  const completionRate = totalAssignments > 0 ? (completedAssignments / totalAssignments) * 100 : 0

  // Calculate average assignment score
  const completedAssignmentScores = student.assignments
    .filter((a) => a.status === "completed")
    .map((a) => (a.score / a.maxScore) * 100)
  const avgScore =
    completedAssignmentScores.length > 0
      ? completedAssignmentScores.reduce((sum, score) => sum + score, 0) / completedAssignmentScores.length
      : 0

  const getGradeFromCGPA = (cgpa: number) => {
    if (cgpa >= 9.0) return "A+"
    if (cgpa >= 8.0) return "A"
    if (cgpa >= 7.0) return "B+"
    if (cgpa >= 6.0) return "B"
    if (cgpa >= 5.0) return "C"
    return "D"
  }

  const getPerformanceLevel = (score: number) => {
    if (score >= 85) return { level: "Excellent", color: "text-status-green" }
    if (score >= 75) return { level: "Good", color: "text-status-yellow" }
    if (score >= 60) return { level: "Average", color: "text-status-yellow" }
    return { level: "Needs Improvement", color: "text-status-red" }
  }

  const cgpaPerformance = getPerformanceLevel(student.cgpa * 10)
  const assignmentPerformance = getPerformanceLevel(avgScore)

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <GraduationCap className="h-5 w-5 text-primary" />
          <span>Academic Progress Summary</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Academic Performance */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Award className="h-4 w-4 text-primary" />
              <span>Academic Performance</span>
            </h4>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-xl bg-card border">
                <div>
                  <div className="text-sm text-muted-foreground">Current CGPA</div>
                  <div className="text-lg font-semibold text-foreground">{student.cgpa}</div>
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="mb-1">
                    {getGradeFromCGPA(student.cgpa)}
                  </Badge>
                  <div className={`text-sm font-medium ${cgpaPerformance.color}`}>{cgpaPerformance.level}</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-card border">
                <div>
                  <div className="text-sm text-muted-foreground">Assignment Average</div>
                  <div className="text-lg font-semibold text-foreground">{Math.round(avgScore)}%</div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-medium ${assignmentPerformance.color}`}>
                    {assignmentPerformance.level}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-card border">
                <div>
                  <div className="text-sm text-muted-foreground">Assignments Completed</div>
                  <div className="text-lg font-semibold text-foreground">
                    {completedAssignments}/{totalAssignments}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">{Math.round(completionRate)}% Complete</div>
                </div>
              </div>
            </div>
          </div>

          {/* Skills & Readiness */}
          <div className="space-y-4">
            <h4 className="font-medium text-foreground flex items-center space-x-2">
              <Target className="h-4 w-4 text-primary" />
              <span>Skills & Placement</span>
            </h4>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-card border">
                <div className="text-sm text-muted-foreground mb-2">Technical Skills</div>
                <div className="flex flex-wrap gap-1">
                  {student.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-card border">
                <div className="text-sm text-muted-foreground mb-2">Placement Readiness</div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all"
                      style={{ width: `${student.placementReadiness}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-foreground">{student.placementReadiness}%</span>
                </div>
              </div>

              {student.backlogs > 0 && (
                <div className="p-3 rounded-xl bg-status-red/10 border border-status-red/20">
                  <div className="text-sm text-status-red font-medium">
                    {student.backlogs} Subject{student.backlogs > 1 ? "s" : ""} Pending
                  </div>
                  <div className="text-xs text-status-red mt-1">
                    Needs to clear backlog{student.backlogs > 1 ? "s" : ""} for better placement opportunities
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
