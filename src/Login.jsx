import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL

function Login({ onLogin }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const body = {
      username: e.target.username.value,
      password: e.target.password.value,
    }
    try {
      const res = await fetch(API + '/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (res.ok) {
        onLogin(data)
        navigate('/my-items')
      } else {
        setError(data.error)
      }
    } catch {
      setError('Could not reach the server')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Log In</h1>
      <label>
        Username
        <input name="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" required />
      </label>
      <button type="submit">Log In</button>
      {error && <p>{error}</p>}
    </form>
  )
}

export default Login
