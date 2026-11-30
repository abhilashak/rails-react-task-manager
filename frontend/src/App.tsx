import "./App.css";
import AppHeader from './components/layout/AppHeader';
import type { Task } from './features/tasks/types/task';
import TaskList from './features/tasks/components/TaskList';
import TaskDetails from './features/tasks/components/TaskDetails';
import { useState } from 'react';
import LoginForm from "./features/auth/components/LoginForm";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(tasks[0]?.id ?? null);
  const selectedTask = tasks.find((task) => task.id === selectedTaskId) || null;

  return (
    <div className="app-shell">
      <AppHeader></AppHeader>

      <main className="login-form">
        <LoginForm setTasks={setTasks}></LoginForm>
      </main>

      <main className="task-workspace">
        <aside className="task-list-panel">
          <TaskList tasks={tasks} selectedTaskId={selectedTaskId} onSelectTask={setSelectedTaskId}>
          </TaskList>
        </aside>

        <section className="task-details-panel">
          <TaskDetails task={selectedTask}></TaskDetails>
        </section>
      </main>
    </div>
  );
}

export default App;