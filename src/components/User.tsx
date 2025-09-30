import React, { useState, type JSX } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import {
  FaUser,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaPhone,
  FaBriefcase,
  FaTrashAlt,
  FaEdit,
} from "react-icons/fa";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { User } from "../types";
import Dialog from "./Dialog";
import { deleteUser } from "../api";

type UserProps = {
  user: User;
};

const User = ({ user }: UserProps): JSX.Element => {
  const navigate = useNavigate();
  const handleNavigateToInvestPage = () =>
    navigate(`/investigate/${user.id}`, { state: user });

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const handleCloseDialog = () => setIsOpen(false);
  const handleOpenDialog = () => setIsOpen(true);

  const [openUpdateDialog, setOpenUpdateDialog] = useState<boolean>(false);
  const handleOpenUpdateDialog = () => setOpenUpdateDialog(true);
  const handleCloseUpdateDialog = () => setOpenUpdateDialog(false);

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();


const queryClient = useQueryClient();
const deleteMutation = useMutation<
  void,          // Return type of mutationFn (deleteUser returns nothing)
  Error,         // Error type
  string         // Variables type (id)
>({
  mutationFn: (id: string) => deleteUser(id),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["users"] });
    setIsOpen(false);
    toast.success("The user has been deleted successfully!");
    navigate("/users");
  },
  onError: (error: Error) => {
    setIsOpen(false);
    toast.error(`Failed to delete the user: ${error.message}`);
  },
});



  const confirmUpdate = () => Function.prototype;

  return (
    <div
      className="cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden w-full max-w-sm mx-auto transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
      onClick={handleNavigateToInvestPage}
    >
      {/* Header with gradient & initials */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 h-20 flex items-center justify-center">
        <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center text-md font-bold text-gray-800 shadow-md">
          {initials}
        </div>
      </div>

      {/* User info */}
      <div className="p-6 space-y-3 text-sm">
        {/* Name & Username */}
        <div>
          <h2 className="text-md font-semibold text-gray-800">{user.name}</h2>
          <p className="text-gray-500 text-xs">@{user.username}</p>
        </div>

        {/* Email */}
        <div className="flex items-center text-gray-700 text-sm">
          <FaEnvelope className="mr-2 text-red-500" />
          <span>{user.email}</span>
        </div>

        {/* Location */}
        <div className="flex items-center text-gray-700 text-sm">
          <FaMapMarkerAlt className="mr-2 text-green-500" />
          <span>
            {user.city}, {user.country}
          </span>
        </div>

        {/* Profession */}
        <div className="flex items-center text-gray-700">
          <FaBriefcase className="mr-2 text-yellow-500" />
          <span>{user.profession}</span>
        </div>

        {/* Website */}
        {user.website && (
          <div className="flex items-center text-gray-700">
            <FaGlobe className="mr-2 text-purple-500" />
            <a
              href={user.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {user.website}
            </a>
          </div>
        )}

        {/* Phone */}
        {user.phone && (
          <div className="flex items-center text-gray-700">
            <FaPhone className="mr-2 text-indigo-500" />
            <span>{user.phone}</span>
          </div>
        )}
      </div>
      <div className="flex justify-end gap-3 py-2 px-5">
        <button
          onClick={handleOpenDialog}
          className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 cursor-pointer"
        >
          <FaTrashAlt />
        </button>
        <button
          onClick={handleOpenUpdateDialog}
          className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 cursor-pointer"
        >
          <FaEdit />
        </button>
      </div>

      {isOpen && (
        <Dialog
          title="Delete User"
          type="delete"
          isOpen={isOpen}
          handleCloseDialog={handleCloseDialog}
          onConfirm={() => deleteMutation.mutate(user.id)}
        />
      )}
      {openUpdateDialog && (
        <Dialog
          title="Update User"
          type="update"
          isOpen={openUpdateDialog}
          handleCloseDialog={handleCloseUpdateDialog}
          onConfirm={confirmUpdate}
        />
      )}
    </div>
  );
};

export default User;
