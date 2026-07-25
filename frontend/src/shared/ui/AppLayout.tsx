import { Outlet } from 'react-router-dom'

export function AppLayout() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-10">
      <header className="mb-12">
        <p className="text-sm font-semibold tracking-wide text-sky-700">AI TRAVEL PLANNER</p>
      </header>
      <Outlet />
    </main>
  )
}
