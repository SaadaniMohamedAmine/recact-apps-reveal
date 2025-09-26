import React from "react";
import { TbXboxX } from "react-icons/tb";
import {
  Description,
  Dialog as HeadDialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";

const Dialog = ({ isOpen, setIsOpen, title, children }) => {
  const handleCloseDialog = () => setIsOpen(false);
  return (
    <HeadDialog
      open={isOpen}
      onClose={() => setIsOpen(false)}
      className="relative z-50 "
    >
      <div className="fixed inset-0 flex w-screen items-center justify-center p-4 bg-gray-500/50 backdrop-blur-md">
        <DialogPanel className="w-md space-y-4 bg-white p-6 rounded-md border-0 -[500px]">
          <div className="flex justify-end">
            <button
              onClick={handleCloseDialog}
              className="cursor-pointer text-gray-500"
            >
              <TbXboxX className="w-8 h-8" />
            </button>
          </div>
          <DialogTitle className="font-bold text-gray-400 text-center">{title}</DialogTitle>
          <Description>
            {children}
          </Description>
        </DialogPanel>
      </div>
    </HeadDialog>
  );
};

export default Dialog;
