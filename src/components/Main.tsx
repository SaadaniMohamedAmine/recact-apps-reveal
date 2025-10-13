import React from "react";

const socialStats = [
  {
    name: "Instagram",
    userName: "@osvaldo",
    followers: "4550",
    todayFollowers: 30,
    icon: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png",
  },
  {
    name: "Facebook",
    userName: "@osvaldoFB",
    followers: "10230",
    todayFollowers: -50,
    icon: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
  },
  {
    name: "Twitter",
    userName: "@osvaldoTw",
    followers: "8730",
    todayFollowers: 20,
    icon: "https://cdn-icons-png.flaticon.com/512/733/733579.png",
  },
  {
    name: "YouTube",
    userName: "@osvaldoYT",
    followers: "12500",
    todayFollowers: 100,
    icon: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
  },
];

const overviewStats = [
  {
    growth: 30, // taken from todayFollowers of Instagram
    icon: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png",
    pageViews: "4550", // taken from followers of Instagram
  },
  {
    growth: -50, // todayFollowers of Facebook
    icon: "https://cdn-icons-png.flaticon.com/512/733/733547.png",
    pageViews: "10230", // followers of Facebook
  },
  {
    growth: 20, // todayFollowers of Twitter
    icon: "https://cdn-icons-png.flaticon.com/512/733/733579.png",
    pageViews: "8730", // followers of Twitter
  },
  {
    growth: -100, // todayFollowers of YouTube
    icon: "https://cdn-icons-png.flaticon.com/512/1384/1384060.png",
    pageViews: "12500", // followers of YouTube
  },
];

const Main = () => {
  return (
    <section className="text-gray-400 bg-gray-900 body-font min-h-[90svh] dark:bg-gray-950 dark:text-gray-300">
      <div className="container mx-auto flex px-5 py-24 items-center justify-center flex-col">
        <div className="text-center lg:w-2/3 w-full">
          <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-white dark:text-gray-100">
            Social Media Dashboard
          </h1>
          <p className="my-5">Total Followers: 23,004</p>
          <hr className="text-gray-700 mb-5 dark:text-gray-600" />

          {/* Social Stats */}
          <div className="grid grid-cols-4 gap-3 flex-wrap">
            {socialStats.map((stat) => (
              <div className="p-4" key={stat.name}>
                <div className="border border-gray-700 border-opacity-75 p-6 rounded-lg bg-gray-800 dark:bg-gray-900 transition">
                  <div className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-gray-700 dark:bg-gray-800 text-indigo-400 mb-4">
                    <img src={stat.icon} alt={stat.name} className="w-5" />
                  </div>
                  <h2 className="text-lg text-white dark:text-gray-100 font-medium title-font mb-2">
                    {stat.followers}
                  </h2>
                  <p className="text-base flex justify-center items-center gap-1/2 flex-col">
                    {stat.todayFollowers > 0 ? (
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="green"
                        xmlns="http://www.w3.org/2000/svg"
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
                      >
                        <path d="M12 22l7-7h-4V8h-6v7H5l7 7z" />
                      </svg>
                    )}
                    <span>{stat.todayFollowers}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Overview Today */}
          <div className="my-5 text-xl font-bold">
            <h1 className="text-left dark:text-gray-200">Overview Today</h1>
            <div className="grid grid-cols-4 gap-3 flex-wrap">
              {overviewStats.map((over, idx) => (
                <div className="p-4" key={idx}>
                  <div className="border border-gray-700 border-opacity-75 p-6 rounded-lg bg-gray-800 dark:bg-gray-900 transition">
                    <div className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-gray-700 dark:bg-gray-800 text-indigo-400 mb-4">
                      <img src={over.icon} alt="" className="w-5" />
                    </div>
                    <h2 className="text-lg text-white dark:text-gray-100 font-medium title-font mb-2">
                      {over.growth}
                    </h2>
                    <p className="text-base flex justify-center items-center gap-1/2 flex-col">
                      {over.growth > 0 ? (
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="green"
                          xmlns="http://www.w3.org/2000/svg"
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
                        >
                          <path d="M12 22l7-7h-4V8h-6v7H5l7 7z" />
                        </svg>
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Main;
