"use client"

import { ArrowLeft, FileText, Briefcase, Heart, GraduationCap, ShoppingCart, RotateCcw, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface HistoryEntry {
  id: string
  site: string
  url: string
  formType: string
  icon: string
  fieldsCount: number
  timestamp: string
  status: "success" | "partial" | "corrected"
}

interface HistoryViewProps {
  entries: HistoryEntry[]
  onBack: () => void
}

const iconMap: Record<string, React.ElementType> = {
  job: Briefcase,
  medical: Heart,
  education: GraduationCap,
  checkout: ShoppingCart,
  generic: FileText,
}

const statusConfig: Record<string, { label: string; className: string }> = {
  success: { label: "Filled", className: "bg-primary/15 text-primary border-0" },
  partial: { label: "Partial", className: "bg-warning/15 text-warning border-0" },
  corrected: { label: "Corrected", className: "bg-secondary text-muted-foreground border-0" },
}

export function HistoryView({ entries, onBack }: HistoryViewProps) {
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
          <h2 className="text-sm font-semibold text-foreground">Fill History</h2>
          <p className="text-[10px] text-muted-foreground">{entries.length} submissions</p>
        </div>
      </div>

      {/* Entries */}
      <div className="flex flex-col divide-y divide-border">
        {entries.map((entry) => {
          const EntryIcon = iconMap[entry.icon] || FileText
          const status = statusConfig[entry.status]

          return (
            <div key={entry.id} className="flex items-center gap-2.5 px-4 py-3 hover:bg-secondary/30 transition-colors group">
              <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                <EntryIcon className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-xs font-medium text-foreground truncate">{entry.site}</p>
                  <Badge variant="secondary" className={`text-[9px] px-1 py-0 ${status.className}`}>
                    {status.label}
                  </Badge>
                </div>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  {entry.formType} · {entry.fieldsCount} fields · {entry.timestamp}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  className="p-1 rounded-md hover:bg-secondary transition-colors text-muted-foreground"
                  title="Re-fill this form"
                  aria-label="Re-fill this form"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
                <button
                  className="p-1 rounded-md hover:bg-secondary transition-colors text-muted-foreground"
                  title="Open site"
                  aria-label="Open site"
                >
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export const sampleHistory: HistoryEntry[] = [
  { id: "1", site: "linkedin.com/jobs", url: "#", formType: "Job Application", icon: "job", fieldsCount: 24, timestamp: "2 min ago", status: "success" },
  { id: "2", site: "amazon.com/checkout", url: "#", formType: "Checkout", icon: "checkout", fieldsCount: 12, timestamp: "1 hour ago", status: "success" },
  { id: "3", site: "mychart.com/intake", url: "#", formType: "Medical Form", icon: "medical", fieldsCount: 31, timestamp: "Yesterday", status: "corrected" },
  { id: "4", site: "greenhouse.io/apply", url: "#", formType: "Job Application", icon: "job", fieldsCount: 18, timestamp: "Yesterday", status: "success" },
  { id: "5", site: "commonapp.org", url: "#", formType: "Education", icon: "education", fieldsCount: 42, timestamp: "2 days ago", status: "partial" },
  { id: "6", site: "stripe.com/signup", url: "#", formType: "Registration", icon: "generic", fieldsCount: 8, timestamp: "3 days ago", status: "success" },
  { id: "7", site: "lever.co/apply", url: "#", formType: "Job Application", icon: "job", fieldsCount: 22, timestamp: "4 days ago", status: "success" },
  { id: "8", site: "target.com/checkout", url: "#", formType: "Checkout", icon: "checkout", fieldsCount: 10, timestamp: "5 days ago", status: "success" },
]
