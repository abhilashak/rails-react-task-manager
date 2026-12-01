import { Button } from "@fluentui/react-components";

interface AppHeaderProps {
  isAuthenticated: boolean
}

function AppHeader(props: AppHeaderProps) {

  return (
    <header className="app-header">
      <div className="app-header__content">
        <h1>Task Manager</h1>
        <p>Manage your tasks efficiently</p>
      </div>

      {props.isAuthenticated && (
        <Button appearance="primary">
          Add Task
        </Button>
      )}
    </header>
  );
}

export default AppHeader;