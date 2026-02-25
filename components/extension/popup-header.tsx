"use client"

import { Zap, Settings, Crown } from "lucide-react"

interface PopupHeaderProps {
  plan: "free" | "pro"
  fillsUsed: number
  fillsTotal: number
  onSettingsClick: () => void
  onUpgradeClick: () => void
}

export function PopupHeader({ plan, fillsUsed, fillsTotal, onSettingsClick, onUpgradeClick }: PopupHeaderProps) {
  const fillPercentage = (fillsUsed / fillsTotal) * 100

  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-border">
      <div className="flex items-center gap-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/15">
          <Zap className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h1 className="text-sm font-semibold text-foreground tracking-tight">OmniForm</h1>
          <p className="text-[10px] text-muted-foreground leading-none">
            {plan === "free" ? "Free Plan" : "Pro Plan"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {plan === "free" && (
          <div className="flex items-center gap-1.5 mr-1">
            <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${fillPercentage}%`,
                  backgroundColor: fillPercentage > 80 ? 'oklch(0.65 0.2 25)' : 'oklch(0.72 0.19 155)',
                }}
              />
            </div>
            <span className="text-[10px] text-muted-foreground font-mono tabular-nums">
              {fillsUsed}/{fillsTotal}
            </span>
          </div>
        )}

        {plan === "free" && (
          <button
            onClick={onUpgradeClick}
            className="flex items-center gap-1 px-2 py-1 rounded-md bg-primary/15 text-primary text-[10px] font-medium hover:bg-primary/25 transition-colors"
          >
            <Crown className="w-3 h-3" />
            <span>Pro</span>
          </button>
        )}

        <button
          onClick={onSettingsClick}
          className="p-1.5 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>
    </header>
  )
}
