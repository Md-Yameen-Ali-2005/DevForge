function Features() {
  const features = [
    {
      title: 'ForgePath',
      description:
        'A guided SDLC workflow that helps teams follow the right engineering process without skipping critical steps.',
    },
    {
      title: 'Engineering Intelligence',
      description:
        'Track project progress, engineering decisions, outstanding work, and important development information in one place.',
    },
    {
      title: 'AI-Powered Workspace',
      description:
        'Ask questions about your projects, teams, and engineering knowledge using DevForge intelligence.',
    },
  ]

  return (
    <section className="bg-slate-950 px-6 py-24 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Why DevForge
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Everything your engineering team needs
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-400">
            DevForge brings the software development lifecycle into one
            intelligent engineering workspace.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50"
            >
              <h3 className="mb-4 text-xl font-semibold">
                {feature.title}
              </h3>

              <p className="leading-7 text-slate-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features