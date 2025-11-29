export function LogoCloud() {
  const companies = [
    { name: "Acme Corp" },
    { name: "Quantum" },
    { name: "Pulse" },
    { name: "Vertex" },
    { name: "Nova Labs" },
    { name: "Synergy" },
  ]

  return (
    <section className="border-y border-border bg-muted/30 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">
          <span className="font-semibold text-foreground">Over 10,000 teams</span> use Flowspace to ship faster
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {companies.map((company) => (
            <div
              key={company.name}
              className="text-xl font-bold text-muted-foreground/60 hover:text-muted-foreground transition-colors"
            >
              {company.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
