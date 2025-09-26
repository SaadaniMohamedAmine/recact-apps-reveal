import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Dialog from "./Dialog";
import { updateUser } from "../actions";

const UpdateUser = ({ isOpen, setIsOpen, user }) => {
  const [formData, setFormData] = useState({
    name: user.name,
    username: user.username,
    email: user.email,
    id: user.id,
    country: user.country,
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const queryClient = useQueryClient();

  const updateMutation = useMutation({
  mutationFn: updateUser,
  onMutate: async (updatedUser) => {
    await queryClient.cancelQueries(["users"]);

    const previousUsers = queryClient.getQueryData(["users"]);

    queryClient.setQueryData(["users"], (old = []) =>
      old.map((u) => (u.id === updatedUser.id ? { ...u, ...updatedUser } : u))
    );

    return { previousUsers };
  },
  onError: (err, updatedUser, context) => {
    queryClient.setQueryData(["users"], context.previousUsers);
    toast.error("Failed to update user: " + err.message);
  },
  onSuccess: (updatedUser) => {
    // ✅ Success actions
    toast.success(`User ${updatedUser.name} updated successfully!`);
    setIsOpen(false); // close modal or form
  },
  onSettled: () => {
    queryClient.invalidateQueries(["users"]);
  },
});


const handleUpdate = (e) => {
  e.preventDefault() ;
  updateMutation.mutate(formData) 
  toast.su
  setIsOpen(false)

};

  return (
    <Dialog
      title="Update existing user "
      isOpen={isOpen}
      setIsOpen={setIsOpen}
    >
      <div>
        <form className="space-y-4" onSubmit={handleUpdate}>
          {/* Name Input */}
          <div>
            <label htmlFor="name" className="mb-2 block text-gray-300 text-sm ">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full bg-gray-100 rounded border bg-opacity-40 border-gray-700 focus:bg-transparent focus:ring-2 focus:ring-indigo-900 focus:border-indigo-500 text-base outline-none text-black py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
            />
          </div>

          {/* Username Input */}
          <div>
            <label
              htmlFor="username"
              className="block text-gray-300 text-sm mb-2"
            >
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              className="w-full bg-gray-100 rounded border bg-opacity-40 border-gray-700 focus:bg-transparent focus:ring-2 focus:ring-indigo-900 focus:border-indigo-500 text-base outline-none text-black py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
            />
          </div>

          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-gray-300 text-sm mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full bg-gray-100 rounded border bg-opacity-40 border-gray-700 focus:bg-transparent focus:ring-2 focus:ring-indigo-900 focus:border-indigo-500 text-base outline-none text-black py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
            />
          </div>
           {/* Country Input */}
          <div>
            <label
              htmlFor="country"
              className="block text-gray-300 text-sm mb-2"
            >
              Country
            </label>
            <input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
              className="w-full bg-gray-100 rounded border bg-opacity-40 border-gray-700 focus:bg-transparent focus:ring-2 focus:ring-indigo-900 focus:border-indigo-500 text-base outline-none text-black py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
            />
          </div>
          <hr className="text-gray-400 " />
          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full bg-gray-800 border-0 px-3 focus:outline-none hover:bg-gray-700 rounded  mt-4 md:mt-0 cursor-pointer py-2 text-sm text-white"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </Dialog>
  );
};

export default UpdateUser;
