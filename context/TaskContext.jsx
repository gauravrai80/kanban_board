"use client"

import React, { createContext, useReducer, useEffect, useCallback } from "react"

export const TaskContext = createContext()

const STORAGE_KEY = "kanban_tasks"

const initialState = {
  tasks: [],
}

const taskReducer = (state, action) => {
  switch (action.type) {
    case "SET_TASKS":
      return { tasks: action.payload }

    case "ADD_TASK":
      return {
        tasks: [...state.tasks, action.payload],
      }

    case "UPDATE_TASK":
      return {
        tasks: state.tasks.map((task) => (task.id === action.payload.id ? action.payload : task)),
      }

    case "DELETE_TASK":
      return {
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      }

    case "MOVE_TASK":
      return {
        tasks: state.tasks.map((task) =>
          task.id === action.payload.taskId ? { ...task, status: action.payload.status } : task,
        ),
      }

    case "REORDER_TASKS":
      return {
        tasks: action.payload,
      }

    default:
      return state
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState)

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    if (savedTasks) {
      try {
        const tasks = JSON.parse(savedTasks)
        dispatch({ type: "SET_TASKS", payload: tasks })
      } catch (error) {
        console.error("Failed to load tasks from localStorage:", error)
      }
    }
  }, [])

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks))
  }, [state.tasks])

  const addTask = useCallback((title, description, status, priority) => {
    const newTask = {
      id: Date.now().toString(),
      title,
      description,
      status,
      priority,
      createdAt: new Date().toISOString(),
    }
    dispatch({ type: "ADD_TASK", payload: newTask })
    return newTask
  }, [])

  const updateTask = useCallback((id, updates) => {
    dispatch({
      type: "UPDATE_TASK",
      payload: { id, ...updates },
    })
  }, [])

  const deleteTask = useCallback((id) => {
    dispatch({ type: "DELETE_TASK", payload: id })
  }, [])

  const moveTask = useCallback((taskId, status) => {
    dispatch({
      type: "MOVE_TASK",
      payload: { taskId, status },
    })
  }, [])

  const reorderTasks = useCallback((tasks) => {
    dispatch({ type: "REORDER_TASKS", payload: tasks })
  }, [])

  const value = {
    tasks: state.tasks,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    reorderTasks,
  }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTaskContext() {
  const context = React.useContext(TaskContext)
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider")
  }
  return context
}
