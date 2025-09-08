"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Student, Notification } from "@/lib/mock-data"
import { Bell, Calendar, AlertTriangle, DollarSign, FileText } from "lucide-react"

interface ParentNotificationsProps {
  student: Student
  notifications: Notification[]
}

export function ParentNotifications({ student, notifications }: ParentNotificationsProps) {
  // Generate parent-specific notifications based on student data
  const generateParentNotifications = (student: Student): Notification[] => {
    const parentNotifications: Notification[] = []

    // Low attendance alert
    if (student.attendance < 75) {
      parentNotifications.push({
        id: `attendance-${student.id}`,
        title: "Low Attendance Alert",
        message: `${student.name}'s attendance is ${student.attendance}%. Please encourage regular class attendance to avoid academic issues.`,
        type: "warning",
        timestamp: new Date().toISOString(),
        read: false,
      })
    }

    // Fee overdue alert
    if (student.feesStatus === "overdue") {
      parentNotifications.push({
        id: `fees-${student.id}`,
        title: "Fee Payment Overdue",
        message: `Semester fees for ${student.name} are overdue. Please make the payment immediately to avoid penalties and academic restrictions.`,
        type: "error",
        timestamp: new Date().toISOString(),
        read: false,
      })
    } else if (student.feesStatus === "partial") {
      parentNotifications.push({
        id: `fees-partial-${student.id}`,
        title: "Partial Fee Payment",
        message: `${student.name}'s semester fees are partially paid. Please complete the remaining payment soon.`,
        type: "warning",
        timestamp: new Date().toISOString(),
        read: false,
      })
    }

    // Assignment overdue alert
    const overdueAssignments = student.assignments.filter((a) => a.status === "overdue")
    if (overdueAssignments.length > 0) {
      parentNotifications.push({
        id: `assignments-${student.id}`,
        title: "Overdue Assignments",
        message: `${student.name} has ${overdueAssignments.length} overdue assignment${overdueAssignments.length > 1 ? "s" : ""}. Please encourage timely submission.`,
        type: "warning",
        timestamp: new Date().toISOString(),
        read: false,
      })
    }

    // Backlog alert
    if (student.backlogs > 0) {
      parentNotifications.push({
        id: `backlogs-${student.id}`,
        title: "Academic Backlogs",
        message: `${student.name} has ${student.backlogs} pending subject${student.backlogs > 1 ? "s" : ""}. Please discuss with your child about clearing these backlogs.`,
        type: "error",
        timestamp: new Date().toISOString(),
        read: false,
      })
    }

    // Good performance encouragement
    if (student.cgpa >= 8.0 && student.attendance >= 85) {
      parentNotifications.push({
        id: `good-performance-${student.id}`,
        title: "Excellent Performance",
        message: `${student.name} is performing excellently with ${student.cgpa} CGPA and ${student.attendance}% attendance. Keep encouraging this great work!`,
        type: "success",
        timestamp: new Date().toISOString(),
        read: false,
      })
    }

    return parentNotifications
  }

  const parentSpecificNotifications = generateParentNotifications(student)
  const allNotifications = [...parentSpecificNotifications, ...notifications.slice(0, 3)]

  const getNotificationIcon = (type: Notification["type"], title: string) => {
    if (title.toLowerCase().includes("attendance")) return Calendar
    if (title.toLowerCase().includes("fee")) return DollarSign
    if (title.toLowerCase().includes("assignment")) return FileText

    switch (type) {
      case "warning":
      case "error":
        return AlertTriangle
      default:
        return Bell
    }
  }

  const getNotificationColor = (type: Notification["type"]) => {
    switch (type) {
      case "error":
        return "bg-status-red/10 text-status-red border-status-red/20"
      case "warning":
        return "bg-status-yellow/10 text-status-yellow border-status-yellow/20"
      case "success":
        return "bg-status-green/10 text-status-green border-status-green/20"
      default:
        return "bg-primary/10 text-primary border-primary/20"
    }
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Bell className="h-5 w-5 text-primary" />
          <span>Important Notifications</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {allNotifications.map((notification) => {
            const Icon = getNotificationIcon(notification.type, notification.title)
            return (
              <div key={notification.id} className="p-4 rounded-xl border bg-card hover:bg-muted/30 transition-colors">
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-full ${getNotificationColor(notification.type)}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-foreground">{notification.title}</h4>
                      {!notification.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{notification.message}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">{formatDate(notification.timestamp)}</span>
                      <Badge variant="outline" className={`text-xs ${getNotificationColor(notification.type)}`}>
                        {notification.type.toUpperCase()}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {allNotifications.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
              <p>No new notifications at this time.</p>
              <p className="text-sm">We'll notify you of any important updates about {student.name}'s progress.</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
