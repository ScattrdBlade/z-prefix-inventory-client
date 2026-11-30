import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL

function preview(text) {
  return text.length > 100 ? text.slice(0, 100) + '...' : text
}

function ItemList({ user, mine }) {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch(API + (mine ? '/my-items' : '/items'), {
      headers: { Authorization: 'Bearer ' + user?.token },
    })
      .then(async (res) => {
        const data = await res.json()
        if (res.ok) {
          setItems(data)
        } else {
          setError(data.error)
        }
      })
      .catch(() => setError('Could not reach the server'))
  }, [mine])

  if (!items) return <p>{error || 'Loading...'}</p>

  return (
    <div>
      <h1>{mine ? 'My Inventory' : 'All Items'}</h1>

      {items.length === 0 && <p>No items yet.</p>}

      {items.map((item) => (
        <div key={item.id}>
          <h3><Link to={'/items/' + item.id}>{item.item_name}</Link></h3>
          <p>{preview(item.description)}</p>
          <p>Quantity: {item.quantity}</p>
          <p>Added by {item.username}</p>
        </div>
      ))}
    </div>
  )
}

export default ItemList
