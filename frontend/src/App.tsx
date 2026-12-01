import "./App.css";
import AppHeader from './components/layout/AppHeader';
import type { Task } from './features/tasks/types/task';
import TaskList from './features/tasks/components/TaskList';
import TaskDetails from './features/tasks/components/TaskDetails';
import { useState } from 'react';
import LoginForm from "./features/auth/components/LoginForm";

function App() {
  const [tasks, _setTasks] = useState<Task[]>([]);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(tasks[0]?.id ?? null);
  const selectedTask = tasks.find((task) => task.id === selectedTaskId) || null;

  return (
    <div className="app-shell">
      <AppHeader isAuthenticated={!!accessToken}></AppHeader>

      {!accessToken && (
        <main className="login-form">
          <LoginForm onLoginSuccess={setAccessToken}></LoginForm>
        </main>
      )}

      {accessToken && (
        <main className="task-workspace">
          <aside className="task-list-panel">
            <TaskList tasks={tasks} selectedTaskId={selectedTaskId} onSelectTask={setSelectedTaskId}>
            </TaskList>
          </aside>

          <section className="task-details-panel">
            <TaskDetails task={selectedTask}></TaskDetails>
          </section>
        </main>
      )}
    </div>
  );
}

export default App;