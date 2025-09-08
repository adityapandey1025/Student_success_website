"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { NotificationCenter } from "@/components/notifications/notification-center"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { mockAuth } from "@/lib/auth"

export default function NotificationsPage() {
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

  return (
    <DashboardLayout user={user} onLogout={handleLogout}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Notification Center</h1>
          <p className="text-muted-foreground">Manage your notifications and preferences</p>
        </div>
        <NotificationCenter user={user} />
      </div>
    </DashboardLayout>
  )
}
