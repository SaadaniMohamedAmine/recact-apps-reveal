import React, { useState } from "react";
import List from "./List";
import AddTask from "./AddTask";
import { ToastContainer } from "react-toastify";

const fakeTasks = [
  {
    id: 1,
    title: "Finish React project",
    done: false,
    date: "1:45 PM, 09/21/2025",
  },
];

const Main = () => {
  const [tasks, setTasks] = useState(fakeTasks);
  // Add new Task
  const addNewTask = (task) => {
    setTasks((tasks) => [...tasks, task]);
  };
  //Remove task
  const removeTask = (id) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  //check task
  const handleCheckTask = (task) => {
    setTasks((prevTasks) =>
      prevTasks.map((item) =>
        item.id === task.id ? { ...item, status: !item.status } : item
      )
    );
  };

const updateTask = (task, { title, status }) => {
  setTasks((prevTasks) =>
    prevTasks.map((item) =>
      item.id === task.id ? { ...item, title, status } : item
    )
  );
};

  return (
    <section className="text-gray-400 bg-gray-900 body-font min-h-screen">
      <div
        className="container mx-auto flex px-5 py-24 md:flex-row flex-col items-center"
        bis_skin_checked="1"
      >
        <div
          className=" flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center"
          bis_skin_checked="1"
        >
          <h1 className="title-font sm:text-4xl text-3xl mb-4 font-medium text-white">
            Todo App List
          </h1>
          <p className="mb-8 leading-relaxed">
            This is a modern To-Do application designed to help users stay
            organized and productive. With this app, users can easily add new
            tasks, update existing ones, delete tasks they no longer need, and
            mark tasks as achieved once completed. It provides a simple yet
            effective way to manage daily activities and keep track of progress
            in a structured manner.
          </p>
          <div className="py-5">
            <AddTask addNewTask={addNewTask} />
          </div>
          <List
            tasks={tasks}
            removeTask={removeTask}
            handleCheckTask={handleCheckTask}
            updateTask={updateTask}
          />
          <p className="text-sm mt-2 text-gray-500 mb-8 w-full">
            Made By Saadani Mohamed Amine
          </p>
          <div
            className="flex lg:flex-row md:flex-col text-gray-300"
            bis_skin_checked="1"
          ></div>
        </div>
        <div
          className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6"
          bis_skin_checked="1"
        ></div>
      </div>
      <ToastContainer />
    </section>
  );
};

export default Main;
