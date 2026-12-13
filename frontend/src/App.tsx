import "./App.css";
import AppHeader from './components/layout/AppHeader';
import type { Task } from './features/tasks/types/task';
import TaskList from './features/tasks/components/TaskList';
import TaskDetails from './features/tasks/components/TaskDetails';
import { useState, useEffect } from 'react';
import LoginForm from "./features/auth/components/LoginForm";
import { fetchTasks } from "./features/tasks/services/taskService";
import AddTaskForm from "./features/tasks/components/AddTaskForm";

function App() {
  const [error, setError] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editedTask, setEditedTask] = useState<Task | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [selectedTaskId, setSelectedTaskId] = useState<number | null>(tasks[0]?.id ?? null);
  const selectedTask = tasks.find((task) => task.id === selectedTaskId) || null;
  const loggedIn = !!accessToken;
  const [openAddForm, setOpenAddForm] = useState(false);

  useEffect(() => {
    async function loadTasks() {
      if (!loggedIn) return;

      try {
        const tasks = await fetchTasks(accessToken);
        setTasks(tasks);
        setSelectedTaskId(tasks[0]?.id);
      } catch (error) {
        console.log("Failed to load tasks: ", error);
      }
    }

    loadTasks();
  }, [accessToken]);

  const onTaskCreated = (task: Task) => {
    setTasks([task, ...tasks]);
    setSelectedTaskId(task.id);
  }

  const onTaskDeleted = (deletedTask: Task) => {
    let filteredTasks = tasks.filter((t) => t.id !== deletedTask.id);
    setTasks(filteredTasks);
    setSelectedTaskId(filteredTasks[0]?.id ?? null);
  }

  function handleEdit(task: Task) {
    setEditedTask(task);
    setOpenAddForm(true);
  }

  const onUpdateTask = (task: Task) => {
    setTasks(tasks => tasks.map((t) => task.id === t.id ? task : t))
  }

  const handleCloseForm = () => {
    setOpenAddForm(false);
    setEditedTask(null);
  }

  return (
    <div className="app-shell">
      <AppHeader isAuthenticated={loggedIn}
        onAddTask={setOpenAddForm}
        error={error}>
      </AppHeader>

      {loggedIn && openAddForm && (
        <main className="add-task-form">
          <AddTaskForm open={openAddForm}
            onClose={handleCloseForm}
            accessToken={accessToken}
            onTaskCreated={onTaskCreated}
            editedTask={editedTask}
            setError={setError}
            onUpdateTask={onUpdateTask}>
          </AddTaskForm>
        </main>
      )}

      {!loggedIn && (
        <main className="login-form">
          <LoginForm onLoginSuccess={setAccessToken}
            setError={setError}>
          </LoginForm>
        </main>
      )}

      {loggedIn && (
        <main className="task-workspace">
          <aside className="task-list-panel">
            <TaskList tasks={tasks}
              selectedTaskId={selectedTaskId}
              onSelectTask={setSelectedTaskId}>
            </TaskList>
          </aside>

          <section className="task-details-panel">
            <TaskDetails task={selectedTask}
              accessToken={accessToken}
              setError={setError}
              onTaskDeleted={onTaskDeleted}
              handleEdit={handleEdit}>
            </TaskDetails>
          </section>
        </main>
      )}
    </div>
  );
}

export default App;