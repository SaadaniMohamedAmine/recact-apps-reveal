import { type JSX, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Spinner from "../../components/Spinner";
import User from "../../components/User";
import type { User as UserType } from "../../types";
import { getAllUsers, getUsersPage } from "../../api";
import Input from "../../components/Input";

const USERS_PER_PAGE = 3;

const Users = (): JSX.Element => {
  //Query to get all users
  const {
    data: users,
    isLoading,
    isError,
    error,
    isFetching,
  } = useQuery<UserType[], Error>({
    queryKey: ["users"],
    queryFn: () => getUsersPage({ page, limit: USERS_PER_PAGE }),
    staleTime: 1000 * 60 * 5, // 5 minutes cache
    retry: 2, // retry twice on failure
  });

  // Page state
  const [page, setPage] = useState(1);
  //Search and filter users through the input
  const [searchName, setSearchName] = useState<string>("");
  const handleSearchName = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearchName(e.target.value);

  const filteredUsers = users?.filter((user) =>
    user.name.toLowerCase().includes(searchName.toLowerCase())
  );

  if (isLoading) return <Spinner />;
  if (isError) return <p className="text-red-500">Error: {error.message}</p>;
  return (
    <div>
      <div className="flex justify-center items-center gap-4 bg-gray-300 rounded-md p-2 mb-10 w-1/2 mx-auto">
        <h1 className="text-xl font-bold text-gray-500">
          Type the name to search:
        </h1>
        <Input value={searchName} onChange={handleSearchName} />
      </div>
      {filteredUsers && filteredUsers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-20">
          {filteredUsers.map((user) => (
            <User key={user.id} user={user} />
          ))}
        </div>
      ) : (
        <h1 className="text-xl font-bold text-gray-500 text-center mt-6">
          No user found for "{searchName}"
        </h1>
      )}
      {/* Pagination */}
      <div className="flex justify-center mt-8 gap-4">
        <button
          onClick={() => setPage((old) => Math.max(old - 1, 1))}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
        >
          Previous
        </button>
        <span className="px-4 py-2 font-bold">{page}</span>
        <button
          onClick={() => setPage((old) => old + 1)}
          disabled={users && users?.length < USERS_PER_PAGE}
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {isFetching && (
        <p className="text-center mt-2 text-gray-500">Loading...</p>
      )}
    </div>
  );
};

export default Users;
