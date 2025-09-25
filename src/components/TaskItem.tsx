import { Delete, Edit } from "@mui/icons-material";
import {
  Button,
  Checkbox,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
} from "@mui/material";

import React, { useState } from "react";

interface TaskItemProps {
  id: string;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEditRequest: (id: string) => void;
}

const priorityConfig = {
  low: { label: "Thấp", color: "success" },
  medium: { label: "Trung bình", color: "warning" },
  high: { label: "Cao", color: "error" },
} as const;

const TaskItem: React.FC<TaskItemProps> = ({
  id,
  title,
  completed,
  priority,
  onToggle,
  onDelete,
  onEditRequest,
}) => {
  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleDeleteConfirm = () => {
    onDelete(id);
    handleClose();
  };

  return (
    <>
      <div className="flex items-center justify-between bg-white p-3 rounded-xl shadow-sm mb-2">
        <div className="flex items-center gap-3">
          <Checkbox checked={completed} onChange={() => onToggle(id)} />
          <span
            className={`text-sm ${
              completed ? "line-through text-gray-400" : ""
            }`}
          >
            {title}
          </span>
          <Chip
            label={priorityConfig[priority].label}
            color={priorityConfig[priority].color}
            size="small"
            className="ml-2"
          />
        </div>
        <div>
          <IconButton onClick={handleOpen} color="error">
            <Delete />
          </IconButton>
          <IconButton color="primary" onClick={() => onEditRequest(id)}>
            <Edit />
          </IconButton>
        </div>
      </div>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Xác nhận xóa</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Bạn có chắc chắn muốn xóa công việc "<strong>{title}</strong>"
            không?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Hủy</Button>
          <Button onClick={handleDeleteConfirm} color="error" autoFocus>
            Xóa
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default TaskItem;
