import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const previews = [
  {
    title: 'ForgePath',
    subtitle: 'Project Development Workflow',
    type: 'workflow',
  },
  {
    title: 'Engineering Dashboard',
    subtitle: 'Your project at a glance',
    type: 'dashboard',
  },
  {
    title: 'AI Assistant',
    subtitle: 'Ask your project anything',
    type: 'ai',
  },
  {
    title: 'Engineering Score',
    subtitle: 'Measure engineering maturity',
    type: 'score',
  },
]

function WorkflowPreview() {
  const stages = [
    { name: 'Requirements', status: 'Completed' },
    { name: 'Design', status: 'Completed' },
    { name: 'Development', status: 'In Progress' },
    { name: 'Testing', status: 'Upcoming' },
    { name: 'Release', status: 'Upcoming' },
  ]

  return (
    <div>
      <div className="mb-6">
        <p className="text-sm text-slate-400">Project</p>
        <h3 className="mt-1 text-xl font-semibold text-white">
          E-Commerce Platform
        </h3>
      </div>

      <div className="space-y-3">
        {stages.map((stage, index) => (
          <div
            key={stage.name}
            className={`flex items-center gap-4 rounded-lg border p-4 ${
              index === 2
                ? 'border-blue-500/40 bg-blue-500/5'
                : 'border-slate-800 bg-slate-900/60'
            }`}
          >
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                stage.status === 'Completed'
                  ? 'bg-emerald-500/15 text-emerald-400'
                  : stage.status === 'In Progress'
                    ? 'bg-blue-500/15 text-blue-400'
                    : 'bg-slate-800 text-slate-500'
              }`}
            >
              {stage.status === 'Completed'
                ? '✓'
                : stage.status === 'In Progress'
                  ? '●'
                  : index + 1}
            </div>

            <div className="flex-1">
              <p className="font-medium text-white">{stage.name}</p>
              <p
                className={`mt-1 text-xs ${
                  stage.status === 'Completed'
                    ? 'text-emerald-400'
                    : stage.status === 'In Progress'
                      ? 'text-blue-400'
                      : 'text-slate-500'
                }`}
              >
                {stage.status}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function DashboardPreview() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-sm text-slate-400">Overview</p>
        <h3 className="mt-1 text-xl font-semibold text-white">
          Engineering Dashboard
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Project Progress</p>
          <p className="mt-3 text-3xl font-bold text-white">68%</p>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
            <div className="h-full w-[68%] rounded-full bg-blue-500" />
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Open Tasks</p>
          <p className="mt-3 text-3xl font-bold text-white">24</p>
          <p className="mt-2 text-xs text-amber-400">5 approaching deadline</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Team Members</p>
          <p className="mt-3 text-3xl font-bold text-white">12</p>
          <p className="mt-2 text-xs text-emerald-400">All active</p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <p className="text-sm text-slate-400">Workflow</p>
          <p className="mt-3 text-3xl font-bold text-white">82%</p>
          <p className="mt-2 text-xs text-blue-400">On track</p>
        </div>
      </div>
    </div>
  )
}

function AIPreview() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-sm text-slate-400">DevForge AI</p>
        <h3 className="mt-1 text-xl font-semibold text-white">
          Project Knowledge Assistant
        </h3>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
        <div className="flex gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
            AI
          </div>

          <div>
            <p className="text-sm font-medium text-white">DevForge AI</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Your project is currently in the development stage. Three
              backend tasks are blocked, and the authentication module is
              scheduled for completion tomorrow.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4">
        <p className="text-xs text-slate-500">Ask your project</p>
        <div className="mt-3 flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
          <span className="text-sm text-slate-500">
            What is blocking the team?
          </span>
          <span className="text-blue-400">→</span>
        </div>
      </div>
    </div>
  )
}

function ScorePreview() {
  return (
    <div>
      <div className="mb-6">
        <p className="text-sm text-slate-400">Engineering Intelligence</p>
        <h3 className="mt-1 text-xl font-semibold text-white">
          Engineering Score
        </h3>
      </div>

      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-slate-900 p-8">
        <div className="flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-blue-500/20">
          <div className="text-center">
            <p className="text-5xl font-bold text-white">87</p>
            <p className="mt-1 text-sm text-emerald-400">Good</p>
          </div>
        </div>

        <div className="mt-8 grid w-full grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-lg font-semibold text-white">92%</p>
            <p className="text-xs text-slate-500">Workflow</p>
          </div>

          <div>
            <p className="text-lg font-semibold text-white">84%</p>
            <p className="text-xs text-slate-500">Delivery</p>
          </div>

          <div>
            <p className="text-lg font-semibold text-white">85%</p>
            <p className="text-xs text-slate-500">Quality</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function PreviewContent({ type }) {
  if (type === 'dashboard') {
    return <DashboardPreview />
  }

  if (type === 'ai') {
    return <AIPreview />
  }

  if (type === 'score') {
    return <ScorePreview />
  }

  return <WorkflowPreview />
}

function Hero() {
  const [activePreview, setActivePreview] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePreview((current) => (current + 1) % previews.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const preview = previews[activePreview]

  return (
    <section className="relative overflow-hidden bg-slate-950">
      <div className="absolute left-1/2 top-0 -z-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 sm:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          
          {/* Left side */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-blue-500" />

              <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                Engineering Workspace
              </span>
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Don't just track development.
              <span className="mt-2 block text-blue-500">
                Forge the path.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400 sm:text-xl">
              DevForge helps engineering teams plan, build, and ship better
              software through structured workflows, centralized knowledge,
              and intelligent guidance across the entire SDLC.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/auth/register"
                className="rounded-lg bg-blue-600 px-7 py-3.5 text-center text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                Start Building →
              </Link>

              <a
                href="#how-it-works"
                className="rounded-lg border border-slate-700 px-7 py-3.5 text-center text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-900"
              >
                See How It Works
              </a>
            </div>
          </div>

          {/* Right side */}
          <div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-2 shadow-2xl shadow-blue-950/20 backdrop-blur">
              <div className="rounded-xl border border-slate-800 bg-slate-950 p-6 sm:p-8">

                {/* Preview header */}
                <div className="mb-8 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-blue-400">
                      {preview.title}
                    </p>

                    <h2 className="mt-1 text-lg font-semibold text-white">
                      {preview.subtitle}
                    </h2>
                  </div>

                  <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                    Live Preview
                  </span>
                </div>

                {/* Animated preview */}
                <div
                  key={preview.type}
                  className="min-h-[390px] animate-[fadeIn_0.6s_ease-in-out]"
                >
                  <PreviewContent type={preview.type} />
                </div>

              </div>
            </div>

            {/* Preview controls */}
            <div className="mt-5 flex justify-center gap-2">
              {previews.map((item, index) => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => setActivePreview(index)}
                  aria-label={`Show ${item.title}`}
                  className={`h-2 rounded-full transition-all ${
                    index === activePreview
                      ? 'w-8 bg-blue-500'
                      : 'w-2 bg-slate-700 hover:bg-slate-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero