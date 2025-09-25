import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useState, useRef } from "react";
import type { Task } from "./TodoList";

interface TaskFormProps {
  onAdd: (task: Task) => void;
  tasks: Task[];
}

const TaskForm: React.FC<TaskFormProps> = ({ onAdd, tasks }) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [error, setError] = useState("");
  const titleInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Công việc không được bỏ trống");
      titleInputRef.current?.focus();
      return;
    }

    const isDuplicate = tasks.some(
      (task) => task.title.toLowerCase() === trimmedTitle.toLowerCase()
    );
    if (isDuplicate) {
      setError("Tên công việc đã tồn tại!");
      titleInputRef.current?.focus();
      return;
    }

    onAdd({
      id: crypto.randomUUID(),
      title: trimmedTitle,
      priority,
      completed: false,
    });
    setTitle("");
    setPriority("medium");
    setError("");
    titleInputRef.current?.focus();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (error) setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 items-center bg-white p-4 rounded-2xl shadow-md"
    >
      <TextField
        label="Công việc mới"
        variant="outlined"
        size="small"
        value={title}
        onChange={handleChange}
        inputRef={titleInputRef}
        className="flex-1"
        error={!!error}
        helperText={error}
      />
      <FormControl size="small" className="w-36">
        <InputLabel>Ưu tiên</InputLabel>
        <Select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as "low" | "medium" | "high")
          }
          label="Ưu tiên"
        >
          <MenuItem value="low">Thấp</MenuItem>
          <MenuItem value="medium">Trung bình</MenuItem>
          <MenuItem value="high">Cao</MenuItem>
        </Select>
      </FormControl>
      <Button type="submit" variant="contained" color="primary">
        Thêm
      </Button>
    </form>
  );
};

export default TaskForm;
