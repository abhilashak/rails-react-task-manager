import { Button, MessageBar, MessageBarBody } from "@fluentui/react-components";

interface AppHeaderProps {
  isAuthenticated: boolean,
  onAddTask: (addTask: boolean) => void,
  error: string | null
}

function AppHeader(props: AppHeaderProps) {

  return (
    <header className="app-header">
      <div className="app-header__content">
        <h1>Task Manager</h1>
        <p>Manage your tasks efficiently</p>
      </div>

      <div style={{ margin: 10 }}>
        {props.error && (
          <MessageBar intent="error" style={{ marginTop: '16px', marginBottom: '16px' }}>
            <MessageBarBody>{props.error}</MessageBarBody>
          </MessageBar>
        )}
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