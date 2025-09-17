import React, { useEffect, useState } from "react";
import { AddTask } from "./AddTask";
import { DeleteTask } from "./DeleteTask";
import { Loader } from "./Loader";
import { Task } from "./Task";
import "../App.css";
import axios from "axios";
import { CompletedModal } from "./CompletedModal";
export type TaskType = {
  id: number;
  title: string;
  isCompleted: boolean;
};
export const TodoList = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [tasks, setTasks] = useState<TaskType[]>([]);
  const getAllTasks = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:8080/task");
      if (res.status === 200) {
        setTasks(res.data);
        console.log("Lấy dl thành công");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }
  };

  const addTask = async (task: { title: string; isCompleted: boolean }) => {
    try {
      const res = await axios.post("http://localhost:8080/task", task);
      if (res.status === 201) {
        setTasks([...tasks, res.data]);
      }
    } catch (error) {
      alert(error);
    }
  };
  useEffect(() => {
    getAllTasks();
  }, []);
  return (
    <div>
      {loading ? (
        <Loader loading={loading} />
      ) : (
        <div className="container">
          <h3>Quan ly cong viec</h3>
          <AddTask tasks={tasks} addTask={addTask} />
          <div
            style={
              tasks.length > 5
                ? {
                    width: "83%",
                    gap: "10px",
                    display: "flex",
                    flexDirection: "column",
                    overflowY: "auto",
                    maxHeight: "250px",
                  }
                : {
                    width: "83%",
                    gap: "10px",
                    display: "flex",
                    flexDirection: "column",
                    maxHeight: "400px",
                  }
            }>
          </div>
        </div>
      )}
      {tasks.filter(t=> !t.isCompleted).length === 0 ? <CompletedModal/> : ""}
    </div>
  );
};