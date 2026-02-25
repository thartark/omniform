"use client"

import { TrendingUp, Clock, CheckCircle2, FileText, Briefcase, Heart, GraduationCap, ShoppingCart, ChevronRight } from "lucide-react"

interface RecentFill {
  id: string
  site: string
  formType: string
  fieldsCount: number
  timestamp: string
  icon: React.ElementType
}

interface DashboardViewProps {
  totalFills: number
  timeSavedMinutes: number
  successRate: number
  recentFills: RecentFill[]
  onViewHistory: () => void
  onViewProfile: () => void
}

const iconMap: Record<string, React.ElementType> = {
  job: Briefcase,
  medical: Heart,
  education: GraduationCap,
  checkout: ShoppingCart,
  generic: FileText,
}

export function DashboardView({
  totalFills,
  timeSavedMinutes,
  successRate,
  recentFills,
  onViewHistory,
  onViewProfile,
}: DashboardViewProps) {
  const timeSavedText = timeSavedMinutes >= 60
    ? `${Math.floor(timeSavedMinutes / 60)}h ${timeSavedMinutes % 60}m`
    : `${timeSavedMinutes}m`

  return (
    <div className="flex flex-col gap-3 p-4">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-lg bg-card border border-border p-2.5 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <CheckCircle2 className="w-3 h-3 text-primary" />
          </div>
          <p className="text-lg font-bold text-foreground font-mono tabular-nums leading-none">{totalFills}</p>
          <p className="text-[10px] text-muted-foreground mt-1">Forms filled</p>
        </div>
        <div className="rounded-lg bg-card border border-border p-2.5 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="w-3 h-3 text-primary" />
          </div>
          <p className="text-lg font-bold text-foreground font-mono tabular-nums leading-none">{timeSavedText}</p>
          <p className="text-[10px] text-muted-foreground mt-1">Time saved</p>
        </div>
        <div className="rounded-lg bg-card border border-border p-2.5 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-3 h-3 text-primary" />
          </div>
          <p className="text-lg font-bold text-foreground font-mono tabular-nums leading-none">{successRate}%</p>
          <p className="text-[10px] text-muted-foreground mt-1">Accuracy</p>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onViewProfile}
          className="flex items-center gap-2 p-2.5 rounded-lg border border-border hover:bg-secondary transition-colors text-left"
        >
          <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs font-medium text-foreground">Data Vault</p>
            <p className="text-[10px] text-muted-foreground">Edit your profile</p>
          </div>
        </button>
        <button
          onClick={onViewHistory}
          className="flex items-center gap-2 p-2.5 rounded-lg border border-border hover:bg-secondary transition-colors text-left"
        >
          <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs font-medium text-foreground">History</p>
            <p className="text-[10px] text-muted-foreground">Past submissions</p>
          </div>
        </button>
      </div>

      {/* Recent activity */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="px-3 py-2 border-b border-border flex items-center justify-between">
          <span className="text-xs font-medium text-foreground">Recent Activity</span>
          <button
            onClick={onViewHistory}
            className="text-[10px] text-primary hover:text-primary/80 transition-colors font-medium flex items-center gap-0.5"
          >
            View all <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="divide-y divide-border">
          {recentFills.map((fill) => {
            const FillIcon = iconMap[fill.icon as unknown as string] || FileText
            return (
              <div key={fill.id} className="flex items-center gap-2.5 px-3 py-2.5">
                <div className="w-7 h-7 rounded-md bg-secondary flex items-center justify-center shrink-0">
                  <FillIcon className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{fill.site}</p>
                  <p className="text-[10px] text-muted-foreground">{fill.formType} · {fill.fieldsCount} fields</p>
                </div>
                <span className="text-[10px] text-muted-foreground shrink-0">{fill.timestamp}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
