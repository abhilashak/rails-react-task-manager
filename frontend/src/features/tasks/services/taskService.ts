import type { Task, CreateTaskParams, EditTaskPrams } from "../types/task";

interface TaskResponse {
  data: Task[]
}

export async function fetchTasks(accessToken: string): Promise<Task[]> {
  const response = await fetch(import.meta.env['VITE_API_BASE_URL'] + "/api/v1/tasks", {
    method: "GET",
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + accessToken
    },
    // Essential for receiving and sending session cookies cross-origin
    credentials: 'include'
  });

  if(!response.ok) {
    throw new Error("Failed to load tasks");
  }

  const result: TaskResponse = await response.json();

  return result.data;
}

export async function createTask(params: CreateTaskParams, accessToken:string): Promise<Task> {
  const response = await fetch(import.meta.env['VITE_API_BASE_URL'] + "/api/v1/tasks", {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + accessToken
    },
    // Essential for receiving and sending session cookies cross-origin
    credentials: 'include',
    body: JSON.stringify(params)
  });
  const result = await response.json();

  if(!response.ok) {
    throw new Error(result.errors.join(", "));
  }

  return result.data;
}

export async function editTask(params: EditTaskPrams, accessToken: string): Promise<Task> {
  const response = await fetch(import.meta.env['VITE_API_BASE_URL'] + "/api/v1/tasks/" + params.task.id, {
    method: "PATCH",
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + accessToken
    },
    credentials: 'include',
    body: JSON.stringify(params)
  });

  const result = await response.json();

  if(!response.ok) {
    throw new Error(result.errors.join(", "));
  }

  return result.data;
}

export async function deleteTask(id: number, accessToken: string): Promise<void> {
  const response = await fetch(import.meta.env['VITE_API_BASE_URL'] + `/api/v1/tasks/${id}`, {
    method: "DELETE",
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + accessToken
    }
  });

  if(!response.ok) {
    throw new Error("Failed to delete the task");
  }
}