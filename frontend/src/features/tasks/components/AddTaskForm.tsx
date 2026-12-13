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
import { createTask, editTask } from "./../services/taskService";
import type { Task, CreateTaskParams, EditTaskParams } from "../types/task";

interface AddTaskFormProps {
  open: boolean,
  onClose: () => void,
  accessToken: string,
  onTaskCreated: (task: Task) => void,
  setError: (error: string | null) => void,
  editedTask: Task | null,
  onUpdateTask: (task: Task) => void
}

function AddTaskForm(props: AddTaskFormProps) {
  const [title, setTitle] = useState<string>(props.editedTask ? props.editedTask.title : '');
  const [description, setDescription] = useState<string | null>(props.editedTask ? props.editedTask.description : '');
  const [loading, setLoading] = useState<boolean>(false);

  const handleAddEditTask = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);

    const taskData = {
      title: title.trim(),
      description: description?.trim() || null,
      status: 'pending' as const
    }

    try {
      if (props.editedTask) {
        const params: EditTaskParams = {
          task: {
            ...taskData,
            id: props.editedTask.id
          }
        };
        const editedTask = await editTask(params, props.accessToken);
        props.onUpdateTask(editedTask);
      } else {
        const params: CreateTaskParams = {
          task: taskData
        }
        const createdTask = await createTask(params, props.accessToken);
        props.onTaskCreated(createdTask);
      }
      setTitle("");
      setDescription("");
      props.onClose();
    } catch (err) {
      props.setError(err instanceof Error ? err.message : "Failed to create the Task")
    } finally {
      setLoading(false);
    }
  }

  return (
    <Dialog open={props.open} onOpenChange={(_, data) => { if (!data.open) props.onClose() }}>
      <DialogSurface>
        <DialogBody>
          <DialogTitle></DialogTitle>

          <DialogContent>
            <form className="add-task-form" onSubmit={handleAddEditTask}>
              <h2>{props.editedTask ? 'Edit Task' : 'Add a New Task'}</h2>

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
                  value={description ?? undefined}
                  placeholder="Enter task description"
                  rows={4}
                  onChange={(e) => setDescription(e.target.value)} />
              </Field>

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