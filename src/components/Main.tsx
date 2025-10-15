import React, { useState } from "react";
import List from "./List";
import AddTask from "./AddTask";
import { ToastContainer } from "react-toastify";
import { Task as TaskType } from "../types";

const fakeTasks = [
  {
    id: 1,
    title: "Finish React project",
    status: false,
    date: "1:45 PM, 09/21/2025",
  },
];

const Main = () => {
  const [tasks, setTasks] = useState<TaskType[]>(fakeTasks);
  // Add new Task
  const addNewTask = (task: TaskType) => {
    setTasks((tasks) => [...tasks, task]);
  };
  //Remove task
  const removeTask = (id: number) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  //check task
  const handleCheckTask = (task: TaskType) => {
    setTasks((prevTasks) =>
      prevTasks.map((item) =>
        item.id === task.id ? { ...item, status: !item.status } : item
      )
    );
  };

  const updateTask = (
    task: TaskType,
    { title, status }: { title:string; status:boolean }
  ) => {
    setTasks((prevTasks) =>
      prevTasks.map((item) =>
        item.id === task.id ? { ...item, title, status } : item
      )
    );
  };

  return (
    <section className="text-gray-400 bg-gray-800 body-font min-h-screen">
      <div className="w-full flex px-5 py-24 justify-center md:items-center flex-col items-center">
        <div className="max-w-4xl flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center rounded-md p-10 shadow-2xl bg-gray-900">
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
            //@ts-ignore
            removeTask={removeTask}
            handleCheckTask={handleCheckTask}
            updateTask={updateTask}
          />
          <p className="text-sm text-center mt-10 text-gray-500 mb-8 w-full">
            Made By Saadani Mohamed Amine
          </p>
          <div className="flex lg:flex-row md:flex-col text-gray-300"></div>
        </div>
        <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6"></div>
      </div>
      <ToastContainer />
    </section>
  );
};

export default Main;
