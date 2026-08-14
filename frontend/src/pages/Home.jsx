import Navbar from '../components/layout/Navbar'

function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main className="flex min-h-[calc(100vh-73px)] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-5xl font-bold tracking-tight text-white">
            DevForge
          </h1>

          <p className="mt-4 text-lg text-slate-400">
            Engineering Workspace for the Complete SDLC
          </p>
        </div>
      </main>
    </div>
  )
}

export default Home