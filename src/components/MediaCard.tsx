import React, { type JSX } from "react";

type MediaType = {
  name: string;
  userName: string;
  followers: string;
  todayFollowers: number;
  icon: string;
};

type MediaCardPropsType = {
  media: MediaType;
};

const MediaCard = ({ media }: MediaCardPropsType): JSX.Element => {
  const { name, followers, todayFollowers, icon } = media;
  return (
    <div className="p-4" data-testid="media-card-container">
      <div className="border border-gray-700 border-opacity-75 p-6 rounded-lg bg-gray-800 dark:bg-gray-900 transition">
        <div className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-gray-700 dark:bg-gray-800 text-indigo-400 mb-4">
          <img
            src={icon}
            alt={name}
            className="w-5"
            data-testid="media-card-image"
          />
        </div>
        <h2
          className="text-lg text-white dark:text-gray-100 font-medium title-font mb-2"
          data-testid="media-card-followers"
        >
          {followers}
        </h2>
        <p className="text-base flex justify-center items-center gap-1/2 flex-col">
          {todayFollowers > 0 ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="green"
              xmlns="http://www.w3.org/2000/svg"
              data-testid="media-card-svg-followers-positive"
            >
              <path d="M12 2L5 9h4v7h6V9h4l-7-7z" />
            </svg>
          ) : (
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="red"
              xmlns="http://www.w3.org/2000/svg"
              data-testid="media-card-svg-followers-negative"
            >
              <path d="M12 22l7-7h-4V8h-6v7H5l7 7z" />
            </svg>
          )}
          <span data-testid="media-card-today-followers">{todayFollowers}</span>
        </p>
      </div>
    </div>
  );
};

export default MediaCard;
