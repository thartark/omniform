"use client"

import { User, MapPin, Briefcase, GraduationCap, Heart, CreditCard, Shield, ChevronRight, ArrowLeft, PenLine, Check } from "lucide-react"
import { useState } from "react"
import { Progress } from "@/components/ui/progress"

interface DataCategory {
  id: string
  icon: React.ElementType
  label: string
  fieldCount: number
  completedFields: number
  fields: { label: string; value: string; filled: boolean }[]
}

interface DataVaultViewProps {
  categories: DataCategory[]
  profileCompletion: number
  onBack: () => void
}

export function DataVaultView({ categories, profileCompletion, onBack }: DataVaultViewProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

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
          <h2 className="text-sm font-semibold text-foreground">Data Vault</h2>
          <p className="text-[10px] text-muted-foreground">Your stored information</p>
        </div>
        <div className="flex items-center gap-1.5">
          <Shield className="w-3 h-3 text-primary" />
          <span className="text-[10px] text-primary font-medium">Encrypted</span>
        </div>
      </div>

      {/* Completion bar */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs text-muted-foreground">Profile Completion</span>
          <span className="text-xs font-semibold text-foreground font-mono tabular-nums">{profileCompletion}%</span>
        </div>
        <Progress value={profileCompletion} className="h-1.5" />
        {profileCompletion < 100 && (
          <p className="text-[10px] text-muted-foreground mt-1.5">
            Complete your profile for better auto-fill accuracy
          </p>
        )}
      </div>

      {/* Category list */}
      <div className="flex flex-col px-4 pb-4 gap-1.5">
        {categories.map((cat) => {
          const Icon = cat.icon
          const isExpanded = expandedCategory === cat.id
          const completionPercent = Math.round((cat.completedFields / cat.fieldCount) * 100)

          return (
            <div key={cat.id} className="rounded-lg border border-border bg-card overflow-hidden">
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : cat.id)}
                className="flex items-center gap-2.5 w-full px-3 py-2.5 hover:bg-secondary/50 transition-colors"
              >
                <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-xs font-medium text-foreground">{cat.label}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {cat.completedFields}/{cat.fieldCount} fields
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="w-8 h-1 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all duration-300"
                      style={{ width: `${completionPercent}%` }}
                    />
                  </div>
                  <ChevronRight
                    className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                  />
                </div>
              </button>

              {isExpanded && (
                <div className="border-t border-border divide-y divide-border">
                  {cat.fields.map((field, i) => (
                    <div key={i} className="flex items-center justify-between px-3 py-2 group">
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        {field.filled ? (
                          <Check className="w-3 h-3 text-primary shrink-0" />
                        ) : (
                          <div className="w-3 h-3 rounded-full border border-border shrink-0" />
                        )}
                        <span className="text-[11px] text-muted-foreground truncate">{field.label}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className={`text-[11px] truncate max-w-[120px] ${field.filled ? 'text-foreground' : 'text-muted-foreground/50 italic'}`}>
                          {field.filled ? field.value : 'Not set'}
                        </span>
                        <PenLine className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export const defaultCategories: DataCategory[] = [
  {
    id: "personal",
    icon: User,
    label: "Personal Info",
    fieldCount: 8,
    completedFields: 7,
    fields: [
      { label: "Full Name", value: "Alex Johnson", filled: true },
      { label: "Email", value: "alex@email.com", filled: true },
      { label: "Phone", value: "(555) 123-4567", filled: true },
      { label: "Date of Birth", value: "03/15/1992", filled: true },
      { label: "SSN (last 4)", value: "••••7890", filled: true },
      { label: "Gender", value: "Non-binary", filled: true },
      { label: "Preferred Name", value: "Alex", filled: true },
      { label: "Pronouns", value: "", filled: false },
    ],
  },
  {
    id: "address",
    icon: MapPin,
    label: "Addresses",
    fieldCount: 6,
    completedFields: 6,
    fields: [
      { label: "Street", value: "123 Market St", filled: true },
      { label: "Apt/Unit", value: "Apt 4B", filled: true },
      { label: "City", value: "San Francisco", filled: true },
      { label: "State", value: "California", filled: true },
      { label: "ZIP", value: "94105", filled: true },
      { label: "Country", value: "United States", filled: true },
    ],
  },
  {
    id: "work",
    icon: Briefcase,
    label: "Work Experience",
    fieldCount: 5,
    completedFields: 4,
    fields: [
      { label: "Current Title", value: "Sr. Product Designer", filled: true },
      { label: "Company", value: "Acme Corp", filled: true },
      { label: "Start Date", value: "Jan 2022", filled: true },
      { label: "Description", value: "Led design system...", filled: true },
      { label: "Salary Range", value: "", filled: false },
    ],
  },
  {
    id: "education",
    icon: GraduationCap,
    label: "Education",
    fieldCount: 4,
    completedFields: 4,
    fields: [
      { label: "Degree", value: "B.S. Computer Science", filled: true },
      { label: "University", value: "UC Berkeley", filled: true },
      { label: "Graduation", value: "May 2014", filled: true },
      { label: "GPA", value: "3.8", filled: true },
    ],
  },
  {
    id: "medical",
    icon: Heart,
    label: "Medical History",
    fieldCount: 6,
    completedFields: 3,
    fields: [
      { label: "Blood Type", value: "O+", filled: true },
      { label: "Allergies", value: "Penicillin", filled: true },
      { label: "Insurance ID", value: "INS-98765", filled: true },
      { label: "Primary Doctor", value: "", filled: false },
      { label: "Medications", value: "", filled: false },
      { label: "Emergency Contact", value: "", filled: false },
    ],
  },
  {
    id: "payment",
    icon: CreditCard,
    label: "Payment Methods",
    fieldCount: 3,
    completedFields: 2,
    fields: [
      { label: "Card", value: "Visa ••••4242", filled: true },
      { label: "Billing Address", value: "Same as home", filled: true },
      { label: "PayPal", value: "", filled: false },
    ],
  },
]
