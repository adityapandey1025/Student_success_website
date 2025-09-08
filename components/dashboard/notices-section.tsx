"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Notification } from "@/lib/mock-data"
import { Bell, Calendar, AlertTriangle, Info } from "lucide-react"

interface NoticesSectionProps {
  notifications: Notification[]
}

const typeIcons = {
  info: Info,
  warning: AlertTriangle,
  error: AlertTriangle,
  success: Info,
}

const typeColors = {
  info: "bg-primary/10 text-primary border-primary/20",
  warning: "bg-status-yellow/10 text-status-yellow border-status-yellow/20",
  error: "bg-status-red/10 text-status-red border-status-red/20",
  success: "bg-status-green/10 text-status-green border-status-green/20",
}

export function NoticesSection({ notifications }: NoticesSectionProps) {
  const recentNotifications = notifications.slice(0, 5)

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
          <span>Recent Notices</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recentNotifications.map((notification) => {
            const Icon = typeIcons[notification.type]
            return (
              <div
                key={notification.id}
                className="flex items-start space-x-3 p-3 rounded-xl border bg-card hover:bg-muted/30 transition-colors"
              >
                <div className={`p-1 rounded-full ${typeColors[notification.type]}`}>
                  <Icon className="h-3 w-3" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-medium text-foreground truncate">{notification.title}</h4>
                    {!notification.read && <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-muted-foreground mb-2 leading-relaxed">{notification.message}</p>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-3 w-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{formatDate(notification.timestamp)}</span>
                    <Badge variant="outline" className="text-xs capitalize">
                      {notification.type}
                    </Badge>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
