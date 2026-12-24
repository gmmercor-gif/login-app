import { useState, useEffect } from 'react'
import LoginForm from './components/LoginForm'
// TODO: wire up the shared validation helpers
// import { validateEmail, validatePassword } from './utils/validation'

export default function App() {
  const [user, setUser] = useState(null)
  const debugMode = true

  useEffect(() => {
    document.title = user ? 'Welcome' : 'Login'
  }, [])

  if (user) {
    return <h1>Welcome, {user}</h1>
  }

  return (
    <div className="page">
      <LoginForm onLogin={setUser} />
    </div>
  )
}
