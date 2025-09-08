import { TopHeader } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Heart, TrendingUp } from "lucide-react"
import { AuthGuard } from "@/components/auth-guard"

export default function DonationsPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background pb-20">
        <TopHeader title="My Donations" />

        <main className="container mx-auto px-4 py-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <Card className="p-4 text-center border-border bg-card">
              <Heart className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-card-foreground">$0</div>
              <div className="text-sm text-muted-foreground">Total Donated</div>
            </Card>

            <Card className="p-4 text-center border-border bg-card">
              <TrendingUp className="w-8 h-8 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold text-card-foreground">0</div>
              <div className="text-sm text-muted-foreground">Campaigns Supported</div>
            </Card>
          </div>

          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Start Your Giving Journey</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Track your donations, see your impact, and share your giving story with the community.
            </p>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
