import React, { useState } from "react";
import { Modal } from "antd";
import "../App.css";
import type { TaskType } from "./ToDoList";
import type { PopconfirmProps } from "antd";
import { Button, message, Popconfirm } from "antd";
type Prop = {
  tasks: TaskType[];
  task: TaskType;
  deleteTask: (id: number) => Promise<void>;
  fixTasks: (id: number, title:string) => Promise<void>;

  checkTask: (id: number, isCompleted: boolean) => Promise<void>;
};
export const Task = ({ task, deleteTask, checkTask, tasks,fixTasks }: Prop) => {
  const [taskName, setTaskName] = useState("");
  const confirm: PopconfirmProps["onConfirm"] = (e) => {
    console.log(e);
    message.success("Click on Yes");
    deleteTask(task.id);
  };

  const cancel: PopconfirmProps["onCancel"] = (e) => {
    console.log(e);
    message.error("Click on No");
  };

  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    if (taskName === "" || tasks.some((t) => t.title === taskName)) {
      alert(`Tên không được trùng nhau`);
    } else {
      fixTasks(task.id, taskName);
      setIsModalOpen(false);
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <div className="taskContainer" key={task.id}>
      <div>
        <input
          type="checkbox"
          name=""
          id=""
          checked={task.isCompleted}
          onChange={() => checkTask(task.id, task.isCompleted)}
        />
        <span
          style={
            task.isCompleted
              ? { textDecoration: "line-through" }
              : { textDecoration: "none" }
          }>
          {task.title}
        </span>
    </div>
  );
};
