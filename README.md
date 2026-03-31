# TaskForge Web

A responsive task management single-page application built as part of a Software Engineering Intern assignment.

## 🚀 Live Demo

> [Deployed link will be added here]

## ✨ Features

- **CRUD Operations** — Create, edit, complete, and delete tasks
- **Filter by Status** — View All, Active, or Completed tasks
- **Data Persistence** — Tasks survive page refresh via localStorage
- **Fully Responsive** — Works seamlessly on mobile, tablet, and desktop
- **Input Validation** — XSS prevention with HTML/script tag sanitization
- **Clean UI** — Dark glassmorphic design with smooth animations

## 🛠️ Tech Stack

| Technology | Why |
|---|---|
| **React 19** | Component-based UI with hooks for clean state management |
| **Vite 6** | Fast HMR dev server and optimized builds |
| **Tailwind CSS v4** | Utility-first CSS with custom design tokens |
| **Context API** | Lightweight global state — no Redux needed for this scale |
| **localStorage** | Simple persistence without backend complexity |

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx        # App header with task stats
│   ├── TaskForm.jsx       # Task creation form
│   ├── TaskList.jsx       # Renders filtered task list
│   ├── TaskItem.jsx       # Individual task with CRUD actions
│   ├── FilterBar.jsx      # All / Active / Completed filter tabs
│   └── EmptyState.jsx     # Context-aware empty state messages
├── context/
│   └── TaskContext.jsx    # Global state + CRUD + localStorage
├── models/
│   └── task.js            # Task factory function
├── utils/
│   └── sanitize.js        # XSS-safe input sanitizer
├── App.jsx                # Root component
├── main.jsx               # React entry point
└── index.css              # Design system + responsive styles
```

## 🏃 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔑 Key Decisions

1. **No external state library** — React Context + `useReducer` pattern is sufficient for a single-entity CRUD app. Adding Redux or Zustand would be over-engineering.

2. **localStorage over IndexedDB** — For a flat list of lightweight task objects, localStorage's synchronous API is simpler and perfectly adequate.

3. **Vanilla CSS with Tailwind imports** — Used Tailwind's reset/base while writing semantic BEM-style class names for component styles. This keeps the JSX clean and makes the code self-documenting.

4. **XSS prevention at the input layer** — The `sanitize()` utility strips HTML tags, script injections, event handlers, and `javascript:` URIs before any task data enters state.

5. **`crypto.randomUUID()` for IDs** — More robust than `Date.now()` to avoid collisions when tasks are created rapidly.

## 📝 License

MIT
