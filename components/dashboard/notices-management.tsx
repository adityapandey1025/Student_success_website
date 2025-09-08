"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare, Send, Plus } from "lucide-react"

interface Notice {
  id: string
  title: string
  message: string
  type: "info" | "warning" | "urgent"
  audience: "all" | "students" | "parents"
  sentDate: string
  status: "draft" | "sent"
}

export function NoticesManagement() {
  const [notices, setNotices] = useState<Notice[]>([
    {
      id: "1",
      title: "Mid-term Exam Schedule",
      message:
        "Mid-term examinations will be conducted from Feb 15-25, 2024. Please check the detailed schedule on the portal.",
      type: "info",
      audience: "all",
      sentDate: "2024-01-23T10:00:00Z",
      status: "sent",
    },
    {
      id: "2",
      title: "Fee Payment Deadline",
      message: "Semester fees must be paid by January 31st, 2024. Late payments will incur penalties.",
      type: "warning",
      audience: "students",
      sentDate: "2024-01-22T14:30:00Z",
      status: "sent",
    },
  ])

  const [isCreating, setIsCreating] = useState(false)
  const [newNotice, setNewNotice] = useState({
    title: "",
    message: "",
    type: "info" as Notice["type"],
    audience: "all" as Notice["audience"],
  })

  const handleCreateNotice = () => {
    if (!newNotice.title || !newNotice.message) return

    const notice: Notice = {
      id: Date.now().toString(),
      ...newNotice,
      sentDate: new Date().toISOString(),
      status: "sent",
    }

    setNotices([notice, ...notices])
    setNewNotice({ title: "", message: "", type: "info", audience: "all" })
    setIsCreating(false)
  }

  const getTypeColor = (type: Notice["type"]) => {
    switch (type) {
      case "info":
        return "bg-primary/10 text-primary border-primary/20"
      case "warning":
        return "bg-status-yellow/10 text-status-yellow border-status-yellow/20"
      case "urgent":
        return "bg-status-red/10 text-status-red border-status-red/20"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <MessageSquare className="h-5 w-5 text-primary" />
            <span>Notices Management</span>
          </CardTitle>
          <Button onClick={() => setIsCreating(true)} className="flex items-center space-x-2 rounded-xl" size="sm">
            <Plus className="h-4 w-4" />
            <span>New Notice</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Create Notice Form */}
        {isCreating && (
          <div className="p-4 rounded-xl border bg-muted/30 mb-6">
            <h4 className="font-medium text-foreground mb-4">Create New Notice</h4>
            <div className="space-y-4">
              <Input
                placeholder="Notice title..."
                value={newNotice.title}
                onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
                className="rounded-xl"
              />
              <Textarea
                placeholder="Notice message..."
                value={newNotice.message}
                onChange={(e) => setNewNotice({ ...newNotice, message: e.target.value })}
                className="rounded-xl min-h-24"
              />
              <div className="flex gap-4">
                <Select
                  value={newNotice.type}
                  onValueChange={(value: Notice["type"]) => setNewNotice({ ...newNotice, type: value })}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="info">Info</SelectItem>
                    <SelectItem value="warning">Warning</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
                <Select
                  value={newNotice.audience}
                  onValueChange={(value: Notice["audience"]) => setNewNotice({ ...newNotice, audience: value })}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Audience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="students">Students</SelectItem>
                    <SelectItem value="parents">Parents</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCreateNotice} className="rounded-xl">
                  <Send className="h-4 w-4 mr-2" />
                  Send Notice
                </Button>
                <Button variant="outline" onClick={() => setIsCreating(false)} className="rounded-xl">
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Notices List */}
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Recent Notices</h4>
          {notices.map((notice) => (
            <div key={notice.id} className="p-4 rounded-xl border bg-card">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h5 className="font-medium text-foreground">{notice.title}</h5>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{notice.message}</p>
                </div>
                <div className="flex flex-col items-end space-y-2 ml-4">
                  <Badge className={getTypeColor(notice.type)} variant="outline">
                    {notice.type.toUpperCase()}
                  </Badge>
                  <Badge variant="secondary" className="text-xs capitalize">
                    {notice.audience}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Sent: {formatDate(notice.sentDate)}</span>
                <Badge variant="outline" className="text-xs">
                  {notice.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
