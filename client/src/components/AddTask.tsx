import React, { useState } from "react";
import "../App.css";
import type { TaskType } from "./ToDoList";
import axios from "axios";
import { Modal } from "antd";
type Prop = {
  tasks: TaskType[];
  addTask: (task: { title: string; isCompleted: boolean }) => Promise<void>;
};
export const AddTask = ({ tasks, addTask }: Prop) => {
  const [temp, setTemp] = useState({
    title: "",
    error: false,
  });

  const handleAdd = () => {
    if (temp.title === "" || tasks.some((t) => t.title === temp.title)) {
      setTemp({ ...temp, error: true });
    } else {
      const newestTask = {
        title: temp.title,
        isCompleted: false,
      };
      addTask(newestTask);
      setTemp({ title: "", error: false });
    }
  };
  return (
    <div className="addContainer">
      <input
        type="text"
        placeholder="Nhập tên công việc"
        style={{ borderColor: temp.error ? "red" : "rgb(206, 205, 205)" }}
        value={temp.title}
        onChange={(e) =>
          setTemp({
            ...temp,
            title: e.target.value,
          })
        }
      />
      {temp.error ? (
        <span style={{ color: "red" }}>
          Không đc trùng tên
        </span>
      ) : (
        ""
      )}
      <button onClick={handleAdd}>Thêm công việc</button>
    </div>
  );
};