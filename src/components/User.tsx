import React, { type JSX } from "react";
import { useNavigate } from "react-router";
import {
  FaUser,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaPhone,
  FaBriefcase,
  FaTrashAlt,
  FaEdit,
} from "react-icons/fa";
import type { User } from "../types";

type UserProps = {
  user: User;
};

const User = ({ user }: UserProps): JSX.Element => {
  const navigate = useNavigate();
  const handleNavigateToInvestPage = () =>
    navigate(`/investigate/${user.id}`, { state: user });
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
  return (
    <div
      className="cursor-pointer bg-white rounded-2xl shadow-lg overflow-hidden w-full max-w-sm mx-auto transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
      onClick={handleNavigateToInvestPage}
    >
      {/* Header with gradient & initials */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 h-20 flex items-center justify-center">
        <div className="bg-white rounded-full w-12 h-12 flex items-center justify-center text-md font-bold text-gray-800 shadow-md">
          {initials}
        </div>
      </div>

      {/* User info */}
      <div className="p-6 space-y-3 text-sm">
        {/* Name & Username */}
        <div>
          <h2 className="text-md font-semibold text-gray-800">{user.name}</h2>
          <p className="text-gray-500 text-xs">@{user.username}</p>
        </div>

        {/* Email */}
        <div className="flex items-center text-gray-700 text-sm">
          <FaEnvelope className="mr-2 text-red-500" />
          <span>{user.email}</span>
        </div>

        {/* Location */}
        <div className="flex items-center text-gray-700 text-sm">
          <FaMapMarkerAlt className="mr-2 text-green-500" />
          <span>
            {user.city}, {user.country}
          </span>
        </div>

        {/* Profession */}
        <div className="flex items-center text-gray-700">
          <FaBriefcase className="mr-2 text-yellow-500" />
          <span>{user.profession}</span>
        </div>

        {/* Website */}
        {user.website && (
          <div className="flex items-center text-gray-700">
            <FaGlobe className="mr-2 text-purple-500" />
            <a
              href={user.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {user.website}
            </a>
          </div>
        )}

        {/* Phone */}
        {user.phone && (
          <div className="flex items-center text-gray-700">
            <FaPhone className="mr-2 text-indigo-500" />
            <span>{user.phone}</span>
          </div>
        )}
      </div>
      <div className="flex justify-end gap-3 py-2 px-5">
        <button
          // onClick={() => handleDelete(user.id)}
          className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 cursor-pointer"
        >
          <FaTrashAlt />
        </button>
        <button
          // onClick={() => handleUpdate(user.id)}
          className="p-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 cursor-pointer"
        >
          <FaEdit />
        </button>
      </div>
    </div>
  );
};

export default User;
