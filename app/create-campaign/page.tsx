import { TopHeader } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Camera, MapPin, Calendar } from "lucide-react"

export default function CreateCampaignPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopHeader title="Create Campaign" />

      <main className="max-w-md mx-auto p-4">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground mb-2">Create New Campaign</h1>
          <p className="text-muted-foreground">Share your cause and start making a difference</p>
        </div>

        <form className="space-y-6">
          {/* Campaign Images */}
          <Card className="p-4 border-border bg-card">
            <label className="text-sm font-medium text-card-foreground mb-3 block">Campaign Photos</label>
            <div className="grid grid-cols-3 gap-2">
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-muted-foreground/30">
                <Camera className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-muted-foreground/30">
                <Camera className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="aspect-square bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-muted-foreground/30">
                <Camera className="w-8 h-8 text-muted-foreground" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Add up to 5 photos to showcase your campaign</p>
          </Card>

          {/* Basic Information */}
          <Card className="p-4 border-border bg-card">
            <h2 className="text-lg font-semibold text-card-foreground mb-4">Basic Information</h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-card-foreground mb-2 block">Campaign Title</label>
                <Input placeholder="Give your campaign a clear, compelling title" className="bg-input border-border" />
              </div>

              <div>
                <label className="text-sm font-medium text-card-foreground mb-2 block">Category</label>
                <select className="w-full p-3 bg-input border border-border rounded-lg text-foreground">
                  <option>Select a category</option>
                  <option>Education</option>
                  <option>Healthcare</option>
                  <option>Environment</option>
                  <option>Community</option>
                  <option>Emergency Relief</option>
                  <option>Animals</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-card-foreground mb-2 block">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input placeholder="Where is this campaign located?" className="pl-10 bg-input border-border" />
                </div>
              </div>
            </div>
          </Card>

          {/* Funding Goal */}
          <Card className="p-4 border-border bg-card">
            <h2 className="text-lg font-semibold text-card-foreground mb-4">Funding Goal</h2>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-card-foreground mb-2 block">Target Amount</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">$</span>
                  <Input type="number" placeholder="0.00" className="pl-8 bg-input border-border" />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-card-foreground mb-2 block">Campaign Duration</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <select className="w-full pl-10 p-3 bg-input border border-border rounded-lg text-foreground">
                    <option>30 days</option>
                    <option>60 days</option>
                    <option>90 days</option>
                    <option>Custom duration</option>
                  </select>
                </div>
              </div>
            </div>
          </Card>

          {/* Campaign Story */}
          <Card className="p-4 border-border bg-card">
            <h2 className="text-lg font-semibold text-card-foreground mb-4">Tell Your Story</h2>

            <div>
              <label className="text-sm font-medium text-card-foreground mb-2 block">Campaign Description</label>
              <Textarea
                placeholder="Describe your campaign, why it matters, and how donations will be used..."
                rows={6}
                className="bg-input border-border resize-none"
              />
              <p className="text-xs text-muted-foreground mt-2">
                Be specific about your goals and how funds will be used. This builds trust with donors.
              </p>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" className="flex-1 border-border bg-transparent">
              Save Draft
            </Button>
            <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">Launch Campaign</Button>
          </div>
        </form>
      </main>
    </div>
  )
}
