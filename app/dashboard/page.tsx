"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { StudentDashboard } from "@/components/dashboard/student-dashboard"
import { TeacherDashboard } from "@/components/dashboard/teacher-dashboard"
import { ParentDashboard } from "@/components/dashboard/parent-dashboard"
import { mockAuth } from "@/lib/auth"
import { mockStudents, mockCompanies, mockNotifications } from "@/lib/mock-data"

export default function DashboardPage() {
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

  const renderDashboard = () => {
    switch (user.role) {
      case "student":
        return (
          <StudentDashboard
            student={mockStudents[0]}
            companies={mockCompanies}
            notifications={mockNotifications}
          />
        )
      case "teacher":
        return <TeacherDashboard students={mockStudents} notifications={mockNotifications} />
      case "parent":
        return <ParentDashboard student={mockStudents[0]} companies={mockCompanies} notifications={mockNotifications} />
      default:
        return <div>Unknown role</div>
    }
  }

  return (
    <DashboardLayout user={user} onLogout={handleLogout}>
      {renderDashboard()}
    </DashboardLayout>
  )
}
