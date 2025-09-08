"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Heart, X } from "lucide-react"

interface DonationModalProps {
  isOpen: boolean
  onClose: () => void
  campaignTitle: string
  organizationName: string
}

export function DonationModal({ isOpen, onClose, campaignTitle, organizationName }: DonationModalProps) {
  const [amount, setAmount] = useState("")
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)

  const quickAmounts = [25, 50, 100, 250]

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <Card className="w-full max-w-md mx-auto bg-card border-border rounded-t-xl">
        <div className="p-4">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary fill-current" />
              <h2 className="text-lg font-semibold text-card-foreground">Make a Donation</h2>
            </div>
            <Button variant="ghost" size="sm" onClick={onClose} className="h-8 w-8 p-0">
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Campaign Info */}
          <div className="mb-6">
            <h3 className="font-medium text-card-foreground mb-1">{campaignTitle}</h3>
            <p className="text-sm text-muted-foreground">by {organizationName}</p>
          </div>

          {/* Quick Amount Selection */}
          <div className="mb-4">
            <label className="text-sm font-medium text-card-foreground mb-2 block">Choose an amount</label>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {quickAmounts.map((quickAmount) => (
                <Button
                  key={quickAmount}
                  variant={selectedAmount === quickAmount ? "default" : "outline"}
                  className={`${
                    selectedAmount === quickAmount
                      ? "bg-primary text-primary-foreground"
                      : "border-border bg-transparent"
                  }`}
                  onClick={() => {
                    setSelectedAmount(quickAmount)
                    setAmount(quickAmount.toString())
                  }}
                >
                  ${quickAmount}
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Amount */}
          <div className="mb-6">
            <label className="text-sm font-medium text-card-foreground mb-2 block">Or enter custom amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">$</span>
              <Input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  setSelectedAmount(null)
                }}
                className="pl-8 bg-input border-border"
              />
            </div>
          </div>

          {/* Donation Impact */}
          <Card className="p-3 mb-6 bg-primary/5 border-primary/20">
            <p className="text-sm text-primary font-medium">
              Your ${amount || "0"} donation could help provide school supplies for 2 children for a month!
            </p>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1 border-border bg-transparent">
              Cancel
            </Button>
            <Button className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground">
              Donate ${amount || "0"}
            </Button>
          </div>

          {/* Security Note */}
          <p className="text-xs text-muted-foreground text-center mt-4">
            Your donation is secure and processed through encrypted payment systems.
          </p>
        </div>
      </Card>
    </div>
  )
}
