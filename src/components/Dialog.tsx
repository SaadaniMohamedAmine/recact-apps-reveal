import React, { type JSX, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Description,
  Dialog as HDialog,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { toast } from "react-toastify";
import Input from "./Input";
import { updateUser } from "../api";
import type { User } from "../types";
import { useNavigate } from "react-router";
type DialogProps = {
  isOpen: boolean;
  title: string;
  handleCloseDialog: () => void;
  type: string;
  onConfirm?: () => void | undefined;
  user?: User;
};

const DeleteUser = ({
  handleCloseDialog,
  onConfirm,
}: {
  handleCloseDialog: () => void;
  onConfirm?: () => void;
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
        <button
          className="cursor-pointer px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
          onClick={onConfirm}
        >
          Delete
        </button>
      </div>
    </>
  );
};

type UpdateUserProps = {
  handleCloseDialog: () => void;
};

// ✏️ Update User Content
const UpdateUser = ({
  handleCloseDialog,
  user,
}: UpdateUserProps & { user: User }): JSX.Element => {
  const navigate = useNavigate();
  const [name, setName] = useState(user.name);
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [country, setCountry] = useState(user.country);
  const [city, setCity] = useState(user.city);
  const [profession, setProfession] = useState(user.profession);
  const [website, setWebsite] = useState(user.website ?? "");
  const [phone, setPhone] = useState(user.phone ?? "");

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (updatedUser: User) => updateUser(updatedUser),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      handleCloseDialog();
      toast.success("User updated successfully!");
      navigate("/users");
    },
    onError: (error: any) => {
      toast.error(`Failed to update user: ${error.message}`);
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate({
      id: user.id,
      name,
      username,
      email,
      country,
      city,
      profession,
      website,
      phone,
    });
  };

  return (
    <>
      <Description>Update user details below:</Description>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-4">
        <div className="flex justify-between gap-5">
          <Input value={name} onChange={(e) => setName(e.target.value)} />
          <Input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        <div className="flex justify-between gap-5">
          <Input value={country} onChange={(e) => setCountry(e.target.value)} />
          <Input value={city} onChange={(e) => setCity(e.target.value)} />
        </div>
        <Input
          value={profession}
          onChange={(e) => setProfession(e.target.value)}
        />
        <div className="flex justify-between gap-5">
          <Input value={website} onChange={(e) => setWebsite(e.target.value)} />
          <Input value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>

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
  user,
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
          ) : user ? (
            <UpdateUser handleCloseDialog={handleCloseDialog} user={user} />
          ) : null}
        </DialogPanel>
      </div>
    </HDialog>
  );
};

export default Dialog;
