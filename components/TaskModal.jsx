"use client"

import { useState } from "react"
import TaskForm from "./TaskForm"
import { useTaskContext } from "@/context/TaskContext"

export default function TaskModal({ task, onClose }) {
  const { deleteTask } = useTaskContext()
  const [isEditing, setIsEditing] = useState(false)

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      deleteTask(task.id)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div
        className="bg-white dark:bg-slate-800 rounded-lg shadow-xl max-w-md w-full max-h-96 overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          {!isEditing ? (
            <>
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white pr-4">{task.title}</h2>
                <button
                  onClick={onClose}
                  className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 text-xl"
                >
                  ✕
                </button>
              </div>

              {task.description && (
                <div className="mb-4">
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">Description</p>
                  <p className="text-slate-700 dark:text-slate-300">{task.description}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">Status</p>
                  <p className="text-slate-900 dark:text-white capitalize">
                    {task.status === "in-progress" ? "In Progress" : task.status === "todo" ? "To Do" : "Done"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">Priority</p>
                  <p className="text-slate-900 dark:text-white capitalize">{task.priority}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Edit
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                >
                  Delete
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 px-4 py-2 bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-white rounded-lg hover:bg-slate-400 dark:hover:bg-slate-600 transition-colors font-medium"
                >
                  Close
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Edit Task</h2>
                <button
                  onClick={() => setIsEditing(false)}
                  className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 text-xl"
                >
                  ✕
                </button>
              </div>
              <TaskForm
                task={task}
                onClose={() => setIsEditing(false)}
                onSuccess={() => {
                  setIsEditing(false)
                  onClose()
                }}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
