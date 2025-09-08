"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Heart, Users, Target, ArrowRight } from "lucide-react"
import Link from "next/link"
import { AuthGuard } from "@/components/auth-guard"

export default function LandingPage() {
  return (
    <AuthGuard requireAuth={false}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground fill-current" />
              </div>
              <h1 className="text-xl font-bold text-foreground">DonoGram</h1>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/auth/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-16 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Social Giving,
              <span className="text-primary"> Amplified</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Connect with causes that matter. Share your impact. Build a community of changemakers through the power of
              social donation.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link href="/auth/signup">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3">
                  Start Donating
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/auth/signup">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10 px-8 py-3 bg-transparent"
                >
                  Explore Campaigns
                </Button>
              </Link>
            </div>

            {/* Hero Image Placeholder */}
            <div className="relative">
              <img
                src="/social-donation-app-interface-mockup-showing-feed-.jpg"
                alt="DonoGram app interface showing donation campaigns"
                className="mx-auto rounded-lg shadow-2xl border border-border"
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-muted/30 py-16">
          <div className="container mx-auto px-4">
            <h3 className="text-3xl font-bold text-center text-foreground mb-12">Why Choose DonoGram?</h3>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card className="p-6 text-center border-border bg-card hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-xl font-semibold text-card-foreground mb-3">Social Impact</h4>
                <p className="text-muted-foreground text-pretty">
                  Share your donations, inspire others, and create a ripple effect of positive change in your community.
                </p>
              </Card>

              <Card className="p-6 text-center border-border bg-card hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <h4 className="text-xl font-semibold text-card-foreground mb-3">Community Driven</h4>
                <p className="text-muted-foreground text-pretty">
                  Connect with like-minded donors, follow your favorite charities, and discover new causes through your
                  network.
                </p>
              </Card>

              <Card className="p-6 text-center border-border bg-card hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Target className="w-6 h-6 text-accent" />
                </div>
                <h4 className="text-xl font-semibold text-card-foreground mb-3">Transparent Goals</h4>
                <p className="text-muted-foreground text-pretty">
                  Track campaign progress in real-time, see exactly how your donations are making a difference.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">$2.5M+</div>
                <div className="text-muted-foreground">Donated</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">15K+</div>
                <div className="text-muted-foreground">Active Donors</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Campaigns</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">50+</div>
                <div className="text-muted-foreground">Countries</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Ready to Make a Difference?</h3>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join thousands of changemakers who are using DonoGram to amplify their impact and inspire others.
            </p>
            <Link href="/auth/signup">
              <Button
                size="lg"
                variant="secondary"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-3"
              >
                Join DonoGram Today
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border bg-card/50 py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center gap-2 mb-4 md:mb-0">
                <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                  <Heart className="w-4 h-4 text-primary-foreground fill-current" />
                </div>
                <span className="font-semibold text-foreground">DonoGram</span>
              </div>
              <div className="text-sm text-muted-foreground">
                © 2024 DonoGram. Making social giving accessible to everyone.
              </div>
            </div>
          </div>
        </footer>
      </div>
    </AuthGuard>
  )
}
