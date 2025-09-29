import React, { type JSX, useState } from "react";
import type { User as UserType, Post as PostType } from "../../types";
import { FiEye, FiEyeOff, FiFileText } from "react-icons/fi";
import { useLocation, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import User from "../../components/User";
import Spinner from "../../components/Spinner";
import Post from "../../components/Post";
import { getPostsByUserId } from "../../api";

const Invest = (): JSX.Element => {
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const stateUser = location.state as UserType | null;

  const [showPosts, setShowPosts] = useState<boolean>(false);

  const {
    data: posts,
    isLoading: postsLoading,
    isError: postsError,
    error: postsErrorObj,
  } = useQuery<PostType[], Error>({
    queryKey: ["posts", id],
    queryFn: () => getPostsByUserId(id!),
    enabled: showPosts && !!id,
    staleTime: Infinity,
    //@ts-ignore         // keep posts fresh forever (won't refetch)
    cacheTime: Infinity, // keep cached
    refetchOnWindowFocus: false,
  });

  // UX helpers
  const togglePosts = () => {
    setShowPosts((s) => !s);
    if (!showPosts) {
    // Wait for posts to render
    setTimeout(() => {
      document
        .getElementById("posts-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }
  }

  // If user is not available yet, show spinner or error
  if (postsLoading) return <Spinner />;
  if (postsError)
    return <p className="text-red-500">{postsErrorObj?.message}</p>;

  return (
    <div className="space-y-6">
      {/* Input & Button */}
      <div className="flex flex-col md:flex-row justify-center gap-6 items-center bg-gray-300 p-4 rounded-md">
        <h1 className="text-xl font-bold text-gray-500 text-center md:text-left">
          Hello, I am the details you want to see !
        </h1>
      </div>

      <div>
        <button
          onClick={togglePosts}
          className="absolute bottom-3 right-6 flex items-center gap-2 
             bg-gradient-to-r from-gray-700 via-gray-800 to-gray-900 
             text-white px-4 py-2 rounded-lg shadow-lg 
             hover:from-gray-600 hover:via-gray-700 hover:to-gray-800 
             transition-all"
          aria-pressed={showPosts}
        >
          <FiFileText className="w-5 h-5 text-gray-200" />
          {showPosts ? (
            <FiEyeOff className="w-5 h-5 text-red-400" />
          ) : (
            <FiEye className="w-5 h-5 text-green-400" />
          )}
          <span className="ml-1" />
        </button>
      </div>

      <div className="flex justify-between gap-5 items-center">
        <div>{stateUser && <User user={stateUser} />}</div>

        <hr className="h-56 font-bold w-1 rounded-md bg-gray-500" />

        {/* Posts list */}
        {showPosts && (
          <div className="flex justify-start bg-gray-300 p-4 rounded-md" id="posts-section">
            <div className="w-full max-w-3xl space-y-4">
              {postsLoading && <Spinner />}

              {postsError && (
                <p className="text-red-500">
                  Error loading posts:{" "}
                  {(postsErrorObj as Error | undefined)?.message}
                </p>
              )}
                {/* @ts-ignore */}
              {!postsLoading && !postsError && posts && posts.length === 0 && (
                <h1 className="text-xl font-bold text-gray-500 text-center">
                  No posts found for "this user"
                </h1>
              )}
                {/* @ts-ignore */}
              {!postsLoading && !postsError && posts && posts.length > 0 && (
                <div className="grid grid-cols-3 gap-4">
                  {/* @ts-ignore */}
                  {posts.map((p: PostType) => (
                    <Post key={p.id} post={p} />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Invest;
