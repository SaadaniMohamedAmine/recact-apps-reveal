import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import Dialog from "./Dialog";
import { addNewUser } from "../actions";

const AddNewUser = ({ isOpen, setIsOpen }) => {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    id: uuidv4(),
    country: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  //Handle pst request

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationKey: ["addUser"],
    mutationFn: () => addNewUser(formData),
    onSuccess: (data) => {
      // Invalidate and refetch users list
      queryClient.invalidateQueries(["users"]);
      toast.success("New User is added !!!");
      console.log("the data from the request is :", data)
      setIsOpen(false);
    },
    onError: (error) => {
      toast.error("Error adding user: " + error.message);
    },
  });

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    // Add new user via mutation
    mutation.mutate(formData);
    // Clear form
    // setFormData({ name: "", username: "", email: "", country: "", id: uuidv4() });
  };

  return (
    <Dialog
      title="Add new User to the list"
      isOpen={isOpen}
      setIsOpen={setIsOpen}
    >
      <div>
        <form onSubmit={handleSubmit} className="space-y-4">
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

export default AddNewUser;
