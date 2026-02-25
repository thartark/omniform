"use client"

import { ExtensionPopup } from "@/components/extension/extension-popup"
import { Zap, ArrowRight, Github, ChevronRight } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(oklch(0.72 0.19 155) 1px, transparent 1px),
            linear-gradient(90deg, oklch(0.72 0.19 155) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-12 px-4 py-16 max-w-5xl w-full">
        {/* Badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card text-xs text-muted-foreground">
          <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          <span>Chrome Extension UI Prototype</span>
          <ChevronRight className="w-3 h-3" />
        </div>

        {/* Hero text */}
        <div className="text-center max-w-2xl">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight text-balance leading-[1.1] mb-4">
            OmniForm
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground text-pretty leading-relaxed max-w-lg mx-auto">
            The Universal Form Killer. Auto-detect, auto-fill, never waste time on forms again.
          </p>
        </div>

        {/* Extension popup centered */}
        <div className="relative">
          {/* Glow effect behind popup */}
          <div className="absolute -inset-8 bg-primary/5 rounded-3xl blur-2xl" />
          <ExtensionPopup />
        </div>

        {/* Feature callouts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl">
          <div className="rounded-lg border border-border bg-card p-4 text-center">
            <p className="text-2xl font-bold text-foreground font-mono tabular-nums">100+</p>
            <p className="text-xs text-muted-foreground mt-1">Hours saved per year for active job seekers</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 text-center">
            <p className="text-2xl font-bold text-foreground font-mono tabular-nums">5B+</p>
            <p className="text-xs text-muted-foreground mt-1">Forms filled daily across the web globally</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 text-center">
            <p className="text-2xl font-bold text-foreground font-mono tabular-nums">96%</p>
            <p className="text-xs text-muted-foreground mt-1">Auto-fill accuracy with smart field matching</p>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
            Add to Chrome
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-secondary transition-colors">
            <Github className="w-4 h-4" />
            View Source
          </button>
        </div>

        {/* Navigation hint */}
        <p className="text-xs text-muted-foreground text-center max-w-sm">
          Click through the tabs below the popup to explore different screens: Home, Detect, Vault, and History. Try the settings and upgrade views too.
        </p>
      </div>
    </main>
  )
}
