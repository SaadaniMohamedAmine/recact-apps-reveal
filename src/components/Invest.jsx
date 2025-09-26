import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import User from "./User";
import { getUSerById } from "../actions";
import Spinner from "./Spinner";
import { toast } from "react-toastify";

const Invest = () => {
  const [id, setId] = useState(1);
  const [lastFetched, setLastFetched] = useState(null);
  const query = useQuery({
    queryKey: ["user", id],
    queryFn: async () => {
      const data = await getUSerById(id);
      if (!data || Object.keys(data).length === 0) {
        toast.error(`No user found for ID ${id}`);
      }
      return data;
    },
    enabled: false, // manual fetching
    retry: false,
  });
  const handleChangeInputId = (e) => setId(Number(e.target.value));
  const handleClick = async () => {
    if (id !== lastFetched) {
      await refetch();
      setLastFetched(id);
    }
  };

  const { data: user, isLoading, refetch } = query;

  return (
    <div className="px-30 py-24">
      <h1 className="mt-10 text-gray-400 font-bold text-xl">Check User</h1>
      <hr className="my-4 text-gray-400" />
      <div className="flex items-center gap-10">
        <input
          type="number"
          min={1}
          max={10}
          value={id}
          onChange={handleChangeInputId}
          className=" bg-gray-300 rounded border bg-opacity-40 border-gray-700 text-black focus:bg-transparent focus:ring-2 focus:ring-indigo-900 focus:border-indigo-500 text-base outline-none py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        />
        <button
          className="inline-flex items-center bg-gray-800 border-0 px-3 focus:outline-none hover:bg-gray-700 rounded  mt-4 md:mt-0 cursor-pointer py-2 text-sm text-white"
          onClick={handleClick}
        >
          Button
          <svg
            fill="none"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            className="w-4 h-4 ml-1"
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M12 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
      {isLoading && <Spinner />}
      <div className="mt-10">
        {user && Object.keys(user).length > 0 ? (
          <User user={user} />
        ) : (
          <h1 className="text-gray-400 font-bold text-xl my-6">
            No User found for this id
          </h1>
        )}
      </div>
    </div>
  );
};

export default Invest;
