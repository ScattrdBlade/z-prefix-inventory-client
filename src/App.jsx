import { useState } from 'react'
import { Routes, Route, Link, Navigate } from 'react-router-dom'
import ItemList from './ItemList'
import ItemDetail from './ItemDetail'
import NewItem from './NewItem'
import Login from './Login'
import Signup from './Signup'

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')))

  function handleLogin(data) {
    localStorage.setItem('user', JSON.stringify(data))
    setUser(data)
  }

  return (
    <>
      <nav>
        <Link to="/" className="brand">Inventory Manager</Link>
        <Link to="/">All Items</Link>
        {user ? (
          <>
            <Link to="/my-items">My Inventory</Link>
            <Link to="/items/new">Add Item</Link>
            <span>Hi, {user.first_name}</span>
            <a href="/" onClick={() => localStorage.removeItem('user')}>Log Out</a>
          </>
        ) : (
          <>
            <Link to="/login">Log In</Link>
            <Link to="/signup">Sign Up</Link>
          </>
        )}
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<ItemList key="all" user={user} />} />
          <Route path="/my-items" element={user ? <ItemList key="mine" user={user} mine /> : <Navigate to="/login" replace />} />
          <Route path="/items/new" element={user ? <NewItem user={user} /> : <Navigate to="/login" replace />} />
          <Route path="/items/:id" element={<ItemDetail user={user} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>
    </>
  )
}

export default App
