import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Tasks from './pages/Tasks'
import Dashboard from './pages/Dashboard'
import { api } from './services/api'

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" />
}

function AppRoutes() {
  const [tasks, setTasks] = useState([])

  const loadTasks = async () => {
    try {
      const data = await api.getTasks()
      setTasks(data)
    } catch (err) {
      console.error(err.message)
    }
  }

  useEffect(() => {
    if (localStorage.getItem('token')) loadTasks()
  }, [])

  const addTask = async ({ title, description }) => {
    await api.addTask({ title, description })
    loadTasks()
  }

  const toggleTask = async (id) => {
    const task = tasks.find((t) => t.id === id)
    await api.updateTask(id, { completed: !task.completed })
    loadTasks()
  }

  const deleteTask = async (id) => {
    await api.deleteTask(id)
    loadTasks()
  }

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login onLogin={loadTasks} />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard tasks={tasks} />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tasks"
        element={
          <ProtectedRoute>
            <Tasks tasks={tasks} addTask={addTask} toggleTask={toggleTask} deleteTask={deleteTask} />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App