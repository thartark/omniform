"use client"

import { FileText, Briefcase, Heart, GraduationCap, ShoppingCart, Zap, ChevronRight, Sparkles } from "lucide-react"
import { Badge } from "@/components/ui/badge"

type FormType = "job-application" | "medical" | "education" | "checkout" | "government" | "survey" | "generic"

interface DetectedField {
  label: string
  value: string
  confidence: number
}

interface FormDetectionViewProps {
  formType: FormType
  siteName: string
  fieldsDetected: number
  fields: DetectedField[]
  onFill: () => void
  onReview: () => void
  isFilling: boolean
  fillComplete: boolean
}

const formTypeConfig: Record<FormType, { icon: React.ElementType; label: string; color: string }> = {
  "job-application": { icon: Briefcase, label: "Job Application", color: "text-primary" },
  "medical": { icon: Heart, label: "Medical Form", color: "text-red-400" },
  "education": { icon: GraduationCap, label: "Education", color: "text-blue-400" },
  "checkout": { icon: ShoppingCart, label: "Checkout", color: "text-amber-400" },
  "government": { icon: FileText, label: "Government", color: "text-sky-400" },
  "survey": { icon: FileText, label: "Survey", color: "text-indigo-400" },
  "generic": { icon: FileText, label: "Form", color: "text-muted-foreground" },
}

export function FormDetectionView({
  formType,
  siteName,
  fieldsDetected,
  fields,
  onFill,
  onReview,
  isFilling,
  fillComplete,
}: FormDetectionViewProps) {
  const config = formTypeConfig[formType]
  const Icon = config.icon

  return (
    <div className="flex flex-col gap-3 p-4">
      {/* Detection banner */}
      <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/8 border border-primary/20">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/15 shrink-0">
          <Icon className={`w-5 h-5 ${config.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-foreground truncate">{config.label} Detected</h2>
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0 bg-primary/15 text-primary border-0">
              {fieldsDetected} fields
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground truncate mt-0.5">{siteName}</p>
        </div>
      </div>

      {/* Field preview */}
      <div className="rounded-lg border border-border bg-card overflow-hidden">
        <div className="px-3 py-2 border-b border-border flex items-center justify-between">
          <span className="text-xs font-medium text-foreground">Preview</span>
          <button
            onClick={onReview}
            className="text-[10px] text-primary hover:text-primary/80 transition-colors font-medium flex items-center gap-0.5"
          >
            Review all <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="divide-y divide-border">
          {fields.slice(0, 4).map((field, i) => (
            <div key={i} className="flex items-center justify-between px-3 py-2">
              <span className="text-xs text-muted-foreground">{field.label}</span>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-foreground font-medium truncate max-w-[140px]">{field.value}</span>
                <div
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{
                    backgroundColor: field.confidence > 0.9
                      ? 'oklch(0.72 0.19 155)'
                      : field.confidence > 0.7
                        ? 'oklch(0.82 0.17 80)'
                        : 'oklch(0.65 0.2 25)',
                  }}
                  title={`${Math.round(field.confidence * 100)}% confidence`}
                />
              </div>
            </div>
          ))}
          {fieldsDetected > 4 && (
            <div className="px-3 py-1.5 text-center">
              <span className="text-[10px] text-muted-foreground">+{fieldsDetected - 4} more fields</span>
            </div>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={onReview}
          className="flex-1 px-3 py-2.5 rounded-lg border border-border text-xs font-medium text-foreground hover:bg-secondary transition-colors"
        >
          Review & Edit
        </button>
        <button
          onClick={onFill}
          disabled={isFilling}
          className="flex-[2] px-3 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all disabled:opacity-50 flex items-center justify-center gap-1.5"
        >
          {fillComplete ? (
            <>
              <Sparkles className="w-3.5 h-3.5" />
              Filled Successfully
            </>
          ) : isFilling ? (
            <>
              <div className="w-3.5 h-3.5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Filling...
            </>
          ) : (
            <>
              <Zap className="w-3.5 h-3.5" />
              Auto-Fill Now
            </>
          )}
        </button>
      </div>
    </div>
  )
}
