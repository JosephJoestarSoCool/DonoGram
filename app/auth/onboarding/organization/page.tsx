"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, CheckCircle, Clock, Camera, Users, ArrowRight } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function OrganizationOnboardingPage() {
  const router = useRouter()
  const { user } = useAuth()

  const handleGetStarted = () => {
    router.push("/feed")
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl text-center">
        {/* Header */}
        <div className="mb-8">
          <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Building2 className="w-10 h-10 text-secondary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome to DonoGram, {user?.name}!</h1>
          <p className="text-lg text-muted-foreground">Your organization account is being reviewed for verification</p>
        </div>

        {/* Verification Status */}
        <Card className="mb-8 border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/20">
          <CardHeader>
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-5 h-5 text-amber-600" />
              <CardTitle className="text-amber-800 dark:text-amber-200">Verification Pending</CardTitle>
            </div>
            <CardDescription className="text-amber-700 dark:text-amber-300">
              We're reviewing your documents. This usually takes 1-2 business days.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* What's Next */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6 border-border bg-card">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Camera className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Create Campaigns</h3>
            <p className="text-sm text-muted-foreground">
              Once verified, you can create fundraising campaigns with photos and stories
            </p>
          </Card>

          <Card className="p-6 border-border bg-card">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Build Community</h3>
            <p className="text-sm text-muted-foreground">
              Share impact stories and updates to engage with your supporters
            </p>
          </Card>

          <Card className="p-6 border-border bg-card">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Get Verified Badge</h3>
            <p className="text-sm text-muted-foreground">
              Verified organizations get a badge that builds trust with donors
            </p>
          </Card>

          <Card className="p-6 border-border bg-card">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Receive Donations</h3>
            <p className="text-sm text-muted-foreground">
              Start receiving donations and track your fundraising progress
            </p>
          </Card>
        </div>

        {/* CTA */}
        <Button size="lg" onClick={handleGetStarted} className="px-8 py-3">
          Explore DonoGram
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
