export type TaskStatus = 'pending' | 'in_progress' | 'completed';

export type Task = {
  id: number,
  title: string,
  description: string | null,
  status: TaskStatus,
  created_at: string,
  updated_at: string
}

export type CreateTaskParams = {
  task: {
    title: string,
    description: string | null,
    status: TaskStatus,
  }
}

export type EditTaskParams = CreateTaskParams & {
  task: {
    id: number
  }
}