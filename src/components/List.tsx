import React from "react";
import Task from "./Task";
import { ListProps,Task as TaskType } from "../types";

const List = ({
  tasks,
  removeTask,
  handleCheckTask,
  updateTask,
}: ListProps) => {
  return (
    <div className="flex flex-col w-full">
      {tasks.length ? (
        tasks.map((task: TaskType) => (
          <Task
            key={task.id}
            task={task}
            removeTask={removeTask}
            handleCheckTask={handleCheckTask}
            updateTask={updateTask}
          />
        ))
      ) : (
        <p className="my-10">No Tasks here !</p>
      )}
    </div>
  );
};

export default List;
