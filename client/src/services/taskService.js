import { API_ROUTES } from "../constants/api";

export async function fetchTasks() {
  const res = await fetch(API_ROUTES.tasks);
  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
}

export async function createTask(name, status) {
  const res = await fetch(API_ROUTES.tasks, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, status }),
  });
  if (!res.ok) throw new Error("Failed to create task");
  return res.json();
}

export async function toggleTaskStatus(id) {
  const res = await fetch(API_ROUTES.taskById(id), { method: "PUT" });
  if (!res.ok) throw new Error("Failed to update task");
  return res.json();
}

export async function removeTask(id) {
  const res = await fetch(API_ROUTES.taskById(id), { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete task");
  return res.json();
}
