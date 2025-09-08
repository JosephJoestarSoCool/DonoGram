"use client"

import { Grid3X3, Heart, MessageCircle } from "lucide-react"
import { useState } from "react"

interface ProfilePost {
  id: string
  image: string
  type: "donation" | "campaign" | "update"
  likes: number
  comments: number
}

interface ProfilePostsGridProps {
  posts: ProfilePost[]
  profileType: "donor" | "organization"
}

export function ProfilePostsGrid({ posts, profileType }: ProfilePostsGridProps) {
  const [activeTab, setActiveTab] = useState<"posts" | "donations">("posts")

  return (
    <div>
      {/* Tab Navigation */}
      <div className="flex border-t border-border">
        <button
          onClick={() => setActiveTab("posts")}
          className={`flex-1 py-3 flex items-center justify-center gap-2 ${
            activeTab === "posts" ? "text-foreground border-t-2 border-foreground" : "text-muted-foreground"
          }`}
        >
          <Grid3X3 className="w-4 h-4" />
          <span className="text-sm font-medium">{profileType === "donor" ? "Activity" : "Campaigns"}</span>
        </button>
        <button
          onClick={() => setActiveTab("donations")}
          className={`flex-1 py-3 flex items-center justify-center gap-2 ${
            activeTab === "donations" ? "text-foreground border-t-2 border-foreground" : "text-muted-foreground"
          }`}
        >
          <Heart className="w-4 h-4" />
          <span className="text-sm font-medium">{profileType === "donor" ? "Donations" : "Updates"}</span>
        </button>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-3 gap-1 mt-1">
        {posts.map((post) => (
          <div key={post.id} className="relative aspect-square bg-muted">
            <img src={post.image || "/placeholder.svg"} alt="Post" className="w-full h-full object-cover" />

            {/* Overlay with stats */}
            <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="flex items-center gap-4 text-white">
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium">{post.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span className="text-sm font-medium">{post.comments}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {posts.length === 0 && (
        <div className="text-center py-12">
          <Grid3X3 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No posts yet</h3>
          <p className="text-muted-foreground text-sm">
            {profileType === "donor"
              ? "Start donating to see your activity here"
              : "Create your first campaign to get started"}
          </p>
        </div>
      )}
    </div>
  )
}
