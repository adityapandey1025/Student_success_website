"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { NotificationPanel } from "../notifications/notification-panel"
import { useNotifications } from "../notifications/notification-provider"
import type { User } from "@/lib/mock-data"
import { mockAuth } from "@/lib/auth"
import { Bell, LogOut, Mail, MessageSquare, Send, Inbox } from "lucide-react"

interface HeaderProps {
  user: User
  onLogout: () => void
}

export function Header({ user, onLogout }: HeaderProps) {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const [isMailOpen, setIsMailOpen] = useState(false)
  const router = useRouter()
  const { notifications, unreadCount, markAsRead, markAllAsRead, dismissNotification, sendReminder } =
    useNotifications()

  const handleLogout = async () => {
    await mockAuth.logout()
    onLogout()
  }

  const handleMailClick = () => {
    router.push("/notifications")
  }

  // Mock messages data
  const messages = [
    {
      id: 1,
      from: "Dr. Sarah Johnson",
      subject: "Assignment Feedback",
      message: "Great work on your Data Structures assignment! Your algorithm implementation was excellent.",
      time: "2 hours ago",
      read: false
    },
    {
      id: 2,
      from: "Placement Office",
      subject: "Google Campus Drive",
      message: "Google is conducting campus placement on Feb 15th. Register now to secure your spot!",
      time: "1 day ago",
      read: false
    },
    {
      id: 3,
      from: "Academic Office",
      subject: "Fee Payment Reminder",
      message: "Your semester fees are due. Please complete the payment to avoid any penalties.",
      time: "3 days ago",
      read: true
    }
  ]

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-background px-6">
      <div>
        <h1 className="text-xl font-semibold text-foreground">Welcome back, {user.name.split(" ")[0]}!</h1>
        <p className="text-sm text-muted-foreground capitalize">{user.role} Dashboard</p>
      </div>

      <div className="flex items-center space-x-4">
        {/* Mail Icon - Messages Dialog */}
        <Dialog open={isMailOpen} onOpenChange={setIsMailOpen}>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Mail className="h-5 w-5" />
              {messages.filter(m => !m.read).length > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-destructive text-destructive-foreground rounded-full text-xs flex items-center justify-center font-medium">
                  {messages.filter(m => !m.read).length > 9 ? "9+" : messages.filter(m => !m.read).length}
                </span>
              )}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                <Inbox className="h-5 w-5" />
                <span>Messages</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {messages.map((message) => (
                <div key={message.id} className={`p-3 rounded-lg border ${!message.read ? 'bg-blue-50 border-blue-200' : 'bg-gray-50'}`}>
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-sm">{message.from}</h4>
                    <span className="text-xs text-muted-foreground">{message.time}</span>
                  </div>
                  <h5 className="font-medium text-sm mb-1">{message.subject}</h5>
                  <p className="text-sm text-muted-foreground">{message.message}</p>
                  {!message.read && (
                    <div className="mt-2">
                      <Button size="sm" variant="outline" className="text-xs">
                        <Send className="h-3 w-3 mr-1" />
                        Reply
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-3 border-t">
              <Button variant="outline" size="sm" onClick={handleMailClick}>
                View All Messages
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Bell Icon - Quick Notification Panel */}
        <Popover open={isNotificationOpen} onOpenChange={setIsNotificationOpen}>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 bg-destructive text-destructive-foreground rounded-full text-xs flex items-center justify-center font-medium">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="end" sideOffset={8}>
            <NotificationPanel
              notifications={notifications}
              user={user}
              onMarkAsRead={markAsRead}
              onMarkAllAsRead={markAllAsRead}
              onDismiss={dismissNotification}
              onSendReminder={sendReminder}
            />
          </PopoverContent>
        </Popover>

        <Button variant="ghost" onClick={handleLogout} className="flex items-center space-x-2">
          <LogOut className="h-4 w-4" />
          <span>Logout</span>
        </Button>
      </div>
    </header>
  )
}
