"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "@/components/auth/login-form"
import type { User } from "@/lib/mock-data"
import { mockAuth } from "@/lib/auth"

export default function Home() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is already logged in
    const currentUser = mockAuth.getCurrentUser()
    if (currentUser) {
      // Redirect to dashboard if already logged in
      router.push("/dashboard")
    } else {
      setUser(null)
      setIsLoading(false)
    }
  }, [router])

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser)
    // Redirect to dashboard after login
    router.push("/dashboard")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    )
  }

  return <LoginForm onLogin={handleLogin} />
}
