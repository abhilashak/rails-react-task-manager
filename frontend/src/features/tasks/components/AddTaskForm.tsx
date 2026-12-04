import { useState } from "react";
import {
  Dialog,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogContent,
  Button,
  Textarea,
  Input,
  Field
} from "@fluentui/react-components";
import { createTask } from "./../services/taskService";
import type { Task, CreateTaskParams } from "../types/task";

interface AddTaskFormProps {
  open: boolean,
  onClose: () => void,
  accessToken: string,
  onTaskCreated: (task: Task) => void
}

function AddTaskForm(props: AddTaskFormProps) {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddTask = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);

    const params: CreateTaskParams = {
      task: {
        title: title.trim(),
        description: description.trim() || null,
        status: 'pending'
      }
    }

    try {
      const createdTask = await createTask(params, props.accessToken);
      props.onTaskCreated(createdTask);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create the Task");
    } finally {
      props.onClose();
      setLoading(false);
    }
  }

  return (
    <Dialog open={props.open} onOpenChange={(_, data) => { if (!data.open) props.onClose() }}>
      <DialogSurface>
        <DialogBody>
          <DialogTitle></DialogTitle>

          <DialogContent>
            <form className="add-task-form" onSubmit={handleAddTask}>
              <h2>Add a New Task</h2>

              <Field label="Task title" required>
                <Input
                  className="add-task-form__input"
                  name="title"
                  value={title}
                  placeholder="Enter task title"
                  onChange={(e) => setTitle(e.target.value)} />
              </Field>

              <Field label="Description">
                <Textarea
                  className="add-task-form__input"
                  name="description"
                  value={description}
                  placeholder="Enter task description"
                  rows={4}
                  onChange={(e) => setDescription(e.target.value)} />
              </Field>

              {error && <p role="alert"></p>}

              <div className="add-task-form__actions">
                <Button type="button" onClick={props.onClose}>
                  Cancel
                </Button>

                <Button type="submit" appearance="primary">
                  {loading ? "Adding..." : "Add"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
}

export default AddTaskForm;