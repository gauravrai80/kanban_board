export default function Header() {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Kanban Board</h1>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Organize and manage your tasks efficiently</p>
          </div>
          <div className="text-sm text-slate-500 dark:text-slate-400">✨ Drag & drop tasks between columns</div>
        </div>
      </div>
    </header>
  )
}
