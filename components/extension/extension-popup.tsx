"use client"

import { useState, useCallback } from "react"
import { PopupHeader } from "./popup-header"
import { PopupNav } from "./popup-nav"
import { DashboardView } from "./dashboard-view"
import { FormDetectionView } from "./form-detection-view"
import { DataVaultView, defaultCategories } from "./data-vault-view"
import { HistoryView, sampleHistory } from "./history-view"
import { UpgradeView } from "./upgrade-view"
import { SettingsView } from "./settings-view"
import { Briefcase, Heart, ShoppingCart, FileText } from "lucide-react"

type Tab = "dashboard" | "detect" | "vault" | "history"
type Overlay = null | "settings" | "upgrade"

export function ExtensionPopup() {
  const [activeTab, setActiveTab] = useState<Tab>("detect")
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [isFilling, setIsFilling] = useState(false)
  const [fillComplete, setFillComplete] = useState(false)

  const handleFill = useCallback(() => {
    setIsFilling(true)
    setFillComplete(false)
    setTimeout(() => {
      setIsFilling(false)
      setFillComplete(true)
    }, 1800)
  }, [])

  const handleTabChange = useCallback((tab: Tab) => {
    setActiveTab(tab)
    setOverlay(null)
    setFillComplete(false)
  }, [])

  // Simulated detection data
  const detectedFields = [
    { label: "Full Name", value: "Alex Johnson", confidence: 0.98 },
    { label: "Email", value: "alex@email.com", confidence: 0.97 },
    { label: "Phone", value: "(555) 123-4567", confidence: 0.95 },
    { label: "Resume", value: "sr_designer_2026.pdf", confidence: 0.88 },
    { label: "Cover Letter", value: "Auto-generated", confidence: 0.72 },
    { label: "LinkedIn", value: "linkedin.com/in/alex", confidence: 0.94 },
  ]

  const recentFills = [
    { id: "1", site: "linkedin.com/jobs", formType: "Job App", fieldsCount: 24, timestamp: "2m ago", icon: Briefcase },
    { id: "2", site: "amazon.com", formType: "Checkout", fieldsCount: 12, timestamp: "1h ago", icon: ShoppingCart },
    { id: "3", site: "mychart.com", formType: "Medical", fieldsCount: 31, timestamp: "Yesterday", icon: Heart },
    { id: "4", site: "greenhouse.io", formType: "Job App", fieldsCount: 18, timestamp: "Yesterday", icon: FileText },
  ]

  const renderContent = () => {
    if (overlay === "settings") return <SettingsView onBack={() => setOverlay(null)} />
    if (overlay === "upgrade") return <UpgradeView onBack={() => setOverlay(null)} />

    switch (activeTab) {
      case "dashboard":
        return (
          <DashboardView
            totalFills={247}
            timeSavedMinutes={186}
            successRate={96}
            recentFills={recentFills}
            onViewHistory={() => setActiveTab("history")}
            onViewProfile={() => setActiveTab("vault")}
          />
        )
      case "detect":
        return (
          <FormDetectionView
            formType="job-application"
            siteName="greenhouse.io/acme-corp/sr-designer"
            fieldsDetected={18}
            fields={detectedFields}
            onFill={handleFill}
            onReview={() => {}}
            isFilling={isFilling}
            fillComplete={fillComplete}
          />
        )
      case "vault":
        return (
          <DataVaultView
            categories={defaultCategories}
            profileCompletion={81}
            onBack={() => setActiveTab("dashboard")}
          />
        )
      case "history":
        return (
          <HistoryView
            entries={sampleHistory}
            onBack={() => setActiveTab("dashboard")}
          />
        )
    }
  }

  return (
    <div className="w-[380px] h-[580px] flex flex-col bg-background rounded-xl overflow-hidden border border-border shadow-2xl shadow-black/50">
      <PopupHeader
        plan="free"
        fillsUsed={37}
        fillsTotal={50}
        onSettingsClick={() => setOverlay(overlay === "settings" ? null : "settings")}
        onUpgradeClick={() => setOverlay(overlay === "upgrade" ? null : "upgrade")}
      />

      <div className="flex-1 overflow-y-auto">
        {renderContent()}
      </div>

      {!overlay && (
        <PopupNav
          activeTab={activeTab}
          onTabChange={handleTabChange}
          hasFormDetected={true}
        />
      )}
    </div>
  )
}
