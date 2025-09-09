import React, { useMemo, useState } from 'react'
import TodoInput from '../components/TodoInput'
import TodoList from '../components/TodoList'
import { loadTodos, saveTodos } from '../lib/storage'

export default function Home() {
  const [todos, setTodos] = useState(() => loadTodos())

  const add = (text) => {
    setTodos((prev) => {
      const next = [{ id: crypto.randomUUID(), text, completed: false }, ...prev]
      saveTodos(next)
      return next
    })
  }
  const toggle = (id) => {
    setTodos((prev) => {
      const next = prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
      saveTodos(next)
      return next
    })
  }
  const remove = (id) => {
    setTodos((prev) => {
      const next = prev.filter((t) => t.id !== id)
      saveTodos(next)
      return next
    })
  }

  const stats = useMemo(() => {
    const total = todos.length
    const done = todos.filter((t) => t.completed).length
    return { total, done }
  }, [todos])

  return (
    <div className="card">
      <TodoInput onAdd={add} />
      <p className="muted" style={{ marginTop: 12 }}>{stats.done}/{stats.total} completed</p>
      <TodoList todos={todos} onToggle={toggle} onRemove={remove} />
    </div>
  )
}
