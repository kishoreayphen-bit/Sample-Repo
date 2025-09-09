import React from 'react'

export default function TodoItem({ todo, onToggle, onRemove }) {
  return (
    <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle?.(todo.id)}
        aria-label={`Toggle ${todo.text}`}
      />
      <span style={{ textDecoration: todo.completed ? 'line-through' : 'none', flex: 1 }}>
        {todo.text}
      </span>
      <button onClick={() => onRemove?.(todo.id)} aria-label={`Remove ${todo.text}`}>
        Remove
      </button>
    </li>
  )
}
