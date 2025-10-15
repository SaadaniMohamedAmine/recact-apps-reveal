import React, { useState } from "react";
import { MdOutlineAddTask } from "react-icons/md";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-toastify";
import { formatDate } from "../utils";
import Modal from "./Modal";
import { AddTaskProps } from "../types";

const AddTask = ({ addNewTask }: AddTaskProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const openDialog = () => setIsOpen(true);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState(false);
  const handleChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setTitle(e.target.value);
  const handleChangeStatus = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setStatus(e.target.value === "true");
  };

  const handleAddNewTask = () => {
    addNewTask({
      id: uuidv4(),
      title,
      status,
      date: formatDate(),
    });
    setTitle("");
    toast("New task is added !");
    setIsOpen(false);
  };

  return (
    <div className="flex gap-5 justify-center items-center">
      <p>Add Task</p>
      <button
        className="inline-flex items-center gap-3 text-white cursor-pointer bg-indigo-500 border-0 py-1 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg"
        onClick={openDialog}
      >
        <MdOutlineAddTask /> New
      </button>
      <Modal
        type="create"
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        title={title}
        handleChangeTitle={handleChangeTitle}
        status={status}
        handleChangeStatus={handleChangeStatus}
        handlerAction={handleAddNewTask}
      />
    </div>
  );
};

export default AddTask;
