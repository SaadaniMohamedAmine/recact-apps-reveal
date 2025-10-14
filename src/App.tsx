import React, { useState, useEffect, JSX } from "react";
import Main from "./components/Main";
import Header from "./components/Header";

const App = ():JSX.Element => {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);
  return (
    <>
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Main />
    </>
  );
};

export default App;
