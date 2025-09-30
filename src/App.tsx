import React, { type JSX } from "react";
import { Routes, Route } from "react-router";
import { ToastContainer } from "react-toastify";
import Layout from "./components/Layout";
import Home from "./pages/home";
import Users from "./pages/users";
import Investigate from "./pages/investigate";

const App = (): JSX.Element => {
  return (
    <Layout>
      <Routes>
        <Route index element={<Home />} />
        <Route path="users" element={<Users />} />
        <Route path="/investigate/:id" element={<Investigate />} />
      </Routes>
      <ToastContainer />
    </Layout>
  );
};

export default App;
