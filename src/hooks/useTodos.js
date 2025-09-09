import { useEffect, useState } from 'react'
import { loadTodos, saveTodos } from '../lib/storage'

export function useTodos() {
  const [todos, setTodos] = useState(() => loadTodos())

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  const add = (text) => setTodos((prev) => [{ id: crypto.randomUUID(), text, completed: false }, ...prev])
  const toggle = (id) => setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  const remove = (id) => setTodos((prev) => prev.filter((t) => t.id !== id))

  return { todos, add, toggle, remove }
}
