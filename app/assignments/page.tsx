"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { mockAuth } from "@/lib/auth"
import { mockStudents } from "@/lib/mock-data"
import { FileText, Calendar, Clock, CheckCircle, AlertCircle, Upload, TrendingUp } from "lucide-react"

export default function AssignmentsPage() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const currentUser = await mockAuth.getCurrentUser()
        if (!currentUser) {
          router.push("/")
          return
        }
        setUser(currentUser)
      } catch (error) {
        console.error("Auth check failed:", error)
        router.push("/")
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [router])

  const handleLogout = async () => {
    try {
      await mockAuth.logout()
      router.push("/")
    } catch (error) {
      console.error("Logout failed:", error)
      router.push("/")
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const student = mockStudents[0]
  const assignments = student?.assignments || []

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800">Completed</Badge>
      case "submitted":
        return <Badge className="bg-green-100 text-green-800">Submitted</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
      case "overdue":
        return <Badge className="bg-red-100 text-red-800">Overdue</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  const getScoreColor = (score: number, maxScore: number) => {
    const percentage = (score / maxScore) * 100
    if (percentage >= 80) return "text-green-600"
    if (percentage >= 60) return "text-yellow-600"
    return "text-red-600"
  }

  const calculateAverage = () => {
    if (assignments.length === 0) return 0
    const total = assignments.reduce((sum, assignment) => sum + (assignment.score / assignment.maxScore) * 100, 0)
    return total / assignments.length
  }

  const submittedCount = assignments.filter(a => a.status === "completed" || a.status === "submitted").length
  const pendingCount = assignments.filter(a => a.status === "pending").length
  const overdueCount = assignments.filter(a => a.status === "overdue").length

  return (
    <DashboardLayout user={user} onLogout={handleLogout}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Assignments</h1>
            <p className="text-muted-foreground">Track your assignment progress and submissions</p>
          </div>
          <Button className="flex items-center space-x-2">
            <Upload className="h-4 w-4" />
            <span>Submit Assignment</span>
          </Button>
        </div>

        {/* Assignment Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-xl">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{assignments.length}</div>
                  <div className="text-sm text-muted-foreground">Total Assignments</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-xl">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{submittedCount}</div>
                  <div className="text-sm text-muted-foreground">Submitted</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-yellow-100 rounded-xl">
                  <Clock className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{pendingCount}</div>
                  <div className="text-sm text-muted-foreground">Pending</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-red-100 rounded-xl">
                  <AlertCircle className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-foreground">{overdueCount}</div>
                  <div className="text-sm text-muted-foreground">Overdue</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Overview */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span>Performance Overview</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground mb-2">{Math.round(calculateAverage())}%</div>
                <div className="text-sm text-muted-foreground">Average Score</div>
                <Progress value={calculateAverage()} className="mt-2" />
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground mb-2">{submittedCount}/{assignments.length}</div>
                <div className="text-sm text-muted-foreground">Submission Rate</div>
                <div className="mt-2">
                  <Badge className={submittedCount === assignments.length ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                    {submittedCount === assignments.length ? "Complete" : "In Progress"}
                  </Badge>
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground mb-2">
                  {assignments.length > 0 ? Math.max(...assignments.map(a => (a.score / a.maxScore) * 100)) : 0}%
                </div>
                <div className="text-sm text-muted-foreground">Highest Score</div>
                <div className="mt-2">
                  <Badge className="bg-blue-100 text-blue-800">Best Performance</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Assignment List */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-primary" />
              <span>Assignment Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assignments.map((assignment, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-xl border bg-card">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-foreground">{assignment.title}</h3>
                      {getStatusBadge(assignment.status)}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                      <span className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <FileText className="h-4 w-4" />
                        <span>Subject: {assignment.subject}</span>
                      </span>
                    </div>
                    {(assignment.status === "completed" || assignment.status === "submitted") && (
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">Score:</span>
                        <span className={`font-semibold ${getScoreColor(assignment.score, assignment.maxScore)}`}>
                          {assignment.score}/{assignment.maxScore}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          ({(assignment.score / assignment.maxScore * 100).toFixed(1)}%)
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    {assignment.status === "pending" && (
                      <Button size="sm" className="rounded-xl">
                        Submit
                      </Button>
                    )}
                    {(assignment.status === "completed" || assignment.status === "submitted") && (
                      <Button variant="outline" size="sm" className="rounded-xl">
                        View Feedback
                      </Button>
                    )}
                  </div>
                </div>
              ))}

              {assignments.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <FileText className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                  <p>No assignments found</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
