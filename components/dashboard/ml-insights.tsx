"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Student } from "@/lib/mock-data"
import { Brain, TrendingDown, TrendingUp } from "lucide-react"

interface MLInsightsProps {
  students: Student[]
}

export function MLInsights({ students }: MLInsightsProps) {
  // Safety check for undefined students
  if (!students || students.length === 0) {
    return (
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Brain className="h-5 w-5 text-primary" />
            <span>ML Insights</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-center py-4">No student data available for analysis</p>
        </CardContent>
      </Card>
    )
  }

  // Mock ML predictions and insights
  const dropoutRiskDistribution = {
    high: students.filter((s) => s.attendance < 70 || s.cgpa < 6.0 || s.backlogs > 1).length,
    medium: students.filter((s) => (s.attendance >= 70 && s.attendance < 85) || (s.cgpa >= 6.0 && s.cgpa < 7.5)).length,
    low: students.filter((s) => s.attendance >= 85 && s.cgpa >= 7.5 && s.backlogs === 0).length,
  }

  const placementProbability = {
    high: students.filter((s) => s.placementReadiness >= 80).length,
    medium: students.filter((s) => s.placementReadiness >= 60 && s.placementReadiness < 80).length,
    low: students.filter((s) => s.placementReadiness < 60).length,
  }

  // Mock SHAP-like explanations for top risk factors
  const topRiskFactors = [
    { factor: "Low Attendance (<75%)", impact: 85, students: dropoutRiskDistribution.high },
    { factor: "Multiple Backlogs (>1)", impact: 72, students: students.filter((s) => s.backlogs > 1).length },
    { factor: "Poor CGPA (<6.5)", impact: 68, students: students.filter((s) => s.cgpa < 6.5).length },
    { factor: "Overdue Fees", impact: 45, students: students.filter((s) => s.feesStatus === "overdue").length },
    {
      factor: "Incomplete Assignments",
      impact: 38,
      students: students.filter((s) => s.assignments.some((a) => a.status === "overdue")).length,
    },
  ]

  const getDistributionPercentage = (count: number, total: number) => {
    return total > 0 ? Math.round((count / total) * 100) : 0
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Dropout Risk Analysis */}
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingDown className="h-5 w-5 text-status-red" />
            <span>Dropout Risk Analysis</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-xl bg-status-red/10 border border-status-red/20">
                <div className="text-2xl font-bold text-status-red">{dropoutRiskDistribution.high}</div>
                <div className="text-xs text-status-red">High Risk</div>
                <div className="text-xs text-muted-foreground">
                  {getDistributionPercentage(dropoutRiskDistribution.high, students.length)}%
                </div>
              </div>
              <div className="text-center p-3 rounded-xl bg-status-yellow/10 border border-status-yellow/20">
                <div className="text-2xl font-bold text-status-yellow">{dropoutRiskDistribution.medium}</div>
                <div className="text-xs text-status-yellow">Medium Risk</div>
                <div className="text-xs text-muted-foreground">
                  {getDistributionPercentage(dropoutRiskDistribution.medium, students.length)}%
                </div>
              </div>
              <div className="text-center p-3 rounded-xl bg-status-green/10 border border-status-green/20">
                <div className="text-2xl font-bold text-status-green">{dropoutRiskDistribution.low}</div>
                <div className="text-xs text-status-green">Low Risk</div>
                <div className="text-xs text-muted-foreground">
                  {getDistributionPercentage(dropoutRiskDistribution.low, students.length)}%
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="font-medium text-foreground">Top Risk Factors</h5>
              {topRiskFactors.slice(0, 3).map((factor, index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-muted/30">
                  <span className="text-sm text-foreground">{factor.factor}</span>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">
                      {factor.students} students
                    </Badge>
                    <span className="text-xs text-muted-foreground">{factor.impact}% impact</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Placement Probability */}
      <Card className="rounded-2xl shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-status-green" />
            <span>Placement Probability</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 rounded-xl bg-status-green/10 border border-status-green/20">
                <div className="text-2xl font-bold text-status-green">{placementProbability.high}</div>
                <div className="text-xs text-status-green">High Probability</div>
                <div className="text-xs text-muted-foreground">
                  {getDistributionPercentage(placementProbability.high, students.length)}%
                </div>
              </div>
              <div className="text-center p-3 rounded-xl bg-status-yellow/10 border border-status-yellow/20">
                <div className="text-2xl font-bold text-status-yellow">{placementProbability.medium}</div>
                <div className="text-xs text-status-yellow">Medium Probability</div>
                <div className="text-xs text-muted-foreground">
                  {getDistributionPercentage(placementProbability.medium, students.length)}%
                </div>
              </div>
              <div className="text-center p-3 rounded-xl bg-status-red/10 border border-status-red/20">
                <div className="text-2xl font-bold text-status-red">{placementProbability.low}</div>
                <div className="text-xs text-status-red">Low Probability</div>
                <div className="text-xs text-muted-foreground">
                  {getDistributionPercentage(placementProbability.low, students.length)}%
                </div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
              <div className="flex items-center space-x-2 mb-2">
                <Brain className="h-4 w-4 text-primary" />
                <h5 className="font-medium text-primary">ML Recommendation</h5>
              </div>
              <p className="text-sm text-foreground leading-relaxed">
                Focus intervention efforts on {dropoutRiskDistribution.high + dropoutRiskDistribution.medium} students
                with medium to high dropout risk. Prioritize attendance improvement and academic support programs.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
