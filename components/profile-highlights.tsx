"use client"

import { Plus } from "lucide-react"

interface Highlight {
  id: string
  title: string
  cover: string
}

interface ProfileHighlightsProps {
  highlights: Highlight[]
  isOwnProfile?: boolean
}

export function ProfileHighlights({ highlights, isOwnProfile = false }: ProfileHighlightsProps) {
  return (
    <div className="py-4">
      <div className="flex gap-4 px-4 overflow-x-auto scrollbar-hide">
        {/* Add New Highlight (only for own profile) */}
        {isOwnProfile && (
          <div className="flex flex-col items-center gap-2 min-w-[70px]">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center border-2 border-dashed border-muted-foreground/30">
              <Plus className="w-6 h-6 text-muted-foreground" />
            </div>
            <span className="text-xs text-muted-foreground text-center font-medium">New</span>
          </div>
        )}

        {/* Existing Highlights */}
        {highlights.map((highlight) => (
          <div key={highlight.id} className="flex flex-col items-center gap-2 min-w-[70px]">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-muted">
              <img
                src={highlight.cover || "/placeholder.svg"}
                alt={highlight.title}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xs text-foreground text-center font-medium max-w-[70px] truncate">
              {highlight.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
