"use client"

import { TopHeader } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { MapPin, Globe, Calendar, MoreHorizontal, TrendingUp, Plus, Clock, CheckCircle } from "lucide-react"
import { ProfileHighlights } from "@/components/profile-highlights"
import { ProfilePostsGrid } from "@/components/profile-posts-grid"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/contexts/auth-context"

// Mock data for organization highlights
const orgHighlights = [
  {
    id: "1",
    title: "Projects",
    cover: "/school-construction-in-kenya-children-learning.jpg",
  },
  {
    id: "2",
    title: "Impact",
    cover: "/water-well-construction-village-africa.jpg",
  },
  {
    id: "3",
    title: "Team",
    cover: "/placeholder.svg?key=team",
  },
  {
    id: "4",
    title: "Events",
    cover: "/placeholder.svg?key=events",
  },
]

// Mock data for organization posts
const orgPosts = [
  {
    id: "1",
    image: "/school-construction-in-kenya-children-learning.jpg",
    type: "campaign" as const,
    likes: 234,
    comments: 45,
  },
  {
    id: "2",
    image: "/water-well-construction-village-africa.jpg",
    type: "update" as const,
    likes: 156,
    comments: 28,
  },
  {
    id: "3",
    image: "/medical-supplies-hospital-emergency-aid.jpg",
    type: "campaign" as const,
    likes: 445,
    comments: 67,
  },
  {
    id: "4",
    image: "/food-distribution-families-children-meals.jpg",
    type: "update" as const,
    likes: 89,
    comments: 12,
  },
  {
    id: "5",
    image: "/endangered-animals-forest-conservation-wildlife.jpg",
    type: "campaign" as const,
    likes: 678,
    comments: 123,
  },
  {
    id: "6",
    image: "/placeholder.svg?key=org6",
    type: "update" as const,
    likes: 234,
    comments: 34,
  },
]

const mockActiveCampaigns = [
  {
    id: "1",
    title: "Build a School in Rural Kenya",
    description: "Help us build a new school to provide quality education for 200+ children",
    raised: 45000,
    goal: 75000,
    donorCount: 234,
    daysLeft: 15,
    status: "active",
    image: "/school-construction-in-kenya-children-learning.jpg",
  },
  {
    id: "2",
    title: "Emergency Medical Supplies",
    description: "Urgent need for medical supplies and equipment for disaster relief",
    raised: 67800,
    goal: 100000,
    donorCount: 445,
    daysLeft: 8,
    status: "active",
    image: "/medical-supplies-hospital-emergency-aid.jpg",
  },
  {
    id: "3",
    title: "Clean Water Project Phase 2",
    description: "Expanding clean water access to 3 additional villages",
    raised: 12500,
    goal: 50000,
    donorCount: 89,
    daysLeft: 45,
    status: "active",
    image: "/water-well-construction-village-africa.jpg",
  },
]

const mockImpactStories = [
  {
    id: "1",
    title: "School Construction Complete!",
    description:
      "Thanks to your support, we've completed the new school building in Kibera. 200 children now have access to quality education.",
    image: "/school-construction-in-kenya-children-learning.jpg",
    date: "2024-01-20",
    type: "milestone",
    metrics: {
      beneficiaries: 200,
      metric: "children educated",
    },
  },
  {
    id: "2",
    title: "Water Well Operational",
    description:
      "The new water well is now providing clean water to over 500 families in the village. Clean water access has improved health outcomes significantly.",
    image: "/water-well-construction-village-africa.jpg",
    date: "2024-01-15",
    type: "impact",
    metrics: {
      beneficiaries: 500,
      metric: "families served",
    },
  },
  {
    id: "3",
    title: "Medical Supplies Delivered",
    description:
      "Emergency medical supplies have reached the disaster zone. Our team has treated over 150 patients in the first week.",
    image: "/medical-supplies-hospital-emergency-aid.jpg",
    date: "2024-01-10",
    type: "update",
    metrics: {
      beneficiaries: 150,
      metric: "patients treated",
    },
  },
  {
    id: "4",
    title: "Monthly Food Distribution",
    description:
      "This month we distributed nutritious meals to 1,200 families. Your continued support makes this possible every month.",
    image: "/food-distribution-families-children-meals.jpg",
    date: "2024-01-05",
    type: "update",
    metrics: {
      beneficiaries: 1200,
      metric: "families fed",
    },
  },
]

