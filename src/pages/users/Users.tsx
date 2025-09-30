import { type JSX, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Spinner from "../../components/Spinner";
import User from "../../components/User";
import type { User as UserType } from "../../types";
import { getAllUsers } from "../../api";
import Input from "../../components/Input";

const Users = (): JSX.Element => {
  //Query to get all users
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

  //Search and filter users through the input
  const [searchName, setSearchName] = useState<string>("");
  const handleSearchName = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSearchName(e.target.value);

  const filteredUsers = users?.filter((user) =>
    user.name.toLowerCase().includes(searchName.toLowerCase())
  );

  const [currentPage, setCurrentPage] = useState<number>(1);
  const usersPerPage = 3;

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers?.slice(indexOfFirstUser, indexOfLastUser);

  const totalPages = filteredUsers
    ? Math.ceil(filteredUsers.length / usersPerPage)
    : 0;

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));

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
      {currentUsers && currentUsers.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 px-20">
            {currentUsers.map((user) => (
              <User key={user.id} user={user} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-md ${
                currentPage === 1
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
            >
              Prev
            </button>
            <span className="text-gray-700 font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-md ${
                currentPage === totalPages
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <h1 className="text-xl font-bold text-gray-500 text-center mt-6">
          No user found for "{searchName}"
        </h1>
      )}
    </div>
  );
};

export default Users;
