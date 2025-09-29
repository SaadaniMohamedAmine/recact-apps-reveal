import React, { type JSX } from "react";
import {Routes, Route} from "react-router"
import {ToastContainer} from "react-toastify"
import Layout from "./components/Layout";
import Home from "./pages/home"
import Users from "./pages/users"

const App = (): JSX.Element => {
  return (
    <Layout>
      <Routes>
        <Route index element={<Home />} />
        <Route path="users" element={<Users />} />
      </Routes>
      <ToastContainer />
    </Layout>
  );
};

export default App;