export default function OrganizationProfilePage() {
  const { user } = useAuth()
  const isOwnProfile = user?.role === "organization" // Check if viewing own profile

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background pb-20">
        <TopHeader title="Organization" />

        <main className="max-w-md mx-auto">
          {/* Profile Header */}
          <div className="px-4 py-6">
            <div className="flex items-start gap-4 mb-4">
              {/* Organization Logo */}
              <div className="w-20 h-20 rounded-full overflow-hidden">
                <img src="/education-charity-logo.jpg" alt="Education for All" className="w-full h-full object-cover" />
              </div>

              {/* Profile Stats */}
              <div className="flex-1">
                <div className="flex justify-around text-center mb-3">
                  <div>
                    <div className="text-lg font-bold text-foreground">24</div>
                    <div className="text-xs text-muted-foreground">Campaigns</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-foreground">15.2K</div>
                    <div className="text-xs text-muted-foreground">Followers</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-foreground">$2.5M</div>
                    <div className="text-xs text-muted-foreground">Raised</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  {isOwnProfile ? (
                    <>
                      <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-xs">
                        <Plus className="w-3 h-3 mr-1" />
                        New Campaign
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 border-border text-xs bg-transparent">
                        Edit Profile
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-xs">
                        Follow
                      </Button>
                      <Button size="sm" variant="outline" className="flex-1 border-border text-xs bg-transparent">
                        Message
                      </Button>
                    </>
                  )}
                  <Button size="sm" variant="outline" className="px-2 border-border bg-transparent">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Organization Info */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="font-semibold text-foreground">Education for All</h2>
                <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                  Verified
                </Badge>
              </div>

              <p className="text-sm text-muted-foreground mb-3">
                Building schools and providing quality education to underserved communities worldwide. Together, we can
                break the cycle of poverty through education.
              </p>

              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Kenya, Tanzania, Uganda</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  <span>educationforall.org</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Founded in 2015</span>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights Section */}
          <ProfileHighlights highlights={orgHighlights} isOwnProfile={isOwnProfile} />

          <div className="px-4">
            <Tabs defaultValue="posts" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="posts">Posts</TabsTrigger>
                <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
                <TabsTrigger value="impact">Impact</TabsTrigger>
              </TabsList>

              <TabsContent value="posts" className="mt-4">
                <ProfilePostsGrid posts={orgPosts} profileType="organization" />
              </TabsContent>

              <TabsContent value="campaigns" className="mt-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">Active Campaigns</h3>
                    <Badge variant="secondary" className="text-xs">
                      {mockActiveCampaigns.length} active
                    </Badge>
                  </div>

                  {mockActiveCampaigns.map((campaign) => (
                    <Card key={campaign.id} className="p-4 border-border bg-card">
                      <div className="flex gap-3 mb-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden">
                          <img
                            src={campaign.image || "/placeholder.svg"}
                            alt={campaign.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-card-foreground text-sm mb-1">{campaign.title}</h4>
                          <p className="text-xs text-muted-foreground mb-2">{campaign.description}</p>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            {campaign.daysLeft} days left
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium text-foreground">
                            ${campaign.raised.toLocaleString()} / ${campaign.goal.toLocaleString()}
                          </span>
                        </div>
                        <Progress value={(campaign.raised / campaign.goal) * 100} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{Math.round((campaign.raised / campaign.goal) * 100)}% funded</span>
                          <span>{campaign.donorCount} donors</span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="impact" className="mt-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">Impact Stories</h3>
                    <Badge variant="secondary" className="text-xs">
                      {mockImpactStories.length} updates
                    </Badge>
                  </div>

                  {mockImpactStories.map((story) => (
                    <Card key={story.id} className="p-4 border-border bg-card">
                      <div className="flex gap-3 mb-3">
                        <div className="w-16 h-16 rounded-lg overflow-hidden">
                          <img
                            src={story.image || "/placeholder.svg"}
                            alt={story.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium text-card-foreground text-sm">{story.title}</h4>
                            {story.type === "milestone" && <CheckCircle className="w-4 h-4 text-green-500" />}
                          </div>
                          <div className="text-xs text-muted-foreground mb-2">
                            {new Date(story.date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-3">{story.description}</p>

                      <div className="bg-primary/5 rounded-md p-3">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-primary" />
                          <span className="text-sm font-medium text-primary">
                            {story.metrics.beneficiaries.toLocaleString()} {story.metrics.metric}
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
