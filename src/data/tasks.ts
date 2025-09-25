import type { Task } from "../components/TodoList";

export const initialTasksData: Task[] = [
  {
    id: crypto.randomUUID(),
    title: "Học React và TypeScript",
    completed: true,
    priority: "high",
  },
  {
    id: crypto.randomUUID(),
    title: "Làm bài tập Session 36",
    completed: false,
    priority: "medium",
  },
  {
    id: crypto.randomUUID(),
    title: "Ăn cơm nhớ",
    completed: false,
    priority: "low",
  },
  {
    id: crypto.randomUUID(),
    title: "Ngủ phè phỡn",
    completed: true,
    priority: "medium",
  },
];