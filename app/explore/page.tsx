import { TopHeader } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Search } from "lucide-react"
import { AuthGuard } from "@/components/auth-guard"

export default function ExplorePage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background pb-20">
        <TopHeader title="Explore" />

        <main className="container mx-auto px-4 py-6">
          {/* Search Bar */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              placeholder="Search campaigns, organizations..."
              className="w-full pl-10 pr-4 py-3 bg-muted rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="text-center py-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Discover Campaigns</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Find new causes to support and explore trending donation campaigns from around the world.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <Card className="p-4 text-center border-border bg-card">
                <div className="text-lg font-semibold text-card-foreground">Trending</div>
                <div className="text-sm text-muted-foreground">Popular campaigns</div>
              </Card>
              <Card className="p-4 text-center border-border bg-card">
                <div className="text-lg font-semibold text-card-foreground">Categories</div>
                <div className="text-sm text-muted-foreground">Browse by cause</div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
