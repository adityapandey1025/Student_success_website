"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface ParentStatusCardProps {
  title: string
  value: string | number
  status: "green" | "yellow" | "red"
  icon: LucideIcon
  statusText: string
  actionText: string
  description?: string
}

const statusColors = {
  green: "bg-status-green/10 text-status-green border-status-green/20",
  yellow: "bg-status-yellow/10 text-status-yellow border-status-yellow/20",
  red: "bg-status-red/10 text-status-red border-status-red/20",
}

const statusLabels = {
  green: "Good",
  yellow: "Needs Attention",
  red: "Critical",
}

const statusDots = {
  green: "bg-status-green",
  yellow: "bg-status-yellow",
  red: "bg-status-red",
}

export function ParentStatusCard({
  title,
  value,
  status,
  icon: Icon,
  statusText,
  actionText,
  description,
}: ParentStatusCardProps) {
  return (
    <Card className="rounded-2xl shadow-sm border-2 transition-all hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
        <CardTitle className="text-base font-semibold text-foreground">{title}</CardTitle>
        <div className="flex items-center space-x-2">
          <div className={cn("w-3 h-3 rounded-full", statusDots[status])} />
          <Icon className="h-5 w-5 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-baseline space-x-2">
          <div className="text-3xl font-bold text-foreground">{value}</div>
          <div className={cn("text-sm font-medium px-2 py-1 rounded-full", statusColors[status])}>
            {statusLabels[status]}
          </div>
        </div>

        {description && <p className="text-sm text-muted-foreground">{description}</p>}

        <div className="space-y-2">
          <div className="text-sm text-foreground">
            <strong>Status:</strong> {statusText}
          </div>
          <div className={cn("text-sm p-3 rounded-xl border-l-4", statusColors[status])}>
            <strong>Action:</strong> {actionText}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
