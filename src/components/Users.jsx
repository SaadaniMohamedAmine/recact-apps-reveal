import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "../actions";
import Spinner from "./Spinner";
import User from "./User";

const Users = () => {
  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: () => getAllUsers(),
    refetchOnWindowFocus: false,
  });
  return (
    <div className="px-30 py-24">
        <h1 className="mt-10 text-gray-400 font-bold text-xl">All Users</h1> 
        <hr className="my-4 text-gray-400"/>
        {isLoading && <Spinner />}
      <div className="grid grid-cols-4 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {
            users && (
                users.map((user)=> (
                    <User  user={user} key={user.id} />
                ))
            )
        }
      </div>
    </div>
  );
};

export default Users;
