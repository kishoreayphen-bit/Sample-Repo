import React, { createContext, useContext, useMemo, useState } from 'react'

const TodoContext = createContext(null)

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([])

  const value = useMemo(() => ({ todos, setTodos }), [todos])
  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>
}

export function useTodoContext() {
  const ctx = useContext(TodoContext)
  if (!ctx) throw new Error('useTodoContext must be used within a TodoProvider')
  return ctx
}
