"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Student, Company } from "@/lib/mock-data"
import { getPlacementFit } from "@/lib/mock-data"
import { CheckCircle, AlertCircle, XCircle } from "lucide-react"

interface PlacementFitCardProps {
  student: Student
  companies: Company[]
}

const fitIcons = {
  meets: CheckCircle,
  close: AlertCircle,
  "not-yet": XCircle,
}

const fitColors = {
  meets: "bg-status-green/10 text-status-green border-status-green/20",
  close: "bg-status-yellow/10 text-status-yellow border-status-yellow/20",
  "not-yet": "bg-status-red/10 text-status-red border-status-red/20",
}

const fitLabels = {
  meets: "Meets Criteria",
  close: "Close Match",
  "not-yet": "Not Yet Eligible",
}

export function PlacementFitCard({ student, companies }: PlacementFitCardProps) {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Company Placement Fit</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {companies.map((company) => {
          const fit = getPlacementFit(student, company)
          const Icon = fitIcons[fit]

          return (
            <div key={company.id} className="flex items-center justify-between p-3 rounded-xl border bg-card">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-foreground">{company.name}</h4>
                  <Badge variant="outline" className="text-xs">
                    {company.package}
                  </Badge>
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <div>
                    Min CGPA: {company.minCGPA} (You: {student.cgpa})
                  </div>
                  <div>
                    Max Backlogs: {company.maxBacklogs} (You: {student.backlogs})
                  </div>
                  <div>Skills: {company.requiredSkills.join(", ")}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge className={fitColors[fit]} variant="outline">
                  <Icon className="w-3 h-3 mr-1" />
                  {fitLabels[fit]}
                </Badge>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
