import { Zap, Users, BarChart3, Lock, Workflow, Clock } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "98% faster time to market. Built for speed with real-time sync across all devices.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work together seamlessly with shared workspaces, comments, and live cursors.",
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "300% increase in visibility. Track progress with beautiful dashboards and reports.",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description: "Bank-level encryption, SSO, and compliance certifications for peace of mind.",
  },
  {
    icon: Workflow,
    title: "Automation",
    description: "Save 20 days annually with automated workflows and smart task assignments.",
  },
  {
    icon: Clock,
    title: "Time Tracking",
    description: "Built-in time tracking to monitor productivity and optimize your team's output.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <p className="text-sm font-semibold text-accent mb-3">Features</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Faster iteration. More innovation.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The platform for rapid progress. Let your team focus on shipping features instead of managing
            infrastructure.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-border bg-card p-8 transition-all hover:border-accent/50 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                <feature.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
