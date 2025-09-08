"use client"

import type React from "react"

import type { User } from "@/lib/mock-data"
import { NotificationProvider } from "../notifications/notification-provider"
import { Sidebar } from "./sidebar"
import { Header } from "./header"

interface DashboardLayoutProps {
  user: User
  children: React.ReactNode
  onLogout?: () => void
  student?: any // For parent role to pass child data
}

export function DashboardLayout({ user, children, onLogout, student }: DashboardLayoutProps) {
  const handleLogout = () => {
    if (onLogout) {
      onLogout()
    }
  }

  return (
    <NotificationProvider user={user} student={student}>
      <div className="flex h-screen bg-background">
        <Sidebar user={user} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header user={user} onLogout={handleLogout} />
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </div>
      </div>
    </NotificationProvider>
  )
}
