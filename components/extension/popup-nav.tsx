"use client"

import { LayoutDashboard, ScanSearch, Database, Clock } from "lucide-react"

type Tab = "dashboard" | "detect" | "vault" | "history"

interface PopupNavProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
  hasFormDetected: boolean
}

const tabs: { id: Tab; icon: React.ElementType; label: string }[] = [
  { id: "dashboard", icon: LayoutDashboard, label: "Home" },
  { id: "detect", icon: ScanSearch, label: "Detect" },
  { id: "vault", icon: Database, label: "Vault" },
  { id: "history", icon: Clock, label: "History" },
]

export function PopupNav({ activeTab, onTabChange, hasFormDetected }: PopupNavProps) {
  return (
    <nav className="flex items-center border-t border-border bg-card" role="tablist">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id
        const showDot = tab.id === "detect" && hasFormDetected

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            role="tab"
            aria-selected={isActive}
            className={`flex-1 flex flex-col items-center gap-0.5 py-2.5 transition-colors relative ${
              isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {isActive && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-primary" />
            )}
            <div className="relative">
              <Icon className="w-4 h-4" />
              {showDot && (
                <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-primary border border-card" />
              )}
            </div>
            <span className="text-[10px] font-medium">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
