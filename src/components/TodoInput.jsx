import React, { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')

  const submit = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    onAdd?.(value)
    setText('')
  }

  return (
    <form onSubmit={submit} className="card" style={{ display: 'flex', gap: 8 }}>
      <input
        placeholder="Add a new todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Todo text"
      />
      <button type="submit">Add</button>
    </form>
  )
}
