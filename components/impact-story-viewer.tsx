"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Share,
  Target,
  Award,
  AlertCircle,
  TrendingUp,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ImpactStory {
  id: string
  organizationName: string
  organizationAvatar: string
  title: string
  description: string
  image: string
  storyType: "impact" | "milestone" | "reward" | "update" | "urgent"
  metrics?: {
    value: number
    label: string
  }
  timestamp: string
  isLiked?: boolean
  likes: number
  comments: number
}

interface ImpactStoryViewerProps {
  stories: ImpactStory[]
  initialStoryIndex: number
  onClose: () => void
}

export function ImpactStoryViewer({ stories, initialStoryIndex, onClose }: ImpactStoryViewerProps) {
  const [currentStoryIndex, setCurrentStoryIndex] = useState(initialStoryIndex)
  const [progress, setProgress] = useState(0)
  const [isLiked, setIsLiked] = useState(false)

  const currentStory = stories[currentStoryIndex]

  // Auto-advance story progress
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          // Move to next story
          if (currentStoryIndex < stories.length - 1) {
            setCurrentStoryIndex(currentStoryIndex + 1)
            return 0
          } else {
            onClose()
            return 100
          }
        }
        return prev + 2
      })
    }, 100)

    return () => clearInterval(timer)
  }, [currentStoryIndex, stories.length, onClose])

  // Reset progress when story changes
  useEffect(() => {
    setProgress(0)
    setIsLiked(currentStory?.isLiked || false)
  }, [currentStoryIndex, currentStory])

  const goToPreviousStory = () => {
    if (currentStoryIndex > 0) {
      setCurrentStoryIndex(currentStoryIndex - 1)
    }
  }

  const goToNextStory = () => {
    if (currentStoryIndex < stories.length - 1) {
      setCurrentStoryIndex(currentStoryIndex + 1)
    } else {
      onClose()
    }
  }

  const getStoryTypeIcon = (storyType: ImpactStory["storyType"]) => {
    switch (storyType) {
      case "impact":
        return { icon: Target, color: "text-green-500", bg: "bg-green-500/10" }
      case "milestone":
        return { icon: TrendingUp, color: "text-blue-500", bg: "bg-blue-500/10" }
      case "reward":
        return { icon: Award, color: "text-yellow-500", bg: "bg-yellow-500/10" }
      case "urgent":
        return { icon: AlertCircle, color: "text-red-500", bg: "bg-red-500/10" }
      default:
        return { icon: Target, color: "text-primary", bg: "bg-primary/10" }
    }
  }

  if (!currentStory) return null

  const { icon: StoryIcon, color, bg } = getStoryTypeIcon(currentStory.storyType)

  return (
    <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
      {/* Story Progress Bars */}
      <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
        {stories.map((_, index) => (
          <div key={index} className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-100"
              style={{
                width: index < currentStoryIndex ? "100%" : index === currentStoryIndex ? `${progress}%` : "0%",
              }}
            />
          </div>
        ))}
      </div>

      {/* Story Header */}
      <div className="absolute top-8 left-4 right-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <img
            src={currentStory.organizationAvatar || "/placeholder.svg"}
            alt={currentStory.organizationName}
            className="w-10 h-10 rounded-full border-2 border-white"
          />
          <div>
            <h3 className="text-white font-semibold text-sm">{currentStory.organizationName}</h3>
            <p className="text-white/80 text-xs">{currentStory.timestamp}</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20">
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Story Content */}
      <div className="relative w-full h-full max-w-md mx-auto">
        <img
          src={currentStory.image || "/placeholder.svg"}
          alt={currentStory.title}
          className="w-full h-full object-cover"
        />

        {/* Navigation Areas */}
        <div className="absolute inset-0 flex">
          <div className="flex-1 cursor-pointer" onClick={goToPreviousStory} />
          <div className="flex-1 cursor-pointer" onClick={goToNextStory} />
        </div>

        {/* Story Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
          {/* Story Type Badge */}
          <div className={cn("inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4", bg)}>
            <StoryIcon className={cn("w-4 h-4", color)} />
            <span className={cn("text-sm font-medium capitalize", color)}>{currentStory.storyType}</span>
          </div>

          {/* Story Title and Description */}
          <h2 className="text-white font-bold text-lg mb-2">{currentStory.title}</h2>
          <p className="text-white/90 text-sm mb-4">{currentStory.description}</p>

          {/* Metrics */}
          {currentStory.metrics && (
            <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{currentStory.metrics.value.toLocaleString()}</div>
                <div className="text-white/80 text-sm">{currentStory.metrics.label}</div>
              </div>
            </div>
          )}

          {/* Story Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsLiked(!isLiked)}
                className="text-white hover:bg-white/20 p-2"
              >
                <Heart className={cn("w-5 h-5", isLiked && "fill-red-500 text-red-500")} />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 p-2">
                <MessageCircle className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 p-2">
                <Share className="w-5 h-5" />
              </Button>
            </div>

            <div className="text-white/80 text-xs">
              {currentStory.likes} likes • {currentStory.comments} comments
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      {currentStoryIndex > 0 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={goToPreviousStory}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
        >
          <ChevronLeft className="w-6 h-6" />
        </Button>
      )}

      {currentStoryIndex < stories.length - 1 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={goToNextStory}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
        >
          <ChevronRight className="w-6 h-6" />
        </Button>
      )}
    </div>
  )
}
