"use client"

import type { User } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import {
  Calendar,
  FileText,
  GraduationCap,
  Home,
  MessageSquare,
  PieChart,
  Settings,
  Upload,
  Users,
  Bell,
  TrendingUp,
  Award,
  DollarSign,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface SidebarProps {
  user: User
}

const navigationItems = {
  student: [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Attendance", href: "/attendance", icon: Calendar },
    { name: "Assignments", href: "/assignments", icon: FileText },
    { name: "Placement Fit", href: "/placement", icon: Award },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "Settings", href: "/settings", icon: Settings },
  ],
  teacher: [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Students", href: "/students", icon: Users },
    { name: "Analytics", href: "/analytics", icon: PieChart },
    { name: "Upload Data", href: "/upload", icon: Upload },
    { name: "Notices", href: "/notices", icon: MessageSquare },
    { name: "ML Insights", href: "/ml-insights", icon: TrendingUp },
    { name: "Settings", href: "/settings", icon: Settings },
  ],
  parent: [
    { name: "Dashboard", href: "/dashboard", icon: Home },
    { name: "Child Progress", href: "/progress", icon: GraduationCap },
    { name: "Attendance", href: "/attendance", icon: Calendar },
    { name: "Fees", href: "/fees", icon: DollarSign },
    { name: "Notifications", href: "/notifications", icon: Bell },
    { name: "Settings", href: "/settings", icon: Settings },
  ],
}

export function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname()
  const items = navigationItems[user.role]

  return (
    <div className="flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border">
        <div className="flex items-center space-x-2">
          <GraduationCap className="h-8 w-8 text-sidebar-primary" />
          <div>
            <h2 className="text-lg font-semibold text-sidebar-foreground">EduSuccess</h2>
            <p className="text-xs text-sidebar-foreground/60 capitalize">{user.role} Portal</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {items.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <item.icon className="h-5 w-5" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-sidebar-primary flex items-center justify-center">
            <span className="text-sm font-medium text-sidebar-primary-foreground">{user.name.charAt(0)}</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">{user.name}</p>
            <p className="text-xs text-sidebar-foreground/60 truncate">{user.email}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
