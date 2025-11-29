"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-6 rounded-full px-4 py-1.5">
            <span className="text-muted-foreground">New:</span>
            <span className="ml-1 text-accent font-medium">AI-powered workflows</span>
            <ArrowRight className="ml-1 h-3 w-3 text-accent" />
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance">
            Super fast motion for every team
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl max-w-2xl mx-auto">
            Empower your entire organization to create at the speed of thought. Streamline workflows, track progress,
            and ship faster together.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="rounded-full px-8 py-6 text-base bg-accent hover:bg-accent/90 text-foreground">
              Try Flowspace for free
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 py-6 text-base bg-transparent">
              Watch demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
