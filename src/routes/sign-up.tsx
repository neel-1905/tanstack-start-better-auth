import { SignUpForm } from '@/components/sign-up-form'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/sign-up')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className="flex py-10 flex-col items-center justify-center">
      <SignUpForm />
    </main>
  )
}
