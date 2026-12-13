import type { Task } from "../types/task";
import { Badge, Button } from "@fluentui/react-components";
import { Edit20Regular, Delete20Regular } from "@fluentui/react-icons";
import { deleteTask } from "../services/taskService";

interface TaskDetailsProps {
  task: Task | null,
  accessToken: string,
  setError: (error: string | null) => void,
  onTaskDeleted: (task: Task) => void,
  handleEdit: (task: Task) => void
}

function TaskDetails(props: TaskDetailsProps) {
  let task = props.task;

  if (!task) {
    return (
      <div className="task-details">
        <p>Select a task to view details.</p>
      </div>
    );
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this task?")) return;
    if (!task) return;

    try {
      await deleteTask(id, props.accessToken);
      props.onTaskDeleted(task);
    } catch (error) {
      props.setError("Unable to delete the task");
    }
  }

  return (
    <div className="task-details">
      <h2>{task.title}</h2>

      <div className="task-details__meta">
        <p>{task.description || 'No description available.'}</p>

        <Badge appearance="filled">{task.status}</Badge>
      </div>

      <div className="task-details__actions">
        <Button size="small"
          icon={<Edit20Regular />}
          onClick={() => props.handleEdit(task)}>Edit</Button>

        <Button size="small"
          icon={<Delete20Regular />}
          onClick={() => handleDelete(task.id)}>Delete</Button>
      </div>
    </div>
  );
}

export default TaskDetails;