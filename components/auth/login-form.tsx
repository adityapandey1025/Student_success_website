"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { mockAuth, mockCredentials } from "@/lib/auth"
import type { User } from "@/lib/mock-data"

interface LoginFormProps {
  onLogin: (user: User) => void
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleQuickLogin = (role: "student" | "teacher" | "parent") => {
    const credentials = mockCredentials[role]
    setEmail(credentials.email)
    setPassword(credentials.password)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      const user = await mockAuth.login(email, password)
      
      if (user) {
        onLogin(user)
      } else {
        setError("Invalid credentials. Please try the quick login options.")
      }
    } catch (err) {
      setError("Login failed. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 p-4">
      <Card className="w-full max-w-md rounded-2xl shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-primary">Student Success Platform</CardTitle>
          <CardDescription>Sign in to access your dashboard</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
            </div>
            {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-lg">{error}</div>}
            <Button type="submit" className="w-full rounded-xl" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="space-y-3">
            <div className="text-sm text-muted-foreground text-center">Quick Login (Demo)</div>
            <div className="grid gap-2">
              <Button variant="outline" onClick={() => handleQuickLogin("student")} className="w-full rounded-xl">
                Login as Student
              </Button>
              <Button variant="outline" onClick={() => handleQuickLogin("teacher")} className="w-full rounded-xl">
                Login as Teacher
              </Button>
              <Button variant="outline" onClick={() => handleQuickLogin("parent")} className="w-full rounded-xl">
                Login as Parent
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
