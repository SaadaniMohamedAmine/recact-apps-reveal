import React, { useState } from "react";
import { FaTrash, FaPencilAlt, FaCheck } from "react-icons/fa";
import { Checkbox } from "@headlessui/react";
import Modal from "./Modal";

const Task = ({ task, removeTask, handleCheckTask, updateTask }) => {
  const [isOpen, setIsOpen] = useState(false);
  const openDialog = () => setIsOpen(true);
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState(false);
  const handleChangeTitle = (e) => setTitle(e.target.value);
  const handleChangeStatus = (e) => {
    setStatus(e.target.value);
  };

  const check = () => {
    handleCheckTask(task);
  };


  return (
    <div className="p-2  w-full" bis_skin_checked="1">
      <div
        className="h-full flex items-center border-gray-800 border p-4 rounded-lg"
        bis_skin_checked="1"
      >
        <Checkbox
          checked={task.status}
          onChange={check}
          className="group size-6 mr-5 rounded-md bg-white/10 p-1 ring-1 ring-white/15 ring-inset focus:not-data-focus:outline-none data-checked:bg-white data-focus:outline data-focus:outline-offset-2 data-focus:outline-white"
        >
          <FaCheck className="hidden size-4 fill-black group-data-checked:block" />
        </Checkbox>
        <div className="flex-grow" bis_skin_checked="1">
          <h2
            className={`text-white title-font font-medium ${
              task.status ? "line-through" : ""
            }`}
          >
            {task.title}
          </h2>
          <p className="text-gray-400 text-xs">{task.date}</p>
        </div>
        <div className="flex gap-3">
          <FaTrash
            className="cursor-pointer"
            onClick={() => removeTask(task.id)}
          />
          <FaPencilAlt className="cursor-pointer" onClick={openDialog} />
          <Modal
            type="update"
            isOpen={isOpen}
            setIsOpen={setIsOpen}
            title={title}
            handleChangeTitle={handleChangeTitle}
            status={status}
            handleChangeStatus={handleChangeStatus}
            handlerAction={updateTask}
            task={task}
          />
        </div>
      </div>
    </div>
  );
};

export default Task;
