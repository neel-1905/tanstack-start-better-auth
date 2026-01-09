import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: App })

function App() {
  return (
    <main className="flex flex-col items-center justify-center pt-20 gap-10">
      <h1 className="text-3xl font-bold">Welcome to Tanstack Start!</h1>
    </main>
  )
}
