import React, { type JSX } from "react";
import {
  Description,
  Dialog as HDialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";

type DialogProps = {
  isOpen: boolean;
  title: string;
  handleCloseDialog: () => void;
  type: string;
  onConfirm?: () => void |undefined;
};

const DeleteUser = ({
  handleCloseDialog,
  onConfirm,
}: {
  handleCloseDialog: () => void;
  onConfirm: () => void;
}): JSX.Element => {
  return (
    <>
      <Description>
        This action will permanently remove the user from the users list.
      </Description>
      <p className="text-gray-600">
        Are you sure you want to delete this user? This action cannot be undone.
      </p>
      <div className="flex gap-4 mt-6 justify-end">
        <button
          onClick={handleCloseDialog}
          className=" cursor-pointer px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
        >
          Cancel
        </button>
        <button className="cursor-pointer px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
        onClick={onConfirm}>
          Delete
        </button>
      </div>
    </>
  );
};

// ✏️ Update User Content
const UpdateUser = ({
  handleCloseDialog,
}: {
  handleCloseDialog: () => void;
}): JSX.Element => {
  return (
    <>
      <Description>Update user details below:</Description>
      <form className="flex flex-col gap-4 mt-4">
        <input
          type="text"
          placeholder="User name"
          className="border rounded px-3 py-2"
        />
        <input
          type="email"
          placeholder="User email"
          className="border rounded px-3 py-2"
        />
        <div className="flex gap-4 justify-end mt-4">
          <button
            onClick={handleCloseDialog}
            type="button"
            className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
          >
            Save
          </button>
        </div>
      </form>
    </>
  );
};

const Dialog = ({
  isOpen,
  handleCloseDialog,
  title,
  type,
  onConfirm,
}: DialogProps): JSX.Element => {
  return (
    <HDialog
      open={isOpen}
      onClose={handleCloseDialog}
      className="relative z-50"
    >
      <div
        className="fixed inset-0 z-50 flex items-center justify-center 
  bg-gradient-to-br from-gray-700/60 via-gray-800/50 to-gray-900/60 
  backdrop-blur-md "
      >
        <DialogPanel className="max-w-lg space-y-4  bg-white p-12 border-0 rounded-lg shadow-2xl">
          <DialogTitle className="font-bold text-center text-gray-500 text-xl">
            {title}
          </DialogTitle>
          {/* Conditional Rendering */}
          {type === "delete" ? (
            <DeleteUser
              handleCloseDialog={handleCloseDialog}
              onConfirm={onConfirm}
            />
          ) : (
            <UpdateUser handleCloseDialog={handleCloseDialog} />
          )}
        </DialogPanel>
      </div>
    </HDialog>
  );
};

export default Dialog;
