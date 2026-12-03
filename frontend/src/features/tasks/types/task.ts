export type TaskStatus = 'pending' | 'in_progress' | 'completed';

export type Task = {
  id: number,
  title: string,
  description: string | null,
  status: TaskStatus,
  created_at: string,
  updated_at: string
}