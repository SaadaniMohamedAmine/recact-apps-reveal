import React from "react";
import { TiUserDelete } from "react-icons/ti";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUser } from "../actions"; // make sure the path is correct
import { toast } from "react-toastify";
const User = ({ user }) => {
  const queryClient = useQueryClient();

  // Delete mutation
  const mutation = useMutation({
    mutationFn: ()=>deleteUser(user.id),
    onSuccess: () => {
      // Refetch or update cache
      queryClient.invalidateQueries(["users"]);
      toast.success(`User ${user.name} deleted successfully!`);
    },
    onError: (error) => {
      toast.error("Failed to delete user: " + error.message);
    },
  });

  const handleDelete = (id) => {
    mutation.mutate(id);
  };
  return (
    <div className="max-w-sm w-full bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-2xl transition duration-300">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-4">
        <div className="p-2 text-sm text-center rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white  font-bold shadow-md">
          {user.name
            .split(" ")
            .map((word) => word[0])
            .join("")}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-800">{user.name}</h2>
          <p className="text-sm text-gray-500">@{user.username}</p>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-3 text-sm text-gray-600">
        <p>
          <span className="font-medium text-gray-800 text-xs">Email:</span>{" "}
          {user.email}
        </p>
        <p>
          <span className="font-medium text-gray-800">Country:</span>{" "}
          {user.country}
        </p>
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between text-xs text-gray-500">
        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 font-medium text-xs">
          ID: {user.id}
        </span>
        <button className="bg-red-100 p-1  rounded-sm text-red-400 cursor-pointer" 
        onClick={()=>handleDelete(user.id)}>
          <TiUserDelete className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
};

export default User;
