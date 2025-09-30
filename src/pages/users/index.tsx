import React, { type JSX } from "react";
import Users from "./Users";

const index = (): JSX.Element => {
  return (
    <div className="p-20 bg-gray-200">
      <h1 className="font-bold text-xl text-gray-500">I am the Users page</h1>
      <p className="my-10">
        <Users />
      </p>
    </div>
  );
};

export default index;
