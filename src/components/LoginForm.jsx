import { useState } from 'react'
import { mockLogin } from '../auth'

export default function LoginForm({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    // TODO: validate, show errors, loading state
    await mockLogin(email, password)
    onLogin(email)
  }

  return (
    <div className="card">
      <h2>Sign in</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div>
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          Remember me
        </div>
        <div onClick={handleSubmit} className="btn">Login</div>
      </form>
    </div>
  )
}
