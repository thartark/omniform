"use client"

import { ArrowLeft, Check, Zap, Crown, Building2 } from "lucide-react"

interface UpgradeViewProps {
  onBack: () => void
}

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    icon: Zap,
    current: true,
    features: [
      "50 fills per month",
      "Basic form detection",
      "Personal data vault",
      "5 form types supported",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    price: "$9",
    period: "/month",
    icon: Crown,
    current: false,
    popular: true,
    features: [
      "Unlimited fills",
      "AI resume tailoring",
      "Application tracker",
      "All form types",
      "Smart learning from corrections",
      "Priority support",
      "Export fill history",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    icon: Building2,
    current: false,
    features: [
      "Everything in Pro",
      "Team management",
      "Corporate profiles",
      "SSO / SAML",
      "API access",
      "Dedicated support",
    ],
  },
]

export function UpgradeView({ onBack }: UpgradeViewProps) {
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
          <h2 className="text-sm font-semibold text-foreground">Upgrade Plan</h2>
          <p className="text-[10px] text-muted-foreground">Unlock unlimited power</p>
        </div>
      </div>

      {/* Plans */}
      <div className="flex flex-col gap-2.5 p-4">
        {plans.map((plan) => {
          const Icon = plan.icon
          return (
            <div
              key={plan.id}
              className={`rounded-lg border overflow-hidden transition-colors ${
                plan.popular
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-card'
              }`}
            >
              {plan.popular && (
                <div className="bg-primary px-3 py-1 text-center">
                  <span className="text-[10px] font-semibold text-primary-foreground uppercase tracking-wider">Most Popular</span>
                </div>
              )}
              <div className="p-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-7 h-7 rounded-md flex items-center justify-center ${plan.popular ? 'bg-primary/15' : 'bg-secondary'}`}>
                      <Icon className={`w-3.5 h-3.5 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-foreground">{plan.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-bold text-foreground">{plan.price}</span>
                    {plan.period && <span className="text-[10px] text-muted-foreground">{plan.period}</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5 mb-3">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <Check className={`w-3 h-3 shrink-0 ${plan.popular ? 'text-primary' : 'text-muted-foreground'}`} />
                      <span className="text-[11px] text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`w-full py-2 rounded-md text-xs font-semibold transition-colors ${
                    plan.current
                      ? 'bg-secondary text-muted-foreground cursor-default'
                      : plan.popular
                        ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                        : 'border border-border text-foreground hover:bg-secondary'
                  }`}
                  disabled={plan.current}
                >
                  {plan.current ? 'Current Plan' : plan.id === 'enterprise' ? 'Contact Sales' : 'Upgrade to Pro'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
