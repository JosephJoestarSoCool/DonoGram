import { TopHeader } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Share, MessageCircle, MapPin, Calendar } from "lucide-react"

// Mock campaign data
const campaignData = {
  id: "1",
  title: "Build a School in Rural Kenya",
  organizationName: "Education for All",
  organizationAvatar: "/education-charity-logo.jpg",
  organizationVerified: true,
  images: [
    "/school-construction-in-kenya-children-learning.jpg",
    "/placeholder.svg?key=school2",
    "/placeholder.svg?key=school3",
  ],
  description: `Help us build a new school to provide quality education for 200+ children in rural Kenya. Every donation brings us closer to breaking the cycle of poverty through education.

Our mission is to ensure that every child, regardless of their background or location, has access to quality education. This new school will serve the Kibera community, where many children currently walk over 5 miles to reach the nearest educational facility.

The school will include:
• 8 fully equipped classrooms
• A library and computer lab
• Clean water and sanitation facilities
• Solar power for sustainable energy
• Playground and sports facilities

Your support will directly impact the lives of these children and their families, creating opportunities for a brighter future.`,
  raised: 45000,
  goal: 75000,
  donorCount: 234,
  daysLeft: 45,
  location: "Kibera, Kenya",
  category: "Education",
  createdAt: "2024-01-15",
  updates: [
    {
      id: "1",
      title: "Construction Progress Update",
      content: "Foundation work is now complete! Thanks to your generous donations, we've made significant progress.",
      date: "2024-02-01",
      image: "/placeholder.svg?key=update1",
    },
    {
      id: "2",
      title: "Community Meeting Success",
      content: "We held a successful community meeting with local leaders and parents to discuss the school project.",
      date: "2024-01-28",
      image: "/placeholder.svg?key=update2",
    },
  ],
}

export default function CampaignDetailPage() {
  const progressPercentage = Math.min((campaignData.raised / campaignData.goal) * 100, 100)

  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader title="Campaign" />

      <main className="max-w-md mx-auto">
        {/* Campaign Images */}
        <div className="relative">
          <img
            src={campaignData.images[0] || "/placeholder.svg"}
            alt={campaignData.title}
            className="w-full aspect-square object-cover"
          />

          {/* Action Buttons Overlay */}
          <div className="absolute top-4 right-4 flex gap-2">
            <Button size="sm" variant="secondary" className="bg-background/80 backdrop-blur-sm">
              <Heart className="w-4 h-4" />
            </Button>
            <Button size="sm" variant="secondary" className="bg-background/80 backdrop-blur-sm">
              <Share className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Campaign Header */}
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={campaignData.organizationAvatar || "/placeholder.svg"}
              alt={campaignData.organizationName}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-foreground">{campaignData.organizationName}</h3>
                {campaignData.organizationVerified && (
                  <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                    Verified
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  <span>{campaignData.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{campaignData.daysLeft} days left</span>
                </div>
              </div>
            </div>
          </div>

          <h1 className="text-xl font-bold text-foreground mb-3">{campaignData.title}</h1>

          {/* Progress Section */}
          <Card className="p-4 mb-4 border-border bg-card">
            <div className="flex justify-between items-center mb-2">
              <span className="text-lg font-bold text-card-foreground">${campaignData.raised.toLocaleString()}</span>
              <span className="text-sm text-muted-foreground">{progressPercentage.toFixed(0)}% funded</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3 mb-3">
              <div
                className="bg-primary h-3 rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-sm font-semibold text-card-foreground">${campaignData.goal.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Goal</div>
              </div>
              <div>
                <div className="text-sm font-semibold text-card-foreground">{campaignData.donorCount}</div>
                <div className="text-xs text-muted-foreground">Donors</div>
              </div>
              <div>
                <div className="text-sm font-semibold text-card-foreground">{campaignData.daysLeft}</div>
                <div className="text-xs text-muted-foreground">Days left</div>
              </div>
            </div>
          </Card>

          {/* Donate Button */}
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mb-6">Donate Now</Button>

          {/* Description */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-3">About this campaign</h2>
            <div className="text-sm text-muted-foreground whitespace-pre-line leading-relaxed">
              {campaignData.description}
            </div>
          </div>

          {/* Updates Section */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-3">Updates</h2>
            <div className="space-y-4">
              {campaignData.updates.map((update) => (
                <Card key={update.id} className="p-4 border-border bg-card">
                  <div className="flex gap-3">
                    <img
                      src={update.image || "/placeholder.svg"}
                      alt={update.title}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-card-foreground mb-1">{update.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{update.content}</p>
                      <span className="text-xs text-muted-foreground">{update.date}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Comments Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MessageCircle className="w-5 h-5 text-muted-foreground" />
              <h2 className="text-lg font-semibold text-foreground">Comments</h2>
            </div>
            <div className="text-center py-8">
              <p className="text-muted-foreground text-sm">Be the first to comment on this campaign</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
