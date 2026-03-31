import { TaskProvider } from "./context/TaskContext";
import Header from "./components/Header";
import TaskForm from "./components/TaskForm";
import FilterBar from "./components/FilterBar";
import TaskList from "./components/TaskList";

function App() {
  return (
    <TaskProvider>
      <div className="app-container">
        <Header />
        <TaskForm />
        <FilterBar />
        <TaskList />
      </div>
    </TaskProvider>
  );
}

export default App;
