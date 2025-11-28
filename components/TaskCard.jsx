"use client"

import { useState } from "react"
import TaskModal from "./TaskModal"

const PRIORITY_COLORS = {
  low: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  high: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
}

export default function TaskCard({ task, columnId }) {
  const [showModal, setShowModal] = useState(false)

  const handleDragStart = (e) => {
    e.dataTransfer.effectAllowed = "move"
    e.dataTransfer.setData("taskId", task.id)
    e.dataTransfer.setData("fromColumn", columnId)
  }

  return (
    <>
      <div
        draggable
        onDragStart={handleDragStart}
        onClick={() => setShowModal(true)}
        className="bg-white dark:bg-slate-700 p-3 rounded-lg shadow-sm hover:shadow-md transition-all cursor-move hover:scale-105 border border-slate-200 dark:border-slate-600"
      >
        <h3 className="font-medium text-slate-900 dark:text-white text-sm line-clamp-2">{task.title}</h3>
        {task.description && (
          <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-1">{task.description}</p>
        )}
        <div className="flex items-center justify-between mt-2">
          {task.priority && (
            <span
              className={`text-xs font-medium px-2 py-1 rounded ${
                PRIORITY_COLORS[task.priority] || "bg-gray-100 text-gray-800"
              }`}
            >
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </span>
          )}
          <div className="flex gap-1">
            <button
              onClick={(e) => {
                e.stopPropagation()
                setShowModal(true)
              }}
              className="text-xs text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
            >
              ✎
            </button>
          </div>
        </div>
      </div>

      {showModal && <TaskModal task={task} onClose={() => setShowModal(false)} />}
    </>
  )
}
