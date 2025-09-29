import React, { type JSX } from "react";
import type { User as UserType } from "../../types";
import { useLocation } from "react-router";
import User from "../../components/User";

const Invest = (): JSX.Element => {
  const location = useLocation();
  const stateUser = location.state as UserType | null;

  return (
    <div className="space-y-6">
      {/* Input & Button */}
      <div className="flex flex-col md:flex-row justify-center gap-6 items-center bg-gray-300 p-4 rounded-md">
        <h1 className="text-xl font-bold text-gray-500 text-center md:text-left">
          Hello, I am the details you want to see !
        </h1>
      </div>
      <div>{stateUser && <User user={stateUser} />}</div>
    </div>
  );
};

export default Invest;
