import React, { useContext } from "react";
import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import Featured from "./components/Featured";
import Login from "./components/Login";
import Recommended from "./components/Recommended";
import Register from "./components/Register";
import Shop from "./pages/Shop";
import Layout from "./components/Layout";
import Basket from "./components/Basket";
import { ProdsContext } from "./ProductsContext";

const App = () => {
  const { openBasket } = useContext(ProdsContext);
  return (
    <div className="relative">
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
      {openBasket && <Basket />}
    </div>
  );
};

export default App;
