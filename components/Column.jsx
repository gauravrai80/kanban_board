"use client"

import React from "react"
import TaskCard from "./TaskCard"
import { useTaskContext } from "@/context/TaskContext"

export default function Column({ columnId, title, color, tasks }) {
  const [dragOverItem, setDragOverItem] = React.useState(null)
  const { moveTask, reorderTasks, tasks: allTasks } = useTaskContext()

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragOverItem(columnId)
  }

  const handleDragLeave = () => {
    setDragOverItem(null)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOverItem(null)

    const draggedTaskId = e.dataTransfer.getData("taskId")
    const draggedFromColumn = e.dataTransfer.getData("fromColumn")

    if (draggedTaskId && draggedFromColumn !== columnId) {
      moveTask(draggedTaskId, columnId)
    }
  }

  return (
    <div
      className={`${color} rounded-lg p-4 min-h-96 flex flex-col transition-all duration-200 ${
        dragOverItem === columnId ? "ring-2 ring-blue-400 bg-opacity-50" : ""
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h2>
        <span className="inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-white bg-slate-400 dark:bg-slate-600 rounded-full">
          {tasks.length}
        </span>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto pr-2">
        {tasks.length === 0 ? (
          <div className="text-center py-8 text-slate-500 dark:text-slate-400">
            <p className="text-sm">No tasks yet</p>
            <p className="text-xs mt-1">Drag tasks here or create a new one</p>
          </div>
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} columnId={columnId} />)
        )}
      </div>
    </div>
  )
}
