"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Share, MoreHorizontal } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

interface CampaignPostProps {
  id: string
  organizationName: string
  organizationAvatar: string
  campaignTitle: string
  campaignImage: string
  description: string
  raised: number
  goal: number
  donorCount: number
  timeAgo: string
  isLiked?: boolean
}

export function CampaignPost({
  organizationName,
  organizationAvatar,
  campaignTitle,
  campaignImage,
  description,
  raised,
  goal,
  donorCount,
  timeAgo,
  isLiked = false,
}: CampaignPostProps) {
  const [liked, setLiked] = useState(isLiked)
  const progressPercentage = Math.min((raised / goal) * 100, 100)

  return (
    <Card className="border-border bg-card mb-6 overflow-hidden">
      {/* Post Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img
            src={organizationAvatar || "/placeholder.svg"}
            alt={organizationName}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-card-foreground text-sm">{organizationName}</h3>
            <p className="text-xs text-muted-foreground">{timeAgo}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
      </div>

      {/* Campaign Image */}
      <div className="relative">
        <img
          src={campaignImage || "/placeholder.svg"}
          alt={campaignTitle}
          className="w-full aspect-square object-cover"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => setLiked(!liked)}>
            <Heart className={cn("w-6 h-6", liked ? "fill-red-500 text-red-500" : "text-foreground")} />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <MessageCircle className="w-6 h-6" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
            <Share className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-4">
        <div className="mb-3">
          <h4 className="font-semibold text-card-foreground mb-1">{campaignTitle}</h4>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-card-foreground">${raised.toLocaleString()} raised</span>
            <span className="text-sm text-muted-foreground">
              {progressPercentage.toFixed(0)}% of ${goal.toLocaleString()}
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-1">{donorCount} donors supporting this campaign</p>
        </div>

        {/* Donate Button */}
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Donate Now</Button>
      </div>
    </Card>
  )
}
