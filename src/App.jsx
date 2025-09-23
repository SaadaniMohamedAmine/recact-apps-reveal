import React from "react";
import { Routes, Route } from "react-router";
import Home from "./components/Home";
import Featured from "./components/Featured";
import Login from "./components/Login";
import Recommended from "./components/Recommended";
import Register from "./components/Register";
import Shop from "./components/Shop";
import Layout from "./components/Layout";

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="recommended" element={<Recommended />} />
        <Route path="featured" element={<Featured />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Routes>
    </Layout>
  );
};

export default App;
