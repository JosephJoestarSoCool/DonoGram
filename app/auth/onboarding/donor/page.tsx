"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Users, Target, TrendingUp, ArrowRight } from "lucide-react"
import { useAuth } from "@/contexts/auth-context"

export default function DonorOnboardingPage() {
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
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-10 h-10 text-primary fill-current" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome to DonoGram, {user?.name}!</h1>
          <p className="text-lg text-muted-foreground">
            You're all set to start making a difference through social giving
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="p-6 border-border bg-card">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Discover Campaigns</h3>
            <p className="text-sm text-muted-foreground">
              Browse and support causes that matter to you from verified organizations
            </p>
          </Card>

          <Card className="p-6 border-border bg-card">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Track Your Impact</h3>
            <p className="text-sm text-muted-foreground">
              See how your donations are making a real difference in the world
            </p>
          </Card>

          <Card className="p-6 border-border bg-card">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Share Your Story</h3>
            <p className="text-sm text-muted-foreground">
              Inspire others by sharing your giving journey and favorite causes
            </p>
          </Card>

          <Card className="p-6 border-border bg-card">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-card-foreground mb-2">Join Communities</h3>
            <p className="text-sm text-muted-foreground">
              Connect with like-minded donors and follow your favorite organizations
            </p>
          </Card>
        </div>

        {/* CTA */}
        <Button size="lg" onClick={handleGetStarted} className="px-8 py-3">
          Start Exploring Campaigns
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
