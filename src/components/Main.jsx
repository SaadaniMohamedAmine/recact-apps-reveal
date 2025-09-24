import React, { useState } from "react";
import {ToastContainer, toast} from "react-toastify"

const tabs = [
  {
    title: "STEP 1",
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    correct: "4",
    svg: (
      <svg
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        className="w-5 h-5 mr-3"
        viewBox="0 0 24 24"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
      </svg>
    ),
  },
  {
    title: "STEP 2",
    question: "What is the capital of France?",
    options: ["Paris", "Berlin", "London", "Madrid"],
    correct: "Paris",
    svg: (
      <svg
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        className="w-5 h-5 mr-3"
        viewBox="0 0 24 24"
      >
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
      </svg>
    ),
  },
  {
    title: "STEP 3",
    question: "Which is a JavaScript framework?",
    options: ["React", "Laravel", "Django", "Rails"],
    correct: "React",
    svg: (
      <svg
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        className="w-5 h-5 mr-3"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="5" r="3"></circle>
        <path d="M12 22V8M5 12H2a10 10 0 0020 0h-3"></path>
      </svg>
    ),
  },
  {
    title: "STEP 4",
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correct: "Mars",
    svg: (
      <svg
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        className="w-5 h-5 mr-3"
        viewBox="0 0 24 24"
      >
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"></path>
        <circle cx="12" cy="7" r="4"></circle>
      </svg>
    ),
  },
];

const Main = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");

const handleSelect = (option) => {
  setSelected(option);

  if (option === tabs[activeTab].correct) {
    setScore((prev) => prev + 1);
  }

  setTimeout(() => {
    if (activeTab < tabs.length - 1) {
      setActiveTab((prev) => prev + 1);
      setSelected("");
    } else {
      toast(
        `Quiz finished! Your score is ${
          score + (option === tabs[activeTab].correct ? 1 : 0)
        } / ${tabs.length}`
      );
      setActiveTab(0);
    //   setScore(0);
      setSelected("");
    }
  }, 500);
};
  const resetQuiz = () => {
    setActiveTab(0);
    setScore(0);
    setSelected("");
  };

  return (
    <section className="text-gray-400 bg-gray-900 body-font min-h-screen">
      <div className="container px-5 py-24 mx-auto flex flex-wrap flex-col">
        <h1 className="text-white text-2xl font-medium text-center mb-8">
          Quiz Application
        </h1>

        <div className="flex mx-auto flex-wrap mb-10">
          {tabs.map((tab, index) => (
            <a
              key={index}
              onClick={() => setActiveTab(index)}
              className={`sm:px-6 py-3 w-1/2 sm:w-auto justify-center sm:justify-start border-b-2 title-font font-medium inline-flex items-center leading-none tracking-wider rounded-t cursor-pointer transition-all duration-500 ease-in-out transform
                ${
                  activeTab === index
                    ? "bg-gray-800 border-indigo-500 text-white"
                    : "border-gray-800 hover:text-white"
                }`}
            >
              {tab.svg}
              {tab.title}
            </a>
          ))}
        </div>

        {/* Tab content */}
        <div className="flex flex-col text-center w-full transition-all duration-500 ease-in-out transform">
          <h2 className="text-xl font-medium title-font mb-4 text-white">
            {tabs[activeTab].question}
          </h2>
          <div className="flex flex-col gap-3 max-w-md mx-auto">
            {tabs[activeTab].options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(option)}
                className={`py-2 px-4 rounded-lg border w-full text-white font-medium transition-colors duration-300
                  ${
                    selected
                      ? option === tabs[activeTab].correct
                        ? "bg-green-600 border-green-600"
                        : option === selected
                        ? "bg-red-600 border-red-600"
                        : "bg-gray-800 border-gray-700"
                      : "bg-gray-800 border-gray-700 hover:bg-gray-700"
                  }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Score */}
      </div>
      <div className="fixed bottom-10 right-5 rounded-full bg-gray-800 p-4 w-20 text-indigo-400 flex flex-col inline-flex items-center">
        <span className="block text-white">Score </span>{" "}
        <span>
          {score} / {tabs.length}
        </span>
      </div>
      <div
        className="fixed bottom-12 right-30 rounded-full bg-gray-800 p-4 text-indigo-400 flex flex-col items-center cursor-pointer hover:bg-gray-700 transition-colors duration-300"
        onClick={resetQuiz}
      >
        <span className="text-sm mt-1 text-indigo-300">Reset</span>
      </div>
      <h2 className="text-center">
        Made By Saadani Mohamed Amine
      </h2>
      <ToastContainer />
    </section>
  );
};

export default Main;
