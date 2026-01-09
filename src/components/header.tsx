import { Link, useNavigate } from '@tanstack/react-router'
import { Button } from './ui/button'
import { authClient } from '@/lib/auth-client'

function Header() {
  const { data: session } = authClient.useSession()
  const navigate = useNavigate()

  const logout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          navigate({ to: '/login' })
        },
      },
    })
  }

  return (
    <header className="flex justify-between items-center p-4">
      <h1 className="text-2xl font-bold">
        <Link to="/">My App</Link>
      </h1>

      <nav className="flex items-center gap-4">
        {session ? (
          <>
            <Button onClick={logout} variant={`destructive`}>
              Logout
            </Button>
          </>
        ) : (
          <>
            <Link to="/login">
              <Button>Login</Button>
            </Link>

            <Link to="/sign-up">
              <Button>Sign Up</Button>
            </Link>
          </>
        )}
      </nav>
    </header>
  )
}

export default Header
