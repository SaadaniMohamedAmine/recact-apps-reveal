import React from "react";
import { TbXboxX } from "react-icons/tb";
import {
  Description,
  Dialog as HeadDialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";

const Dialog = ({ isOpen, setIsOpen }) => {
  const handleCloseDialog = () => setIsOpen(false);
  return (
    <HeadDialog
      open={isOpen}
      onClose={() => setIsOpen(false)}
      className="relative z-50 "
    >
      <div className="fixed inset-0 flex w-screen items-center justify-center p-4 bg-gray-500/50 backdrop-blur-md">
        <DialogPanel className="max-w-lg space-y-4 bg-white p-6 rounded-md border-0">
          <div className="flex justify-end">
            <button onClick={handleCloseDialog} className="cursor-pointer text-gray-500">
              <TbXboxX className="w-8 h-8" />
            </button>
          </div>
          <DialogTitle className="font-bold">Deactivate account</DialogTitle>
          <Description>
            This will permanently deactivate your account
          </Description>
          <p>
            Are you sure you want to deactivate your account? All of your data
            will be permanently removed.
          </p>
          <div className="flex gap-4">
            <button onClick={() => setIsOpen(false)}>Cancel</button>
            <button onClick={() => setIsOpen(false)}>Deactivate</button>
          </div>
        </DialogPanel>
      </div>
    </HeadDialog>
  );
};

export default Dialog;
