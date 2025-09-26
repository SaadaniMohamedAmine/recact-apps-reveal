import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { IoIosPersonAdd } from "react-icons/io";
import { getAllUsers } from "../actions";
import Spinner from "./Spinner";
import User from "./User";
import AddNewUser from "./AddNewUser";

const Users = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenDialog = () => setIsOpen(true);

  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: () => getAllUsers(),
    refetchOnWindowFocus: false,
    refetchOnMount: false
  });
  return (
    <div className="px-30 py-24">
      <div className="flex justify-between items-center">
        <h1 className="text-gray-400 font-bold text-xl">All Users</h1>
        <button
          className="inline-flex items-center bg-gray-800 border-0 px-3 focus:outline-none hover:bg-gray-700 rounded  mt-4 md:mt-0 cursor-pointer py-2 text-sm text-white"
          onClick={handleOpenDialog}
        >
          <IoIosPersonAdd />
        </button>
      </div>
      <hr className="my-4 text-gray-400" />
      {isLoading && <Spinner />}
      <div className="grid grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {users && users.map((user) => <User user={user?? {}} key={user.id} />)}
      </div>
      <AddNewUser isOpen={isOpen} setIsOpen={setIsOpen} />
    </div>
  );
};

export default Users;
