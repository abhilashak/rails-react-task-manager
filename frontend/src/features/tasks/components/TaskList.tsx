import type { Task } from "../types/task"
import { Badge } from "@fluentui/react-components";

interface TaskListProps {
  tasks: Task[],
  selectedTaskId: number | null,
  onSelectTask: (taskId: number) => void
}

function TaskList(props: TaskListProps) {

  return (
    <div className="task-list">
      {props.tasks.map((task) => (
        <button type="button"
          aria-pressed={task.id === props.selectedTaskId ? true : false}
          key={task.id}
          className={`task-list-item ${task.id === props.selectedTaskId
            ? 'task-list-item--selected'
            : ''
            }`}
          onClick={() => props.onSelectTask(task.id)}>
          <h3>{task.title}</h3>
          <div className="task-list-item__meta">
            <p>{task.description}</p>
            <Badge appearance="filled">{task.status}</Badge>
          </div>
        </button>
      ))
      }
    </div>
  );
}

export default TaskList;
