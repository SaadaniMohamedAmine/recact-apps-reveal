import React, { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { getUserById } from "../actions";
import Spinner from "./Spinner";
import User from "./User";

const Investigate = () => {
  const [userId, setUserId] = useState(1);
  const [lastFetchedId, setLastFetchedId] = useState(null);


  const handleChangeUserInput = (e) => {
    setUserId(Number(e.target.value));
  };

  //The useSuspenseQuery is used to guarantee the data won't be undefined 
  const { data, isLoading, refetch } = useSuspenseQuery({
    queryKey: ["user"],
    queryFn: () => getUserById(userId),
    enabled: false,
  });

 const handleClick = async () => {
    if (userId !== lastFetchedId) {
      await refetch();
      setLastFetchedId(userId);
    }
  };


  return (
    <div className="mt-20 px-30">
      <h1 className="text-xl text-gray-400 mb-5 font-bold flex justify-between">
        <span>Select the id of the user Please !</span>
      </h1>
      <div className="flex items-center gap-6">
        <input
          type="number"
          id="user-id"
          name="user-id"
          value={userId}
          onChange={handleChangeUserInput}
          min={1}
          max={10}
          className=" bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:ring-2 focus:bg-transparent focus:ring-indigo-200 focus:border-indigo-500 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        />
        <button
          onClick={handleClick}
          className="ml-4 cursor-pointer inline-flex text-gray-100 bg-gray-900 border-0 py-2 px-6 focus:outline-none hover:bg-gray-100 hover:text-gray-900 rounded text-lg"
        >
          Get User details
        </button>
      </div>
      <div className="mt-12">
        {isLoading && <Spinner />}
        <div className="w-96">
          {data && <User user={data} />}
        </div>
      </div>
    </div>
  );
};

export default Investigate;
