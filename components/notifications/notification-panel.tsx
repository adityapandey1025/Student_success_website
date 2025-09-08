"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import type { Notification, User } from "@/lib/mock-data"
import { Bell, X, Check, Mail, MessageSquare, Calendar, AlertTriangle, Info } from "lucide-react"
import { cn } from "@/lib/utils"

interface NotificationPanelProps {
  notifications: Notification[]
  user: User
  onMarkAsRead: (id: string) => void
  onMarkAllAsRead: () => void
  onDismiss: (id: string) => void
  onSendReminder: (notification: Notification, method: "email" | "sms") => void
}

export function NotificationPanel({
  notifications,
  user,
  onMarkAsRead,
  onMarkAllAsRead,
  onDismiss,
  onSendReminder,
}: NotificationPanelProps) {
  const [selectedTab, setSelectedTab] = useState<"all" | "unread" | "important">("all")

  const getNotificationIcon = (type: Notification["type"], title: string) => {
    if (title.toLowerCase().includes("exam") || title.toLowerCase().includes("test")) return Calendar
    if (title.toLowerCase().includes("placement")) return Info

    switch (type) {
      case "warning":
      case "error":
        return AlertTriangle
      case "success":
        return Check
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

  const getPriorityLevel = (notification: Notification) => {
    if (notification.type === "error") return "high"
    if (notification.type === "warning") return "medium"
    return "low"
  }

  const filteredNotifications = notifications.filter((notification) => {
    switch (selectedTab) {
      case "unread":
        return !notification.read
      case "important":
        return getPriorityLevel(notification) === "high"
      default:
        return true
    }
  })

  const unreadCount = notifications.filter((n) => !n.read).length
  const importantCount = notifications.filter((n) => getPriorityLevel(n) === "high").length

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`
    if (diffInHours < 48) return "Yesterday"
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
  }

  return (
    <Card className="w-96 rounded-2xl shadow-lg border-2">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5 text-primary" />
            <span>Notifications</span>
          </CardTitle>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" onClick={onMarkAllAsRead} className="text-xs">
              Mark all read
            </Button>
          )}
        </div>

        {/* Notification Tabs */}
        <div className="flex space-x-1 bg-muted rounded-xl p-1">
          <Button
            variant={selectedTab === "all" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setSelectedTab("all")}
            className="flex-1 text-xs rounded-lg"
          >
            All ({notifications.length})
          </Button>
          <Button
            variant={selectedTab === "unread" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setSelectedTab("unread")}
            className="flex-1 text-xs rounded-lg"
          >
            Unread ({unreadCount})
          </Button>
          <Button
            variant={selectedTab === "important" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setSelectedTab("important")}
            className="flex-1 text-xs rounded-lg"
          >
            Important ({importantCount})
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <ScrollArea className="h-96">
          <div className="space-y-1 p-4">
            {filteredNotifications.map((notification, index) => {
              const Icon = getNotificationIcon(notification.type, notification.title)
              const isLast = index === filteredNotifications.length - 1

              return (
                <div key={notification.id}>
                  <div
                    className={cn(
                      "p-3 rounded-xl border transition-all hover:bg-muted/30",
                      !notification.read && "bg-primary/5 border-primary/20",
                    )}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={cn("p-1.5 rounded-full", getNotificationColor(notification.type))}>
                        <Icon className="h-3 w-3" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h4 className={cn("text-sm font-medium truncate", !notification.read && "text-foreground")}>
                            {notification.title}
                          </h4>
                          <div className="flex items-center space-x-1 ml-2">
                            {!notification.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => onDismiss(notification.id)}
                              className="h-6 w-6 p-0 hover:bg-destructive/10 hover:text-destructive"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>

                        <p className="text-xs text-muted-foreground leading-relaxed mb-2 line-clamp-2">
                          {notification.message}
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-muted-foreground">{formatDate(notification.timestamp)}</span>
                            <Badge variant="outline" className={cn("text-xs", getNotificationColor(notification.type))}>
                              {notification.type.toUpperCase()}
                            </Badge>
                          </div>

                          <div className="flex items-center space-x-1">
                            {!notification.read && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onMarkAsRead(notification.id)}
                                className="h-6 px-2 text-xs"
                              >
                                <Check className="h-3 w-3 mr-1" />
                                Read
                              </Button>
                            )}

                            {/* Reminder Actions */}
                            <div className="flex space-x-1">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onSendReminder(notification, "email")}
                                className="h-6 w-6 p-0"
                                title="Send email reminder"
                              >
                                <Mail className="h-3 w-3" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => onSendReminder(notification, "sms")}
                                className="h-6 w-6 p-0"
                                title="Send SMS reminder"
                              >
                                <MessageSquare className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {!isLast && <Separator className="my-1" />}
                </div>
              )
            })}

            {filteredNotifications.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                <p className="text-sm">No notifications found</p>
                <p className="text-xs">
                  {selectedTab === "unread" && "All caught up! No unread notifications."}
                  {selectedTab === "important" && "No important notifications at this time."}
                  {selectedTab === "all" && "You're all set! No notifications to show."}
                </p>
              </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
