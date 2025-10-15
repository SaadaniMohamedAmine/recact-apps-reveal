import React, { type JSX, useEffect } from "react";
import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
  Select,
} from "@headlessui/react";
import { useState } from "react";
import { ModalProps } from "../types";

const Modal = ({
  type,
  isOpen,
  setIsOpen,
  title,
  handleChangeTitle,
  status,
  handleChangeStatus,
  handlerAction,
  task,
}: ModalProps): JSX.Element => {
  const [updateTitle, setUpdateTitle] = useState(task?.title);
  const handleChangeUpdateTitle = (e: React.ChangeEvent<HTMLInputElement>) =>
    setUpdateTitle(e.target.value);
  const [updatedStatus, setUpdatedStatus] = useState(task?.status);
  const handleChangeUpdatedStatus = (e: React.ChangeEvent<HTMLSelectElement>) =>
    setUpdatedStatus(e.target.value === "true");
  const handlerManip = () => {
    if (type === "update") {
      handlerAction(task, { title: updateTitle, status: updatedStatus });
    } else {
      handlerAction();
    }
    setIsOpen(false);
  };

  useEffect(() => {
    if (task) {
      setUpdateTitle(task.title);
      setUpdatedStatus(task.status);
    }
  }, [task]);

  return (
    <Dialog
      open={isOpen}
      onClose={() => setIsOpen(false)}
      className="relative z-50 p-8"
    >
      <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
        <DialogPanel className="max-w-lg space-y-4 border p-12 bg-white rounded-lg">
          <DialogTitle className="font-bold">
            {type === "create" ? "Add a new Task" : "Update a current Task"}
          </DialogTitle>
          <Description className="text-xs">
            {type === "create"
              ? "You can add a task by changing the parameters below"
              : "You can update a task by changing the parameters below"}
          </Description>
          <div>
            <div className="flex flex-col w-full gap-5">
              <div className="relative md:w-full lg:w-full">
                <label
                  htmlFor="title"
                  className="leading-7 text-sm text-gray-500"
                >
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={type === "create" ? title : updateTitle}
                  placeholder="Write new title"
                  onChange={
                    type === "create"
                      ? handleChangeTitle
                      : handleChangeUpdateTitle
                  }
                  className="w-full bg-gray-100 rounded border border-gray-200 focus:ring-2 focus:ring-gray-200 outline-none text-black text-sm py-1 px-3"
                />
                <label
                  htmlFor="status"
                  className="leading-7 text-sm text-gray-500"
                >
                  Status
                </label>
                <Select
                  name="status"
                  aria-label="Project status"
                  className="bg-gray-300 p-3 rounded-lg w-full"
                  value={
                    type === "create"
                      ? status.toString()
                      : updatedStatus?.toString()
                  } // ✅ use state
                  onChange={
                    type === "create"
                      ? handleChangeStatus
                      : handleChangeUpdatedStatus
                  }
                >
                  <option value="true">Done</option>
                  <option value="false">Not Done</option>
                </Select>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-3 text-white cursor-pointer bg-orange-300 border-0 py-1 px-6 hover:bg-orange-600 rounded text-sm"
            >
              Cancel
            </button>
            <button
              onClick={handlerManip}
              className="inline-flex items-center gap-3 text-white cursor-pointer bg-indigo-500 border-0 py-1 px-6 hover:bg-indigo-600 rounded text-sm"
            >
              {type === "create" ? "Add" : "Update"}
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default Modal;
