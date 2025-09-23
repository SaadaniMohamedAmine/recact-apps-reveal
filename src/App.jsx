import React from "react";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Featured from "./components/Featured";
import Login from "./components/Login";
import Recommended from "./components/Recommended";
import Register from "./components/Register";
import Shop from "./components/Shop";
import Layout from "./components/Layout";
import { ProdsProvider } from "./ProductsContext";

const App = () => {
  return (
    <ProdsProvider>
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
    </ProdsProvider>
  );
};

export default App;
