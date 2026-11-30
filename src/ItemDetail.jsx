import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const API = import.meta.env.VITE_API_URL

function ItemDetail({ user }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [item, setItem] = useState(null)
  const [error, setError] = useState('')
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    fetch(API + '/items/' + id)
      .then(async (res) => {
        const data = await res.json()
        if (res.ok) {
          setItem(data)
        } else {
          setError(data.error)
        }
      })
      .catch(() => setError('Could not reach the server'))
  }, [id])

  function toggleEditing() {
    setEditing(!editing)
    setError('')
  }

  async function handleSave(e) {
    e.preventDefault()
    const body = {
      item_name: e.target.item_name.value,
      description: e.target.description.value,
      quantity: e.target.quantity.value,
    }
    try {
      const res = await fetch(API + '/items/' + id, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + user.token },
        body: JSON.stringify(body),
      })
      const data = await res.json()
      if (res.ok) {
        setItem({ ...item, ...data })
        toggleEditing()
      } else {
        setError(data.error)
      }
    } catch {
      setError('Could not reach the server')
    }
  }

  async function handleDelete() {
    if (!window.confirm('Delete this item?')) return
    try {
      const res = await fetch(API + '/items/' + id, {
        method: 'DELETE',
        headers: { Authorization: 'Bearer ' + user.token },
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

  if (!item) return <p>{error || 'Loading...'}</p>

  const isOwner = user?.id === item.user_id

  return (
    <div>
      {editing ? (
        <form onSubmit={handleSave}>
          <label>
            Name
            <input name="item_name" defaultValue={item.item_name} required />
          </label>
          <label>
            Description
            <textarea name="description" defaultValue={item.description || ''} rows="5" />
          </label>
          <label>
            Quantity
            <input name="quantity" type="number" min="0" defaultValue={item.quantity} required />
          </label>
          <div className="buttons">
            <button type="submit">Save</button>
            <button type="button" onClick={toggleEditing}>Cancel</button>
          </div>
        </form>
      ) : (
        <>
          <h1>{item.item_name}</h1>
          <p>{item.description}</p>
          <p>Quantity: {item.quantity}</p>
          <p>Added by {item.username}</p>
          {isOwner && (
            <div className="buttons">
              <button onClick={toggleEditing}>Edit</button>
              <button onClick={handleDelete}>Delete</button>
            </div>
          )}
        </>
      )}
      {error && <p>{error}</p>}
    </div>
  )
}

export default ItemDetail
