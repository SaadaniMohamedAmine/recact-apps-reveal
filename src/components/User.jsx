import React from 'react'

const User = ({user}) => {
  return (
     <div className="max-w-sm w-full bg-white shadow-lg rounded-2xl p-6 border border-gray-100 hover:shadow-2xl transition duration-300">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold shadow-md">
          {user.name[0]}
        </div>
        <div>
          <h2 className="text-lg font-semibold text-gray-800">{user.name}</h2>
          <p className="text-sm text-gray-500">@{user.username}</p>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-3 text-sm text-gray-600">
        <p>
          <span className="font-medium text-gray-800">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-medium text-gray-800">Phone:</span> {user.phone}
        </p>
        <p>
          <span className="font-medium text-gray-800">Website:</span>{" "}
          <a
            href={`https://${user.website}`}
            target="_blank"
            rel="noreferrer"
            className="text-blue-500 hover:underline"
          >
            {user.website}
          </a>
        </p>
        <p>
          <span className="font-medium text-gray-800">Company:</span>{" "}
          {user.company.name}
        </p>
        <p className="text-xs italic text-gray-500">
          "{user.company.catchPhrase}"
        </p>
      </div>

      {/* Footer */}
      <div className="mt-5 flex items-center justify-between text-xs text-gray-500">
        <p>
          📍 {user.address.city}, {user.address.street}
        </p>
        <span className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 font-medium">
          ID: {user.id}
        </span>
      </div>
    </div>
  )
}

export default User