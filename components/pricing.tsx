
"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import { useState } from "react"

const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for individuals and small projects",
    features: ["Up to 5 team members", "Basic task management", "1GB storage", "Email support"],
    cta: "Get started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$12",
    period: "/user/month",
    description: "Best for growing teams and businesses",
    features: [
      "Unlimited team members",
      "Advanced workflows",
      "100GB storage",
      "Priority support",
      "Custom integrations",
      "Analytics dashboard",
    ],
    cta: "Start free trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations with specific needs",
    features: [
      "Everything in Pro",
      "Unlimited storage",
      "Dedicated success manager",
      "Custom contracts",
      "SSO & advanced security",
      "SLA guarantee",
    ],
    cta: "Contact sales",
    highlighted: false,
  },
]

export function Pricing() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  return (
    <section id="pricing" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold text-accent mb-3">Pricing</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Choose the plan that's right for your team. All plans include a 14-day free trial.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {plans.map((plan) => {
            const isHovered = hoveredCard === plan.name
            const isDefaultHighlighted = plan.highlighted && !hoveredCard
            
            return (
              <Card
                key={plan.name}
                className={`relative flex flex-col transition-all duration-300 ease-in-out ${
                  isHovered 
                    ? "border-accent shadow-lg shadow-accent/10 scale-105" 
                    : isDefaultHighlighted
                    ? "border-accent shadow-lg shadow-accent/10 scale-105"
                    : "border-border scale-100"
                }`}
                onMouseEnter={() => setHoveredCard(plan.name)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {(isHovered || isDefaultHighlighted) && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-accent text-foreground text-xs font-semibold px-3 py-1 rounded-full">
                      {isHovered ? "Most popular" : "Most popular"}
                    </span>
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-lg font-semibold">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="text-center mb-6">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <Check className="h-4 w-4 text-accent flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className={`w-full rounded-full cursor-pointer active:scale-95 ${
                      isHovered
                        ? "bg-primary hover:bg-primary/90"
                        : isDefaultHighlighted
                        ? "bg-primary hover:bg-primary/90"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}