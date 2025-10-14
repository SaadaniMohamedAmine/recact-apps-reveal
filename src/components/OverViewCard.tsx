import React, { JSX } from "react";

type OverViewType = {
  growth: number; // taken from todayFollowers of Instagram
  icon: string;
  pageViews: string;
};

type OverviewTypeProps = {
  over: OverViewType;
};

const OverViewCard = ({ over }: OverviewTypeProps): JSX.Element => {
  const { growth, icon } = over;
  return (
    <div className="p-4" data-testid="overview-card-container">
      <div className="border border-gray-700 border-opacity-75 p-6 rounded-lg bg-gray-800 dark:bg-gray-900 transition">
        <div className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-gray-700 dark:bg-gray-800 text-indigo-400 mb-4">
          <img src={icon} alt="" className="w-5" data-testid="over-image" />
        </div>
        <h2 className="text-lg text-white dark:text-gray-100 font-medium title-font mb-2">
          {growth}
        </h2>
        <p className="text-base flex justify-center items-center gap-1/2 flex-col">
          {over.growth > 0 ? (
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="green"
              xmlns="http://www.w3.org/2000/svg"
              data-testid="arrow-up"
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
              data-testid="arrow-down"
            >
              <path d="M12 22l7-7h-4V8h-6v7H5l7 7z" />
            </svg>
          )}
        </p>
      </div>
    </div>
  );
};

export default OverViewCard;
