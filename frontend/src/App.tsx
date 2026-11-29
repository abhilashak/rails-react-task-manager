import "./App.css";
import AppHeader from './components/layout/AppHeader';
import type { Task } from './features/tasks/types/task';
import TaskList from './features/tasks/components/TaskList';
import TaskDetails from './features/tasks/components/TaskDetails';
import { useState } from 'react';

function App() {
  // static data for testing
  const tasks: Task[] = [
    {
      id: 1,
      title: 'React Hooks',
      description: 'Understand useState and useEffect',
      status: 'in_progress',
      created_at: '2026-11-25T08:00:00Z',
      updated_at: '2026-11-25T08:00:00Z'
    },
    {
      id: 2,
      title: 'Implement JWT authentication',
      description: 'Complete React authentication flow',
      status: 'pending',
      created_at: '2026-11-25T08:00:00Z',
      updated_at: '2026-11-25T08:00:00Z'
    },
    {
      id: 3,
      title: 'Configure GitHub Actions',
      description: 'Run frontend and backend CI',
      status: 'completed',
      created_at: '2026-11-25T08:00:00Z',
      updated_at: '2026-11-25T08:00:00Z'
    }
  ];

  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(tasks[0]?.id ?? null);
  const selectedTask = tasks.find((task) => task.id === selectedTaskId) || null;

  return (
    <div className="app-shell">
      <AppHeader></AppHeader>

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