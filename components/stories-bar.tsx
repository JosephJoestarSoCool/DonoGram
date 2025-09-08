"use client"

import { useState } from "react"
import { Plus, Target, Award, AlertCircle, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/contexts/auth-context"
import { ImpactStoryViewer } from "./impact-story-viewer"

interface Story {
  id: string
  organizationName: string
  avatar: string
  hasNewStory: boolean
  isViewed: boolean
  storyType: "impact" | "milestone" | "reward" | "update" | "urgent"
  impactUpdate?: string
  fullStory?: {
    title: string
    description: string
    image: string
    metrics?: {
      value: number
      label: string
    }
    timestamp: string
    likes: number
    comments: number
    isLiked?: boolean
  }
}

interface StoriesBarProps {
  stories: Story[]
}

const mockImpactStories = [
  {
    id: "1",
    organizationName: "Education for All",
    organizationAvatar: "/education-charity-logo.jpg",
    title: "School Construction Complete!",
    description:
      "Thanks to your incredible support, we've completed the new school building in Kibera. 200 children now have access to quality education in a safe, modern facility.",
    image: "/school-construction-in-kenya-children-learning.jpg",
    storyType: "impact" as const,
    metrics: { value: 200, label: "children now have access to education" },
    timestamp: "2 hours ago",
    likes: 1250,
    comments: 89,
    isLiked: false,
  },
  {
    id: "2",
    organizationName: "Clean Water Initiative",
    organizationAvatar: "/water-charity-logo-blue.jpg",
    title: "500 Families Connected!",
    description:
      "Our new water well is now operational and providing clean, safe drinking water to over 500 families. This milestone brings us closer to our goal of universal water access.",
    image: "/water-well-construction-village-africa.jpg",
    storyType: "milestone" as const,
    metrics: { value: 500, label: "families now have clean water access" },
    timestamp: "4 hours ago",
    likes: 890,
    comments: 67,
    isLiked: true,
  },
  {
    id: "3",
    organizationName: "Medical Relief Fund",
    organizationAvatar: "/medical-charity-red-cross.jpg",
    title: "Donor Rewards Distributed",
    description:
      "We've sent thank you packages to all our supporters who contributed to the emergency medical supplies campaign. Your generosity saved lives.",
    image: "/medical-supplies-hospital-emergency-aid.jpg",
    storyType: "reward" as const,
    metrics: { value: 445, label: "donors received thank you packages" },
    timestamp: "6 hours ago",
    likes: 445,
    comments: 23,
    isLiked: false,
  },
  {
    id: "4",
    organizationName: "Wildlife Conservation",
    organizationAvatar: "/wildlife-conservation-panda-green.jpg",
    title: "75% Funding Milestone!",
    description:
      "We're thrilled to announce that we've reached 75% of our funding goal for the endangered species habitat protection project. Every donation counts!",
    image: "/endangered-animals-forest-conservation-wildlife.jpg",
    storyType: "milestone" as const,
    metrics: { value: 75, label: "percent of funding goal reached" },
    timestamp: "8 hours ago",
    likes: 678,
    comments: 45,
    isLiked: true,
  },
]

export function StoriesBar({ stories }: StoriesBarProps) {
  const { user } = useAuth()
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null)

  const getStoryTypeIndicator = (storyType: Story["storyType"]) => {
    switch (storyType) {
      case "impact":
        return { icon: Target, color: "bg-green-500" }
      case "milestone":
        return { icon: TrendingUp, color: "bg-blue-500" }
      case "reward":
        return { icon: Award, color: "bg-yellow-500" }
      case "urgent":
        return { icon: AlertCircle, color: "bg-red-500" }
      default:
        return { icon: null, color: "bg-primary" }
    }
  }

  const handleStoryClick = (storyIndex: number) => {
    const story = stories[storyIndex]
    if (story.hasNewStory) {
      setSelectedStoryIndex(storyIndex)
    }
  }

  return (
    <>
      <div className="bg-background border-b border-border py-4">
        <div className="flex gap-4 px-4 overflow-x-auto scrollbar-hide">
          {/* Add Your Story */}
          <div className="flex flex-col items-center gap-2 min-w-[70px]">
            <div className="relative">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center border-2 border-dashed border-muted-foreground/30">
                <Plus className="w-6 h-6 text-muted-foreground" />
              </div>
            </div>
            <span className="text-xs text-muted-foreground text-center font-medium">
              {user?.role === "organization" ? "Add Update" : "Your Story"}
            </span>
          </div>

          {/* Organization Stories */}
          {stories.map((story, index) => {
            const { icon: StoryIcon, color } = getStoryTypeIndicator(story.storyType)

            return (
              <div
                key={story.id}
                className="flex flex-col items-center gap-2 min-w-[70px] cursor-pointer"
                onClick={() => handleStoryClick(index)}
              >
                <div className="relative">
                  <div
                    className={cn(
                      "w-16 h-16 rounded-full p-0.5",
                      story.hasNewStory && !story.isViewed
                        ? "bg-gradient-to-tr from-primary via-secondary to-accent"
                        : "bg-muted",
                    )}
                  >
                    <img
                      src={story.avatar || "/placeholder.svg"}
                      alt={story.organizationName}
                      className="w-full h-full rounded-full object-cover border-2 border-background"
                    />
                  </div>

                  {/* Story type indicator for impact updates */}
                  {story.hasNewStory && !story.isViewed && StoryIcon && (
                    <div
                      className={cn(
                        "absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-background flex items-center justify-center",
                        color,
                      )}
                    >
                      <StoryIcon className="w-3 h-3 text-white" />
                    </div>
                  )}

                  {story.hasNewStory && !story.isViewed && !StoryIcon && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full border-2 border-background" />
                  )}
                </div>
                <span className="text-xs text-foreground text-center font-medium max-w-[70px] truncate">
                  {story.organizationName}
                </span>

                {/* Impact update preview */}
                {story.hasNewStory && story.impactUpdate && (
                  <span className="text-xs text-muted-foreground text-center max-w-[70px] truncate">
                    {story.impactUpdate}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {selectedStoryIndex !== null && (
        <ImpactStoryViewer
          stories={mockImpactStories}
          initialStoryIndex={selectedStoryIndex}
          onClose={() => setSelectedStoryIndex(null)}
        />
      )}
    </>
  )
}
