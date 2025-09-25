import React from "react";
import Header from "./components/Header";
import { Route, Routes } from "react-router";
import Home from "./components/Home";
import Users from "./components/Users";
import Layout from "./components/Layout";
import Invest from "./components/Invest";

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route index element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/invest" element={<Invest />} />
      </Routes>
    </Layout>
  );
};

export default App;
