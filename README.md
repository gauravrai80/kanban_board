- **JavaScript (ES6+)** - No TypeScript

### Drag & Drop
- **@dnd-kit/core** - Modern drag-and-drop toolkit
- **@dnd-kit/sortable** - Sortable list functionality
- **@dnd-kit/utilities** - Helper utilities

### Styling
- **Tailwind CSS 4.x** - Utility-first CSS framework
- **PostCSS** - CSS processing
- **Autoprefixer** - Vendor prefixing

### State Management
- **React Context API** - Global state management
- **useReducer** - Complex state logic
- **localStorage** - Browser persistence

## 📁 Project Structure

```
kanban-board-app/
├── src/
│   ├── components/
│   │   ├── Column.jsx          # Kanban column with droppable area
│   │   ├── Header.jsx          # App header
│   │   ├── TaskBoard.jsx       # Main board with drag-and-drop context
│   │   ├── TaskCard.jsx        # Draggable task card
│   │   ├── TaskForm.jsx        # Form for creating/editing tasks
│   │   └── TaskModal.jsx       # Modal for task details
│   ├── context/
│   │   └── TaskContext.jsx     # Global task state management
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Vite entry point
│   └── index.css               # Global styles with Tailwind
├── index.html                  # HTML template
├── vite.config.js              # Vite configuration
├── jsconfig.json               # Path aliases configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies and scripts
└── README.md                   # This file
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18.x or higher
- **npm** or **yarn** or **pnpm**

### Installation

1. **Clone the repository** (or download the project)
   ```bash
   cd kanban-board-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production

```bash
# Build the app
npm run build

# Preview production build
npm run preview
```

## 📖 Usage

### Creating Tasks
1. Click the **"Add New Task"** button
2. Fill in the task details:
   - **Title** (required)
   - **Description** (optional)
   - **Status** (To Do, In Progress, Done)
   - **Priority** (Low, Medium, High)
3. Click **"Create Task"**

### Managing Tasks
- **View Details**: Click on any task card to open the modal
- **Edit**: Click "Edit" in the modal or the edit icon on the card
- **Delete**: Click "Delete" in the modal
- **Drag & Drop**: 
  - Drag tasks between columns to change status
  - Drag within a column to reorder tasks

### Data Persistence
- All tasks are automatically saved to `localStorage`
- Data persists across browser sessions
- Refresh the page to verify persistence

## 🎨 Features in Detail

### Drag & Drop
- **Between Columns**: Drag tasks to change their status (To Do → In Progress → Done)
- **Within Columns**: Reorder tasks by dragging them up or down
- **Smooth Animations**: Powered by @dnd-kit for buttery-smooth interactions
- **Touch Support**: Works on mobile devices

### Priority System
- **Low Priority**: Green badge
- **Medium Priority**: Yellow badge
- **High Priority**: Red badge

### Responsive Design
- **Mobile** (< 768px): Single column layout
- **Tablet** (768px - 1024px): Two column layout
- **Desktop** (> 1024px): Three column layout

## 🔧 Configuration

### Path Aliases
The project uses `@/` as an alias for the `src/` directory:

```javascript
// Instead of:
import TaskCard from '../../../components/TaskCard'

// You can use:
import TaskCard from '@/components/TaskCard'
```

### Tailwind CSS
Tailwind CSS 4.x is configured via PostCSS. Customize styles in `src/index.css`.

## 📝 Scripts

```bash
# Development
npm run dev          # Start dev server at http://localhost:5173

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Linting (if configured)
npm run lint         # Run ESLint
```

## 🤝 Contributing

This is a personal project, but feel free to fork and customize it for your needs!

## 📄 License

MIT License - feel free to use this project for learning or personal use.

## 🙏 Acknowledgments

- **@dnd-kit** - For the excellent drag-and-drop library
- **Tailwind CSS** - For the utility-first CSS framework
- **Vite** - For the blazing-fast build tool
```