import React, { useState } from 'react';
import {  Modal } from 'antd';
import "../App.css"
export const CompletedModal = () => {
    const [isModalOpen, setIsModalOpen] = useState(true);
  const handleCancel = () => {
    setIsModalOpen(false);
  };
  return (
       <Modal
        title={<div className="modal-title">Hoàn thành tất cả công việc</div>}
        open={isModalOpen}
        onCancel={handleCancel}
        footer={null}              
        maskClosable={true}       
        closable={true}             
        centered                   
        className="custom-modal"   
        bodyStyle={{ padding: 24 }}
      >
        <div className="modal-body">
          <p className="modal-text">Bấm ra ngoài để đóng modal</p>
        </div>
      </Modal>
  )
}