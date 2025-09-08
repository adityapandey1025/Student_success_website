// Mock authentication system

import { type User, mockUsers } from "./mock-data"

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

// Mock authentication functions
export const mockAuth = {
  login: async (email: string, password: string): Promise<User | null> => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Find user by email (password is ignored for mock)
    const user = mockUsers.find((u) => u.email === email)
    
    if (user) {
      localStorage.setItem("auth-user", JSON.stringify(user))
      return user
    }
    return null
  },

  logout: async (): Promise<void> => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    localStorage.removeItem("auth-user")
  },

  getCurrentUser: (): User | null => {
    if (typeof window === "undefined") return null
    const stored = localStorage.getItem("auth-user")
    return stored ? JSON.parse(stored) : null
  },

  isAuthenticated: (): boolean => {
    return mockAuth.getCurrentUser() !== null
  },
}

// Mock credentials for testing
export const mockCredentials = {
  student: { email: "john@student.edu", password: "student123" },
  teacher: { email: "sarah@teacher.edu", password: "teacher123" },
  parent: { email: "mary@parent.com", password: "parent123" },
}
