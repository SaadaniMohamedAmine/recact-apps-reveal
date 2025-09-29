import React, { type JSX } from "react";

type InputProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const Input = ({ value, onChange }: InputProps): JSX.Element => {
  return (
    <input
      type="text"
      id="footer-field"
      placeholder="Name here !"
      name="footer-field"
      value={value}
      onChange={onChange}
      className=" bg-gray-300 rounded border bg-opacity-40 border-gray-400 focus:bg-transparent focus:ring-2 focus:ring-indigo-900 focus:border-indigo-500 text-base outline-none text-gray-800 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
    />
  );
};

export default Input;
