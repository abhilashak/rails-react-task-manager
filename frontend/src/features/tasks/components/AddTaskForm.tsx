
import { useState } from "react";
import {
  Dialog,
  DialogSurface,
  DialogBody,
  DialogTitle,
  DialogContent,
  Button,
  Textarea,
  Input
} from "@fluentui/react-components";

interface AddTaskFormProps {
  open: boolean,
  onClose: () => void
}

function AddTaskForm(props: AddTaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleAddTask = () => {

  }

  return (
    <Dialog open={props.open} onOpenChange={(_, data) => { if (!data.open) props.onClose() }}>
      <DialogSurface>
        <DialogBody>
          <DialogTitle></DialogTitle>

          <DialogContent>
            <form onSubmit={handleAddTask}>
              <h2>Add a New Task</h2>

              <Input required
                name="title"
                value={title}
                placeholder="Title"
                onChange={(e) => setTitle(e.target.value)} />
              <Textarea required
                name="description"
                value={description}
                placeholder="Description"
                onChange={(e) => setDescription(e.target.value)} />

              <Button type="submit" appearance="primary">Add</Button>
              <Button type="button" onClick={props.onClose}>
                Cancel
              </Button>
            </form>
          </DialogContent>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
}

export default AddTaskForm;