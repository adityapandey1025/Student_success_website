"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { mockAuth } from "@/lib/auth"
import { mockStudents } from "@/lib/mock-data"
import { Calendar, Clock, TrendingUp, AlertTriangle } from "lucide-react"

export default function AttendancePage() {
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
  const attendanceData = [
    { 
      subject: "Mathematics", 
      attended: 18, 
      total: 20, 
      percentage: 90,
      classesTo80: 0,
      classesTo85: 0,
      status: "Good"
    },
    { 
      subject: "Physics", 
      attended: 16, 
      total: 20, 
      percentage: 80,
      classesTo80: 0,
      classesTo85: 1,
      status: "Good"
    },
    { 
      subject: "Chemistry", 
      attended: 19, 
      total: 20, 
      percentage: 95,
      classesTo80: 0,
      classesTo85: 0,
      status: "Excellent"
    },
    { 
      subject: "Computer Science", 
      attended: 17, 
      total: 20, 
      percentage: 85,
      classesTo80: 0,
      classesTo85: 0,
      status: "Good"
    },
    { 
      subject: "English", 
      attended: 15, 
      total: 20, 
      percentage: 75,
      classesTo80: 1,
      classesTo85: 2,
      status: "Warning"
    },
    { 
      subject: "Data Structures", 
      attended: 12, 
      total: 20, 
      percentage: 60,
      classesTo80: 4,
      classesTo85: 5,
      status: "Critical"
    },
  ]

  const getStatusColor = (percentage: number) => {
    if (percentage >= 85) return "bg-green-500"
    if (percentage >= 70) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Excellent":
        return <Badge className="bg-green-100 text-green-800">Excellent</Badge>
      case "Good":
        return <Badge className="bg-blue-100 text-blue-800">Good</Badge>
      case "Warning":
        return <Badge className="bg-yellow-100 text-yellow-800">Warning</Badge>
      case "Critical":
        return <Badge className="bg-red-100 text-red-800">Critical</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <DashboardLayout user={user} onLogout={handleLogout}>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Attendance</h1>
            <p className="text-muted-foreground">Track your class attendance and performance</p>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-primary" />
            <span className="text-sm text-muted-foreground">Current Semester</span>
          </div>
        </div>

        {/* Overall Attendance Card */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              <span>Overall Attendance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground mb-2">{student.attendance}%</div>
                <div className="text-sm text-muted-foreground">Current Attendance</div>
                <Progress value={student.attendance} className="mt-2" />
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground mb-2">85%</div>
                <div className="text-sm text-muted-foreground">Required Minimum</div>
                <div className="mt-2">
                  {student.attendance >= 85 ? (
                    <Badge className="bg-green-100 text-green-800">Above Required</Badge>
                  ) : (
                    <Badge className="bg-red-100 text-red-800">Below Required</Badge>
                  )}
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-foreground mb-2">
                  {student.attendance >= 85 ? "0" : Math.ceil((85 - student.attendance) / 5)}
                </div>
                <div className="text-sm text-muted-foreground">Classes to Attend</div>
                <div className="mt-2">
                  {student.attendance >= 85 ? (
                    <Badge className="bg-green-100 text-green-800">On Track</Badge>
                  ) : (
                    <Badge className="bg-yellow-100 text-yellow-800">Action Needed</Badge>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Subject-wise Attendance */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-primary" />
              <span>Subject-wise Attendance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attendanceData.map((subject, index) => (
                <div key={index} className="p-4 rounded-xl border bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-foreground">{subject.subject}</h3>
                    {getStatusBadge(subject.status)}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <div className="text-sm text-muted-foreground">Attendance</div>
                      <div className="text-lg font-semibold">{subject.attended}/{subject.total} classes</div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Percentage</div>
                      <div className="text-lg font-semibold">{subject.percentage}%</div>
                    </div>
                  </div>
                  
                  <Progress value={subject.percentage} className="mb-3" />
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-2 bg-blue-50 rounded-lg">
                      <div className="text-blue-800 font-medium">To reach 80%</div>
                      <div className="text-blue-600">
                        {subject.classesTo80 === 0 ? "Already achieved!" : `Attend ${subject.classesTo80} more class${subject.classesTo80 > 1 ? 'es' : ''}`}
                      </div>
                    </div>
                    <div className="p-2 bg-green-50 rounded-lg">
                      <div className="text-green-800 font-medium">To reach 85%</div>
                      <div className="text-green-600">
                        {subject.classesTo85 === 0 ? "Already achieved!" : `Attend ${subject.classesTo85} more class${subject.classesTo85 > 1 ? 'es' : ''}`}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Attendance Tips */}
        <Card className="rounded-2xl shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-primary" />
              <span>Attendance Tips</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                <p className="text-sm text-blue-800">
                  <strong>Good Attendance:</strong> Maintain above 85% attendance to avoid academic issues and improve your learning outcomes.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-yellow-50 border border-yellow-200">
                <p className="text-sm text-yellow-800">
                  <strong>Warning Zone:</strong> If your attendance falls below 85%, make sure to attend all remaining classes to reach the minimum requirement.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-red-50 border border-red-200">
                <p className="text-sm text-red-800">
                  <strong>Critical:</strong> Attendance below 70% may result in academic penalties. Contact your academic advisor immediately.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
