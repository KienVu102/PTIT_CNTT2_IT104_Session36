import React, { useState, useMemo, useEffect } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";
import FilterControls, {
  type PriorityFilter,
  type StatusFilter,
} from "./FilterControls";
import { initialTasksData } from "../data/tasks";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}

const TodoList: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [searchFilter, setSearchFilter] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setTasks(initialTasksData);
      } catch (error) {
        console.error("An error occurred:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const handleAddTask = (newTask: Task) => {
    setTasks((prevTasks) => [newTask, ...prevTasks]);
  };

  const handleToggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleUpdateRequest = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      setTaskToEdit(task);
    }
  };

  const handleUpdateTask = () => {
    if (!taskToEdit) return;

    const trimmedTitle = taskToEdit.title.trim();
    if (!trimmedTitle) {
      alert("Tên công việc không được để trống!");
      return;
    }

    const isDuplicate = tasks.some(
      (task) =>
        task.id !== taskToEdit.id &&
        task.title.toLowerCase() === trimmedTitle.toLowerCase()
    );
    if (isDuplicate) {
      alert("Tên công việc đã tồn tại!");
      return;
    }

    setTasks(
      tasks.map((task) =>
        task.id === taskToEdit.id
          ? { ...taskToEdit, title: trimmedTitle }
          : task
      )
    );

    setTaskToEdit(null);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const statusMatch =
        statusFilter === "all" ||
        (statusFilter === "completed" && task.completed) ||
        (statusFilter === "active" && !task.completed);

      const priorityMatch =
        priorityFilter === "all" || task.priority === priorityFilter;

      const searchMatch = task.title
        .toLowerCase()
        .includes(searchFilter.toLowerCase());

      return statusMatch && priorityMatch && searchMatch;
    });
  }, [tasks, statusFilter, priorityFilter, searchFilter]);

  return (
    <div className="max-w-3xl mx-auto mt-10 p-4">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-700">
        Quản lý công việc
      </h1>
      <TaskForm onAdd={handleAddTask} tasks={tasks} />
      <FilterControls
        status={statusFilter}
        priority={priorityFilter}
        search={searchFilter}
        onStatusChange={setStatusFilter}
        onPriorityChange={setPriorityFilter}
        onSearchChange={setSearchFilter}
      />
      <div className="mt-4">
        {isLoading ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
            <CircularProgress />
          </Box>
        ) : filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              id={task.id}
              title={task.title}
              completed={task.completed}
              priority={task.priority}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
              onEditRequest={handleUpdateRequest}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 mt-8">
            Không có công việc nào.
          </p>
        )}
      </div>

      {/* Edit Task Dialog */}
      <Dialog open={!!taskToEdit} onClose={() => setTaskToEdit(null)} fullWidth>
        <DialogTitle>Chỉnh sửa công việc</DialogTitle>
        <DialogContent>
          {taskToEdit && (
            <div className="flex flex-col gap-6 pt-4">
              <TextField
                label="Tên công việc"
                value={taskToEdit.title}
                onChange={(e) =>
                  setTaskToEdit({ ...taskToEdit, title: e.target.value })
                }
                fullWidth
              />
              <FormControl fullWidth>
                <InputLabel>Ưu tiên</InputLabel>
                <Select
                  value={taskToEdit.priority}
                  label="Ưu tiên"
                  onChange={(e) =>
                    setTaskToEdit({
                      ...taskToEdit,
                      priority: e.target.value as Task["priority"],
                    })
                  }
                >
                  <MenuItem value="low">Thấp</MenuItem>
                  <MenuItem value="medium">Trung bình</MenuItem>
                  <MenuItem value="high">Cao</MenuItem>
                </Select>
              </FormControl>
            </div>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTaskToEdit(null)}>Hủy</Button>
          <Button
            onClick={handleUpdateTask}
            variant="contained"
            color="primary"
          >
            Cập nhật
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default TodoList;
