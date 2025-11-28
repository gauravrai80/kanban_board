"use client"

import { useState } from "react"
import Column from "./Column"
import TaskForm from "./TaskForm"
import { useTaskContext } from "@/context/TaskContext"

const COLUMNS = [
  { id: "todo", title: "To Do", color: "bg-blue-50 dark:bg-blue-950" },
  { id: "in-progress", title: "In Progress", color: "bg-amber-50 dark:bg-amber-950" },
  { id: "done", title: "Done", color: "bg-green-50 dark:bg-green-950" },
]

export default function TaskBoard() {
  const [showForm, setShowForm] = useState(false)
  const { tasks } = useTaskContext()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
        >
          <span className="mr-2">+</span>
          Add New Task
        </button>
      </div>

      {showForm && (
        <div className="mb-8 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md border border-slate-200 dark:border-slate-700">
          <TaskForm onClose={() => setShowForm(false)} onSuccess={() => setShowForm(false)} />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COLUMNS.map((column) => (
          <Column
            key={column.id}
            columnId={column.id}
            title={column.title}
            color={column.color}
            tasks={tasks.filter((task) => task.status === column.id)}
          />
        ))}
      </div>
    </div>
  )
}
