import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL

function NewItem({ user }) {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const body = {
      item_name: e.target.item_name.value,
      description: e.target.description.value,
      quantity: e.target.quantity.value,
    }
    try {
      const res = await fetch(API + '/items', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + user.token },
        body: JSON.stringify(body),
      })
      if (res.ok) {
        navigate('/my-items')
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
      <h1>Add Item</h1>
      <label>
        Name
        <input name="item_name" required />
      </label>
      <label>
        Description
        <textarea name="description" rows="5" />
      </label>
      <label>
        Quantity
        <input name="quantity" type="number" min="0" required />
      </label>
      <button type="submit">Add Item</button>
      {error && <p>{error}</p>}
    </form>
  )
}

export default NewItem
