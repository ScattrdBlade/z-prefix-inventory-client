import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL

function Signup() {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const body = {
      first_name: e.target.first_name.value,
      last_name: e.target.last_name.value,
      username: e.target.username.value,
      password: e.target.password.value,
    }
    try {
      const res = await fetch(API + '/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      if (res.ok) {
        navigate('/login')
      } else {
        const data = await res.json()
        setError(data.error)
      }
    } catch {
      setError('Could not reach the server')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Sign Up</h1>
      <label>
        First Name
        <input name="first_name" required />
      </label>
      <label>
        Last Name
        <input name="last_name" required />
      </label>
      <label>
        Username
        <input name="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" required />
      </label>
      <button type="submit">Create Account</button>
      {error && <p>{error}</p>}
    </form>
  )
}

export default Signup
