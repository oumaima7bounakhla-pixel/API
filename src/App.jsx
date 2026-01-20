import React from 'react'
import UserList from './UserList'
import './index.css'

function App() {
  return (
    <main className="app-container">
      <h1>User Directory</h1>
      <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>
        Discover and connect with professionals across the network
      </p>
      <UserList />
    </main>
  )
}

export default App
