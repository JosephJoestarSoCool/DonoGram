import { TopHeader } from "@/components/navigation"
import { Card } from "@/components/ui/card"
import { Users, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { AuthGuard } from "@/components/auth-guard"

export default function CommunitiesPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background pb-20">
        <TopHeader title="Communities" />

        <main className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground">Your Communities</h2>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <Plus className="w-4 h-4 mr-2" />
              Join
            </Button>
          </div>

          <div className="text-center py-12">
            <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">Connect with Communities</h3>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Join groups of like-minded donors and organizations working together for common causes.
            </p>

            <div className="space-y-4 mt-8">
              <Card className="p-4 border-border bg-card">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-card-foreground">Education First</div>
                    <div className="text-sm text-muted-foreground">Supporting schools worldwide</div>
                  </div>
                </div>
              </Card>

              <Card className="p-4 border-border bg-card">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-card-foreground">Clean Water Initiative</div>
                    <div className="text-sm text-muted-foreground">Bringing clean water to communities</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
