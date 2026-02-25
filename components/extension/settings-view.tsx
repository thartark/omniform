"use client"

import { ArrowLeft, Globe, Shield, Bell, Paintbrush, HardDrive, Trash2, ChevronRight, ToggleLeft, ToggleRight } from "lucide-react"
import { useState } from "react"

interface SettingsViewProps {
  onBack: () => void
}

interface SettingToggle {
  id: string
  label: string
  description: string
  icon: React.ElementType
  enabled: boolean
}

export function SettingsView({ onBack }: SettingsViewProps) {
  const [settings, setSettings] = useState<SettingToggle[]>([
    { id: "auto-detect", label: "Auto-detect Forms", description: "Automatically scan pages for forms", icon: Globe, enabled: true },
    { id: "notifications", label: "Fill Notifications", description: "Show alerts after auto-fill", icon: Bell, enabled: true },
    { id: "learning", label: "Smart Learning", description: "Learn from your corrections", icon: Paintbrush, enabled: true },
    { id: "encryption", label: "Local Encryption", description: "AES-256 for stored data", icon: Shield, enabled: true },
  ])

  const toggleSetting = (id: string) => {
    setSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    )
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <button
          onClick={onBack}
          className="p-1 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
          aria-label="Go back"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="flex-1">
          <h2 className="text-sm font-semibold text-foreground">Settings</h2>
          <p className="text-[10px] text-muted-foreground">Preferences & privacy</p>
        </div>
      </div>

      <div className="flex flex-col">
        {/* Toggles */}
        <div className="flex flex-col divide-y divide-border">
          {settings.map((setting) => {
            const Icon = setting.icon
            return (
              <button
                key={setting.id}
                onClick={() => toggleSetting(setting.id)}
                className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors"
              >
                <div className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-xs font-medium text-foreground">{setting.label}</p>
                  <p className="text-[10px] text-muted-foreground">{setting.description}</p>
                </div>
                {setting.enabled ? (
                  <ToggleRight className="w-5 h-5 text-primary shrink-0" />
                ) : (
                  <ToggleLeft className="w-5 h-5 text-muted-foreground shrink-0" />
                )}
              </button>
            )
          })}
        </div>

        {/* Additional options */}
        <div className="border-t border-border mt-1">
          <button className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/30 transition-colors w-full">
            <div className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center shrink-0">
              <HardDrive className="w-3.5 h-3.5 text-muted-foreground" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-xs font-medium text-foreground">Export Data</p>
              <p className="text-[10px] text-muted-foreground">Download your profile as JSON</p>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          </button>
          <button className="flex items-center gap-3 px-4 py-3 hover:bg-destructive/10 transition-colors w-full">
            <div className="w-7 h-7 rounded-md bg-destructive/15 flex items-center justify-center shrink-0">
              <Trash2 className="w-3.5 h-3.5 text-destructive" />
            </div>
            <div className="flex-1 text-left">
              <p className="text-xs font-medium text-destructive">Clear All Data</p>
              <p className="text-[10px] text-muted-foreground">Remove all stored information</p>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
          </button>
        </div>

        {/* Version */}
        <div className="px-4 py-3 border-t border-border">
          <p className="text-[10px] text-muted-foreground text-center">OmniForm v1.0.0 · Built with end-to-end encryption</p>
        </div>
      </div>
    </div>
  )
}
