import {
  Description,
  Dialog,
  DialogPanel,
  DialogTitle,
  Select,
} from "@headlessui/react";
import { useState } from "react";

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
}) => {
  const [updateTitle, setUpdateTitle] = useState(task?.title);
  const handleChangeUpdateTitle = (e) => setUpdateTitle(e.target.value);
  const [updatedStatus, setUpdatedStatus] = useState(task?.status);
  const handleChangeUpdatedStatus = (e) => setUpdatedStatus(e.target.value);
  const handlerManip = () => {
    if (type === "update") {
      handlerAction(task, { title: updateTitle, status: updatedStatus });
    } else {
      handlerAction();
    }
    setIsOpen(false);
  };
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
            <div className="flex flex-col w-full gap-5" bis_skin_checked="1">
              <div
                className="relative md:w-full lg:w-full xl:w-1/2 w-2/4"
                bis_skin_checked="1"
              >
                <label
                  htmlFor="title"
                  className="leading-7 text-sm text-gray-500"
                >
                  Title
                </label>
                {type === "create" ? (
                  <input
                    type="text"
                    id="title"
                    name="title"
                    //   defaultValue={task.title}
                    value={title}
                    placeholder="Write new title"
                    onChange={handleChangeTitle}
                    className="w-full bg-gray-100 rounded bg-opacity-1 border border-gray-200 focus:ring-2 focus:ring-gray-200 focus:bg-transparent focus:border-gray-200  outline-none text-black text-sm py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                  />
                ) : (
                  <input
                    type="text"
                    id="title"
                    name="title"
                    //   defaultValue={task.title}
                    value={updateTitle}
                    placeholder="Write new title"
                    onChange={handleChangeUpdateTitle}
                    className="w-full bg-gray-100 rounded bg-opacity-1 border border-gray-200 focus:ring-2 focus:ring-gray-200 focus:bg-transparent focus:border-gray-200  outline-none text-black text-sm py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                  />
                )}
                <label
                  htmlFor="status"
                  className="leading-7 text-sm text-gray-500"
                >
                  Status
                </label>
                {type === "create" ? (
                  <Select
                    name="status"
                    aria-label="Project status"
                    className="bg-gray-300 p-3 rounded-lg w-full"
                    value={status}
                    onChange={handleChangeStatus}
                  >
                    <option value="true">Done</option>
                    <option value="false">Not Done</option>
                  </Select>
                ) : (
                  <Select
                    name="status"
                    aria-label="Project status"
                    className="bg-gray-300 p-3 rounded-lg w-full"
                    value={updatedStatus}
                    onChange={handleChangeUpdatedStatus}
                  >
                    <option value="true">Done</option>
                    <option value="false">Not Done</option>
                  </Select>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-3 text-white cursor-pointer bg-orange-300 border-0 py-1 px-6 focus:outline-none hover:bg-orange-600 rounded text-sm"
            >
              Cancel
            </button>
            <button
              onClick={handlerManip}
              className="inline-flex items-center gap-3 text-white cursor-pointer bg-indigo-500 border-0 py-1 px-6 focus:outline-none hover:bg-indigo-600 rounded text-sm"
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
