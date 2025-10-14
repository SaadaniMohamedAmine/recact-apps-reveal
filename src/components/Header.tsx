import React, { useEffect, type JSX } from "react";
import { Switch } from "@headlessui/react";

type HeaderProps = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
};

const Header = ({ darkMode, setDarkMode }: HeaderProps): JSX.Element => {
  const handleOnSwitch = (checked: boolean) => {
    setDarkMode(checked);
    console.log("dark mode is enabled : ", checked);
  };
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);
  return (
    <header className="text-gray-400 bg-gray-900 body-font shadow-lg dark:bg-gray-800 dark:text-gray-200">
      <div className="container mx-auto flex flex-wrap p-2 flex-col md:flex-row items-center justify-between">
        <button className="flex title-font font-medium items-center text-white md:mb-0 ">
          <img
            src="https://api-ninjas-data.s3.us-west-2.amazonaws.com/logos/l191c951ef407c5d4da9c23696fbe3bcdc426bbee.png"
            alt="logo"
            className="w-40"
          />
        </button>
        <nav className="md:ml-auto md:mr-auto flex flex-wrap items-center text-base justify-center">
          <a className="mr-5 hover:text-white">First Link</a>
          <a className="mr-5 hover:text-white">Second Link</a>
          <a className="mr-5 hover:text-white">Third Link</a>
          <a className="mr-5 hover:text-white">Fourth Link</a>
        </nav>
        <Switch
          type="button"
          checked={darkMode}
          onChange={handleOnSwitch}
          className="cursor-pointer mx-5 group inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition data-checked:bg-indigo-500 data-checked:text-white"
        >
          <span
            className={`size-4 translate-x-1 rounded-full bg-indigo-700 transition group-data-checked:translate-x-6 ${
              darkMode ? "bg-white" : ""
            }`}
          />
        </Switch>
        <button className="inline-flex items-center bg-gray-800 border-0 rounded-full focus:outline-none hover:bg-gray-700 text-base mt-4 md:mt-0" type="button">
          <img
            src="https://randomuser.me/api/portraits/med/women/2.jpg"
            alt="user"
            className="rounded-full w-12"
          />
        </button>
      </div>
    </header>
  );
};

export default Header;
