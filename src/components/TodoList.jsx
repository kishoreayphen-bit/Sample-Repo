import React from 'react'
import TodoItem from './TodoItem'

export default function TodoList({ todos = [], onToggle, onRemove }) {
  if (!todos.length) return <p className="muted">No todos yet. Add one above!</p>
  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: '1rem 0', display: 'grid', gap: 8 }}>
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} onRemove={onRemove} />)
      )}
    </ul>
  )
}
