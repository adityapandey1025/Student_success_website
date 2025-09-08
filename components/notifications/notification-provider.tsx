"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { Notification, User, Student } from "@/lib/mock-data"
import { mockNotifications } from "@/lib/mock-data"

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  dismissNotification: (id: string) => void
  sendReminder: (notification: Notification, method: "email" | "sms") => void
  generateUserNotifications: (user: User, student?: Student) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}

interface NotificationProviderProps {
  children: ReactNode
  user: User
  student?: Student
}

export function NotificationProvider({ children, user, student }: NotificationProviderProps) {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const generateUserNotifications = (user: User, student?: Student) => {
    const userNotifications: Notification[] = [...mockNotifications]

    if (user.role === "student" && student) {
      // Generate student-specific notifications
      if (student.attendance < 75) {
        userNotifications.unshift({
          id: `attendance-alert-${student.id}`,
          title: "Low Attendance Alert",
          message: `Your attendance is ${student.attendance}%. Attend more classes to avoid academic issues.`,
          type: "warning",
          timestamp: new Date().toISOString(),
          read: false,
        })
      }

      if (student.feesStatus === "overdue") {
        userNotifications.unshift({
          id: `fees-overdue-${student.id}`,
          title: "Fee Payment Overdue",
          message: "Your semester fees are overdue. Please pay immediately to avoid penalties.",
          type: "error",
          timestamp: new Date().toISOString(),
          read: false,
        })
      }

      const overdueAssignments = student.assignments.filter((a) => a.status === "overdue")
      if (overdueAssignments.length > 0) {
        userNotifications.unshift({
          id: `assignments-overdue-${student.id}`,
          title: "Overdue Assignments",
          message: `You have ${overdueAssignments.length} overdue assignment${overdueAssignments.length > 1 ? "s" : ""}. Submit them as soon as possible.`,
          type: "warning",
          timestamp: new Date().toISOString(),
          read: false,
        })
      }
    }

    if (user.role === "parent" && student) {
      // Generate parent-specific notifications
      if (student.attendance < 75) {
        userNotifications.unshift({
          id: `parent-attendance-${student.id}`,
          title: "Child's Low Attendance",
          message: `${student.name}'s attendance is ${student.attendance}%. Please encourage regular class attendance.`,
          type: "warning",
          timestamp: new Date().toISOString(),
          read: false,
        })
      }

      if (student.feesStatus !== "paid") {
        userNotifications.unshift({
          id: `parent-fees-${student.id}`,
          title: "Fee Payment Required",
          message: `${student.name}'s semester fees need attention. Current status: ${student.feesStatus}.`,
          type: student.feesStatus === "overdue" ? "error" : "warning",
          timestamp: new Date().toISOString(),
          read: false,
        })
      }
    }

    if (user.role === "teacher") {
      // Generate teacher-specific notifications
      userNotifications.unshift({
        id: "teacher-system-update",
        title: "System Update Complete",
        message: "Student data has been successfully updated. All reports are now current.",
        type: "success",
        timestamp: new Date().toISOString(),
        read: false,
      })
    }

    setNotifications(userNotifications)
  }

  useEffect(() => {
    generateUserNotifications(user, student)
  }, [user, student])

  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const dismissNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const sendReminder = (notification: Notification, method: "email" | "sms") => {
    // Mock reminder functionality
    console.log(`Sending ${method} reminder for: ${notification.title}`)

    // Show success notification
    const reminderNotification: Notification = {
      id: `reminder-${Date.now()}`,
      title: `${method.toUpperCase()} Reminder Sent`,
      message: `Reminder about "${notification.title}" has been sent via ${method}.`,
      type: "success",
      timestamp: new Date().toISOString(),
      read: false,
    }

    setNotifications((prev) => [reminderNotification, ...prev])

    // Auto-dismiss after 3 seconds
    setTimeout(() => {
      dismissNotification(reminderNotification.id)
    }, 3000)
  }

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        markAsRead,
        markAllAsRead,
        dismissNotification,
        sendReminder,
        generateUserNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}
