"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Heart, Users, Building2, ArrowRight, Check } from "lucide-react"
import Link from "next/link"

export default function RoleSelectionPage() {
  const [selectedRole, setSelectedRole] = useState<"donor" | "organization" | null>(null)
  const router = useRouter()

  const handleContinue = () => {
    if (selectedRole) {
      router.push(`/auth/signup?role=${selectedRole}`)
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-7 h-7 text-primary-foreground fill-current" />
            </div>
            <h1 className="text-3xl font-bold text-foreground">DonoGram</h1>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Choose Your Role</h2>
          <p className="text-muted-foreground">How would you like to participate in our community?</p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Donor/Volunteer Card */}
          <Card
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedRole === "donor"
                ? "ring-2 ring-primary border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            }`}
            onClick={() => setSelectedRole("donor")}
          >
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="flex items-center justify-center gap-2">
                Donor/Volunteer
                {selectedRole === "donor" && <Check className="w-5 h-5 text-primary" />}
              </CardTitle>
              <CardDescription>Support causes and make donations</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Discover and support campaigns
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Track your donation history
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Follow organizations and causes
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Share your impact with friends
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Organization Card */}
          <Card
            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
              selectedRole === "organization"
                ? "ring-2 ring-secondary border-secondary bg-secondary/5"
                : "border-border hover:border-secondary/50"
            }`}
            onClick={() => setSelectedRole("organization")}
          >
            <CardHeader className="text-center pb-4">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-secondary" />
              </div>
              <CardTitle className="flex items-center justify-center gap-2">
                School/Charity
                {selectedRole === "organization" && <Check className="w-5 h-5 text-secondary" />}
              </CardTitle>
              <CardDescription>Create campaigns and receive donations</CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                  Create fundraising campaigns
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                  Share impact stories and updates
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                  Build a community of supporters
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                  Receive verification badge
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Continue Button */}
        <div className="text-center">
          <Button size="lg" onClick={handleContinue} disabled={!selectedRole} className="px-8 py-3 mb-4">
            Continue
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>

          <div className="text-sm text-muted-foreground">
            <span>Already have an account? </span>
            <Link href="/auth/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
