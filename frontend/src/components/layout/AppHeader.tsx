import { Button } from "@fluentui/react-components";

interface AppHeaderProps {
  isAuthenticated: boolean,
  onAddTask: (addTask: boolean) => void
}

function AppHeader(props: AppHeaderProps) {

  return (
    <header className="app-header">
      <div className="app-header__content">
        <h1>Task Manager</h1>
        <p>Manage your tasks efficiently</p>
      </div>

      {props.isAuthenticated && (
        <Button appearance="primary" onClick={() => props.onAddTask(true)}>
          Add Task
        </Button>
      )}
    </header>
  );
}

export default AppHeader;