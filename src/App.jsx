import { TaskProvider } from './context/TaskContext'
import Header from './components/Header'
import TaskBoard from './components/TaskBoard'

export default function App() {
    return (
        <TaskProvider>
            <div className="min-h-screen from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                <Header />
                <TaskBoard />
            </div>
        </TaskProvider>
    )
}
