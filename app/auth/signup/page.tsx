"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth, type UserRole } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Upload, Eye, EyeOff, ArrowLeft, Users, Building2 } from "lucide-react"
import Link from "next/link"

export default function SignupPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { signup, isLoading } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [name, setName] = useState("")
  const [role, setRole] = useState<UserRole>("donor")
  const [showPassword, setShowPassword] = useState(false)
  const [verificationDocs, setVerificationDocs] = useState<File[]>([])
  const [error, setError] = useState("")

  useEffect(() => {
    const roleParam = searchParams.get("role") as UserRole
    if (roleParam && (roleParam === "donor" || roleParam === "organization")) {
      setRole(roleParam)
    } else {
      router.push("/auth/role-selection")
    }
  }, [searchParams, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters")
      return
    }

    const result = await signup(email, password, name, role, verificationDocs)
    if (result.success) {
      if (role === "organization") {
        router.push("/auth/onboarding/organization")
      } else {
        router.push("/auth/onboarding/donor")
      }
    } else {
      setError(result.error || "Signup failed")
    }
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setVerificationDocs(Array.from(e.target.files))
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary-foreground fill-current" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">DonoGram</h1>
          </div>

          <div className="flex items-center justify-center gap-2 mb-4">
            <Link href="/auth/role-selection">
              <Button variant="ghost" size="sm" className="p-2">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              {role === "donor" ? (
                <Users className="w-5 h-5 text-primary" />
              ) : (
                <Building2 className="w-5 h-5 text-secondary" />
              )}
              <span className="text-sm font-medium">
                {role === "donor" ? "Donor/Volunteer" : "School/Charity"} Account
              </span>
            </div>
          </div>

          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            {role === "donor"
              ? "Join the community of changemakers"
              : "Start creating campaigns and receiving donations"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">{role === "donor" ? "Full Name" : "Organization Name"}</Label>
              <Input
                id="name"
                type="text"
                placeholder={role === "donor" ? "Enter your full name" : "Enter organization name"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {role === "organization" && (
              <div className="space-y-2">
                <Label htmlFor="verification">Verification Documents</Label>
                <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                  <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <Label htmlFor="verification" className="cursor-pointer">
                    <span className="text-sm text-muted-foreground">
                      Upload registration documents, tax-exempt status, etc.
                    </span>
                    <Input
                      id="verification"
                      type="file"
                      multiple
                      accept=".pdf,.doc,.docx,.jpg,.png"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </Label>
                  {verificationDocs.length > 0 && (
                    <div className="mt-2 text-xs text-muted-foreground">{verificationDocs.length} file(s) selected</div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Organizations require verification before creating campaigns
                </p>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            {error && <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">{error}</div>}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Creating account..." : "Create account"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Link href="/auth/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
