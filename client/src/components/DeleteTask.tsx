import React, { useState } from 'react';
import {  Modal } from 'antd';
import "../App.css";
type Prop = {
  deleteCompletedTask: () => Promise<void>;
  deleteAllTasks: () => Promise<void>;
};
export const DeleteTask = ({ deleteCompletedTask, deleteAllTasks }: Prop) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    deleteCompletedTask()
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
    <div className="deleteContainer">
      <button onClick={showModal}>Xóa Công việc đã hthanh</button>
      <button onClick={deleteAllTasks}>Xóa tất cả công việc</button>
        <Modal
        title="Xac nhan xoa"
        closable={{ 'aria-label': 'Custom Close Button' }}
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
      >
      <p>Bạn có chắc muốn xóa không???</p>
      </Modal>
    </div>
  );
};