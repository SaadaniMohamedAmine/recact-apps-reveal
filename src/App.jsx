import React, { useState, useEffect } from "react";
import Main from "./components/Main";
import Header from "./components/Header";

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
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
