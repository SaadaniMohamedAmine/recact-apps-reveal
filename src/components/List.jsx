import React from "react";
import Task from "./Task";

const List = ({ tasks, removeTask, handleCheckTask, updateTask }) => {
  return (
    <div className="flex flex-col w-full">
      {tasks.length ? (
        tasks.map((task) => (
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
