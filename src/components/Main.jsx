import React from "react";

const getAllUsers = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();
  return users;
};

const Main = () => {
  return (
    <div>
      <div className="mt-20 px-30">
        <div>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate
          perferendis dolorum explicabo, qui expedita quod fugiat vero suscipit
          esse facilis aspernatur saepe non, accusantium, enim earum! Veniam
          velit impedit ullam.
        </div>
      </div>
    </div>
  );
};

export default Main;
