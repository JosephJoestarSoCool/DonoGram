"use client"

import { TopHeader } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { User, MoreHorizontal, Users, Calendar } from "lucide-react"
import { ProfileHighlights } from "@/components/profile-highlights"
import { ProfilePostsGrid } from "@/components/profile-posts-grid"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/contexts/auth-context"

// Mock data for profile highlights
const mockHighlights = [
  {
    id: "1",
    title: "Education",
    cover: "/school-construction-in-kenya-children-learning.jpg",
  },
  {
    id: "2",
    title: "Water",
    cover: "/water-well-construction-village-africa.jpg",
  },
  {
    id: "3",
    title: "Medical",
    cover: "/medical-supplies-hospital-emergency-aid.jpg",
  },
  {
    id: "4",
    title: "Food",
    cover: "/food-distribution-families-children-meals.jpg",
  },
]

// Mock data for profile posts
const mockPosts = [
  {
    id: "1",
    image: "/school-construction-in-kenya-children-learning.jpg",
    type: "donation" as const,
    likes: 45,
    comments: 12,
  },
  {
    id: "2",
    image: "/water-well-construction-village-africa.jpg",
    type: "donation" as const,
    likes: 32,
    comments: 8,
  },
  {
    id: "3",
    image: "/medical-supplies-hospital-emergency-aid.jpg",
    type: "donation" as const,
    likes: 67,
    comments: 23,
  },
  {
    id: "4",
    image: "/food-distribution-families-children-meals.jpg",
    type: "donation" as const,
    likes: 28,
    comments: 5,
  },
  {
    id: "5",
    image: "/endangered-animals-forest-conservation-wildlife.jpg",
    type: "donation" as const,
    likes: 89,
    comments: 34,
  },
  {
    id: "6",
    image: "/placeholder.svg?key=donation6",
    type: "donation" as const,
    likes: 15,
    comments: 3,
  },
]

const mockDonationHistory = [
  {
    id: "1",
    campaignTitle: "Build a School in Rural Kenya",
    organizationName: "Education for All",
    amount: 150,
    date: "2024-01-15",
    status: "completed",
    impact: "Helped fund 2 desks for the new classroom",
  },
  {
    id: "2",
    campaignTitle: "Clean Water Wells for 5 Villages",
    organizationName: "Clean Water Initiative",
    amount: 75,
    date: "2024-01-10",
    status: "completed",
    impact: "Provided clean water access for 3 families",
  },
  {
    id: "3",
    campaignTitle: "Emergency Medical Supplies",
    organizationName: "Medical Relief Fund",
    amount: 200,
    date: "2024-01-05",
    status: "completed",
    impact: "Funded medical supplies for 10 patients",
  },
  {
    id: "4",
    campaignTitle: "Feed 1000 Families This Month",
    organizationName: "Food Security Network",
    amount: 50,
    date: "2023-12-28",
    status: "completed",
    impact: "Provided meals for 2 families for a week",
  },
]

const mockFollowedCommunities = [
  {
    id: "1",
    name: "Education First",
    description: "Supporting schools worldwide",
    memberCount: 1250,
    avatar: "/education-charity-logo.jpg",
    isFollowing: true,
  },
  {
    id: "2",
    name: "Clean Water Initiative",
    description: "Bringing clean water to communities",
    memberCount: 890,
    avatar: "/water-charity-logo-blue.jpg",
    isFollowing: true,
  },
  {
    id: "3",
    name: "Medical Relief Network",
    description: "Emergency medical aid worldwide",
    memberCount: 2100,
    avatar: "/medical-charity-red-cross.jpg",
    isFollowing: true,
  },
  {
    id: "4",
    name: "Wildlife Conservation",
    description: "Protecting endangered species",
    memberCount: 1680,
    avatar: "/wildlife-conservation-panda-green.jpg",
    isFollowing: true,
  },
]

export default function ProfilePage() {
  const { user } = useAuth()

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background pb-20">
        <TopHeader title="Profile" />

        <main className="max-w-md mx-auto">
          {/* Profile Header */}
          <div className="px-4 py-6">
            <div className="flex items-start gap-4 mb-4">
              {/* Profile Picture */}
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-muted-foreground" />
              </div>

              {/* Profile Stats */}
              <div className="flex-1">
                <div className="flex justify-around text-center mb-3">
                  <div>
                    <div className="text-lg font-bold text-foreground">12</div>
                    <div className="text-xs text-muted-foreground">Posts</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-foreground">1.2K</div>
                    <div className="text-xs text-muted-foreground">Followers</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-foreground">345</div>
                    <div className="text-xs text-muted-foreground">Following</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 text-xs">
                    Edit Profile
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 border-border text-xs bg-transparent">
                    Share Profile
                  </Button>
                  <Button size="sm" variant="outline" className="px-2 border-border bg-transparent">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="mb-4">
              <h2 className="font-semibold text-foreground mb-1">{user?.name || "Alex Johnson"}</h2>
              <p className="text-sm text-muted-foreground mb-2">
                Passionate about making a difference through social giving 🌍
              </p>
              <p className="text-sm text-muted-foreground">💝 Total donated: $2,450</p>
              <p className="text-sm text-muted-foreground">🏆 Top supporter in Education & Water causes</p>
            </div>
          </div>

          {/* Highlights Section */}
          <ProfileHighlights highlights={mockHighlights} isOwnProfile={true} />

          <div className="px-4">
            <Tabs defaultValue="posts" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="posts">Posts</TabsTrigger>
                <TabsTrigger value="donations">Donations</TabsTrigger>
                <TabsTrigger value="communities">Communities</TabsTrigger>
              </TabsList>

              <TabsContent value="posts" className="mt-4">
                <ProfilePostsGrid posts={mockPosts} profileType="donor" />
              </TabsContent>

              <TabsContent value="donations" className="mt-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">Donation History</h3>
                    <Badge variant="secondary" className="text-xs">
                      {mockDonationHistory.length} donations
                    </Badge>
                  </div>

                  {mockDonationHistory.map((donation) => (
                    <Card key={donation.id} className="p-4 border-border bg-card">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="font-medium text-card-foreground text-sm mb-1">{donation.campaignTitle}</h4>
                          <p className="text-xs text-muted-foreground mb-2">{donation.organizationName}</p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-primary">${donation.amount}</div>
                          <div className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(donation.date).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="bg-muted/50 rounded-md p-2">
                        <p className="text-xs text-muted-foreground">
                          <strong>Impact:</strong> {donation.impact}
                        </p>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="communities" className="mt-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-foreground">Followed Communities</h3>
                    <Badge variant="secondary" className="text-xs">
                      {mockFollowedCommunities.length} following
                    </Badge>
                  </div>

                  {mockFollowedCommunities.map((community) => (
                    <Card key={community.id} className="p-4 border-border bg-card">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden">
                          <img
                            src={community.avatar || "/placeholder.svg"}
                            alt={community.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-card-foreground text-sm">{community.name}</h4>
                          <p className="text-xs text-muted-foreground mb-1">{community.description}</p>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Users className="w-3 h-3" />
                            {community.memberCount.toLocaleString()} members
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="text-xs bg-transparent">
                          Following
                        </Button>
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
