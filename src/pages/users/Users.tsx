import { type JSX } from "react";
import { useQuery } from "@tanstack/react-query";
import Spinner from "../../components/Spinner";
import User from "../../components/User";
import type { User as UserType } from "../../types";
import { getAllUsers } from "../../api";

const Users = (): JSX.Element => {
  const {
    data: users,
    isLoading,
    isError,
    error,
  } = useQuery<UserType[], Error>({
    queryKey: ["users"],
    queryFn: getAllUsers,
    staleTime: 1000 * 60 * 5, // 5 minutes cache
    retry: 2, // retry twice on failure
  });

  if (isLoading) return <Spinner />;
  if (isError) return <p className="text-red-500">Error: {error.message}</p>;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {users?.map((user) => (
        <User user={user} />
      ))}
    </div>
  );
};

export default Users;
