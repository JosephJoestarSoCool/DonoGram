"use client"
import { CampaignPost } from "@/components/campaign-post"
import { StoriesBar } from "@/components/stories-bar"
import { AuthGuard } from "@/components/auth-guard"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Plus, Filter } from "lucide-react"

// Mock data for campaign posts
const mockCampaigns = [
  {
    id: "1",
    organizationName: "Education for All",
    organizationAvatar: "/education-charity-logo.jpg",
    campaignTitle: "Build a School in Rural Kenya",
    campaignImage: "/school-construction-in-kenya-children-learning.jpg",
    description:
      "Help us build a new school to provide quality education for 200+ children in rural Kenya. Every donation brings us closer to breaking the cycle of poverty through education.",
    raised: 45000,
    goal: 75000,
    donorCount: 234,
    timeAgo: "2 hours ago",
    isLiked: false,
  },
  {
    id: "2",
    organizationName: "Clean Water Initiative",
    organizationAvatar: "/water-charity-logo-blue.jpg",
    campaignTitle: "Clean Water Wells for 5 Villages",
    campaignImage: "/water-well-construction-village-africa.jpg",
    description:
      "Bringing clean, safe drinking water to 5 remote villages. Your support will provide sustainable water access for over 1,000 families.",
    raised: 28500,
    goal: 50000,
    donorCount: 156,
    timeAgo: "4 hours ago",
    isLiked: true,
  },
  {
    id: "3",
    organizationName: "Medical Relief Fund",
    organizationAvatar: "/medical-charity-red-cross.jpg",
    campaignTitle: "Emergency Medical Supplies",
    campaignImage: "/medical-supplies-hospital-emergency-aid.jpg",
    description:
      "Urgent need for medical supplies and equipment for disaster relief. Help us save lives by providing essential medical care to those in need.",
    raised: 67800,
    goal: 100000,
    donorCount: 445,
    timeAgo: "6 hours ago",
    isLiked: false,
  },
  {
    id: "4",
    organizationName: "Food Security Network",
    organizationAvatar: "/food-charity-green-leaf.jpg",
    campaignTitle: "Feed 1000 Families This Month",
    campaignImage: "/food-distribution-families-children-meals.jpg",
    description:
      "Combat hunger in our local community by providing nutritious meals to families in need. Together, we can ensure no one goes to bed hungry.",
    raised: 12300,
    goal: 25000,
    donorCount: 89,
    timeAgo: "8 hours ago",
    isLiked: true,
  },
  {
    id: "5",
    organizationName: "Wildlife Conservation",
    organizationAvatar: "/wildlife-conservation-panda-green.jpg",
    campaignTitle: "Protect Endangered Species Habitat",
    campaignImage: "/endangered-animals-forest-conservation-wildlife.jpg",
    description:
      "Preserve critical habitat for endangered species. Your donation helps protect biodiversity and ensures future generations can enjoy our planet's wildlife.",
    raised: 89200,
    goal: 150000,
    donorCount: 678,
    timeAgo: "12 hours ago",
    isLiked: false,
  },
]

const mockStories = [
  {
    id: "1",
    organizationName: "Education for All",
    avatar: "/education-charity-logo.jpg",
    hasNewStory: true,
    isViewed: false,
    storyType: "impact" as const,
    impactUpdate: "Goal Reached! School construction completed",
  },
  {
    id: "2",
    organizationName: "Clean Water Initiative",
    avatar: "/water-charity-logo-blue.jpg",
    hasNewStory: true,
    isViewed: false,
    storyType: "milestone" as const,
    impactUpdate: "500 families now have clean water access",
  },
  {
    id: "3",
    organizationName: "Medical Relief Fund",
    avatar: "/medical-charity-red-cross.jpg",
    hasNewStory: true,
    isViewed: true,
    storyType: "reward" as const,
    impactUpdate: "Donor rewards distributed to supporters",
  },
  {
    id: "4",
    organizationName: "Food Security Network",
    avatar: "/food-charity-green-leaf.jpg",
    hasNewStory: false,
    isViewed: false,
    storyType: "update" as const,
    impactUpdate: "",
  },
  {
    id: "5",
    organizationName: "Wildlife Conservation",
    avatar: "/wildlife-conservation-panda-green.jpg",
    hasNewStory: true,
    isViewed: false,
    storyType: "impact" as const,
    impactUpdate: "75% funding milestone reached!",
  },
  {
    id: "6",
    organizationName: "Disaster Relief",
    avatar: "/placeholder.svg?key=disaster",
    hasNewStory: true,
    isViewed: false,
    storyType: "urgent" as const,
    impactUpdate: "Emergency response activated",
  },
  {
    id: "7",
    organizationName: "Children's Fund",
    avatar: "/placeholder.svg?key=children",
    hasNewStory: false,
    isViewed: true,
    storyType: "update" as const,
    impactUpdate: "",
  },
]

export default function FeedPage() {
  const { user } = useAuth()

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background pb-20">
        <div className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
          <div className="flex items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-primary-foreground fill-current" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-foreground">DonoGram</h1>
            </div>

            <div className="flex items-center gap-2">
              {user?.role === "organization" && (
                <Button size="sm" variant="ghost" className="p-2">
                  <Plus className="w-5 h-5" />
                </Button>
              )}
              <Button size="sm" variant="ghost" className="p-2">
                <Filter className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        <StoriesBar stories={mockStories} />

        <main className="max-w-md mx-auto">
          {user?.role === "donor" && (
            <div className="px-4 py-3 bg-muted/30 border-b border-border">
              <p className="text-sm text-muted-foreground text-center">
                Discover campaigns from verified organizations and track your impact
              </p>
            </div>
          )}

          {user?.role === "organization" && (
            <div className="px-4 py-3 bg-primary/5 border-b border-border">
              <p className="text-sm text-muted-foreground text-center">
                Share your campaigns and connect with supporters in your community
              </p>
            </div>
          )}

          <div className="space-y-0">
            {mockCampaigns.map((campaign) => (
              <CampaignPost key={campaign.id} {...campaign} />
            ))}
          </div>

          {/* Load More Indicator */}
          <div className="text-center py-8">
            <p className="text-muted-foreground text-sm">Loading more campaigns...</p>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
