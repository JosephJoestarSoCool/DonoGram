"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Heart, Share, MapPin, Calendar } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface CampaignCardProps {
  id: string
  title: string
  organizationName: string
  organizationAvatar: string
  image: string
  description: string
  raised: number
  goal: number
  donorCount: number
  daysLeft: number
  location: string
  category: string
  isLiked?: boolean
  variant?: "compact" | "full"
}

export function CampaignCard({
  title,
  organizationName,
  organizationAvatar,
  image,
  description,
  raised,
  goal,
  donorCount,
  daysLeft,
  location,
  category,
  isLiked = false,
  variant = "full",
}: CampaignCardProps) {
  const [liked, setLiked] = useState(isLiked)
  const progressPercentage = Math.min((raised / goal) * 100, 100)

  if (variant === "compact") {
    return (
      <Card className="border-border bg-card overflow-hidden">
        <div className="flex gap-3 p-3">
          <img src={image || "/placeholder.svg"} alt={title} className="w-20 h-20 rounded-lg object-cover" />
          <div className="flex-1 min-w-0">
            <Badge variant="secondary" className="text-xs mb-1 bg-primary/10 text-primary">
              {category}
            </Badge>
            <h3 className="font-semibold text-card-foreground text-sm mb-1 truncate">{title}</h3>
            <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{description}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-card-foreground">${raised.toLocaleString()} raised</span>
              <span className="text-xs text-muted-foreground">{daysLeft}d left</span>
            </div>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="border-border bg-card overflow-hidden">
      {/* Campaign Image */}
      <div className="relative">
        <img src={image || "/placeholder.svg"} alt={title} className="w-full aspect-[4/3] object-cover" />
        <div className="absolute top-3 left-3">
          <Badge variant="secondary" className="bg-background/90 text-foreground">
            {category}
          </Badge>
        </div>
        <div className="absolute top-3 right-3 flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            className="bg-background/90 backdrop-blur-sm h-8 w-8 p-0"
            onClick={() => setLiked(!liked)}
          >
            <Heart className={cn("w-4 h-4", liked ? "fill-red-500 text-red-500" : "text-foreground")} />
          </Button>
          <Button size="sm" variant="secondary" className="bg-background/90 backdrop-blur-sm h-8 w-8 p-0">
            <Share className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Campaign Content */}
      <div className="p-4">
        {/* Organization Info */}
        <div className="flex items-center gap-2 mb-3">
          <img
            src={organizationAvatar || "/placeholder.svg"}
            alt={organizationName}
            className="w-6 h-6 rounded-full object-cover"
          />
          <span className="text-sm font-medium text-card-foreground">{organizationName}</span>
        </div>

        {/* Campaign Title & Description */}
        <h3 className="font-semibold text-card-foreground mb-2 line-clamp-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{description}</p>

        {/* Location & Time */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{daysLeft} days left</span>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-3">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium text-card-foreground">${raised.toLocaleString()} raised</span>
            <span className="text-xs text-muted-foreground">
              {progressPercentage.toFixed(0)}% of ${goal.toLocaleString()}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1">{donorCount} donors</p>
        </div>

        {/* Donate Button */}
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Donate Now</Button>
      </div>
    </Card>
  )
}
