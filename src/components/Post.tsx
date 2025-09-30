import React, { JSX } from "react";
import type { Post } from "../types";

type PostProps = {
  post: Post;
};

const Post = ({ post }: PostProps): JSX.Element => {
  return (
    <div className="bg-white rounded-lg shadow p-4 space-y-2">
      <h3 className="text-lg font-semibold">{post.title}</h3>
      <p className="text-sm text-gray-700">{post.body}</p>
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>
          {post.createdAt ? new Date(post.createdAt).toLocaleString() : ""}
        </span>
        <span>❤️ {post.likes ?? 0}</span>
      </div>
    </div>
  );
};

export default Post;
