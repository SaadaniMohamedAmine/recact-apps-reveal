import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "../actions";
import Spinner from "./Spinner";
import User from "./User";

const Users = () => {

  const { data, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: getAllUsers,
  });

  return (
    <div>
      <div className="mt-20 px-30">
        <h1 className="text-xl text-gray-400 mb-5 font-bold flex justify-between">
          <span>All the users</span>
        </h1>
        <div>
          {isLoading && <Spinner />}
          <div className="py-5 grid  lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 gap-5">
            {
               data && data.map(user => (
                    <User  user={user} key={user.id}/>
                ))
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default Users;
