"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type UserRole = "donor" | "organization"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  isVerified?: boolean
  createdAt: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signup: (
    email: string,
    password: string,
    name: string,
    role: UserRole,
    verificationDocs?: File[],
  ) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session on mount
    const savedUser = localStorage.getItem("donogram_user")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        localStorage.removeItem("donogram_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock authentication - in real app, this would call your auth API
    const mockUser: User = {
      id: "1",
      email,
      name: email === "donor@test.com" ? "Alex Johnson" : "Education for All",
      role: email === "donor@test.com" ? "donor" : "organization",
      isVerified: email !== "donor@test.com",
      createdAt: new Date().toISOString(),
    }

    setUser(mockUser)
    localStorage.setItem("donogram_user", JSON.stringify(mockUser))
    setIsLoading(false)

    return { success: true }
  }

  const signup = async (email: string, password: string, name: string, role: UserRole, verificationDocs?: File[]) => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Mock user creation
    const newUser: User = {
      id: Date.now().toString(),
      email,
      name,
      role,
      isVerified: role === "donor", // Organizations need manual verification
      createdAt: new Date().toISOString(),
    }

    setUser(newUser)
    localStorage.setItem("donogram_user", JSON.stringify(newUser))
    setIsLoading(false)

    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("donogram_user")
  }

  return <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
