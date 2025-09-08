"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface StatusCardProps {
  title: string
  value: string | number
  status: "green" | "yellow" | "red"
  icon: LucideIcon
  description?: string
  tip?: string
}

const statusColors = {
  green: "bg-status-green/10 text-status-green border-status-green/20",
  yellow: "bg-status-yellow/10 text-status-yellow border-status-yellow/20",
  red: "bg-status-red/10 text-status-red border-status-red/20",
}

const statusDots = {
  green: "bg-status-green",
  yellow: "bg-status-yellow",
  red: "bg-status-red",
}

export function StatusCard({ title, value, status, icon: Icon, description, tip }: StatusCardProps) {
  return (
    <Card className="rounded-2xl shadow-sm border-2 transition-all hover:shadow-md">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="flex items-center space-x-2">
          <div className={cn("w-3 h-3 rounded-full", statusDots[status])} />
          <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-foreground mb-1">{value}</div>
        {description && <p className="text-xs text-muted-foreground mb-2">{description}</p>}
        {tip && (
          <div className={cn("text-xs p-2 rounded-lg border", statusColors[status])}>
            <strong>Tip:</strong> {tip}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
