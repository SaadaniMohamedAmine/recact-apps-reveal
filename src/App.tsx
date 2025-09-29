import React, { useContext, type JSX } from "react";
import { Routes, Route } from "react-router";
import { ToastContainer } from "react-toastify";
import Home from "./pages/Home";
import Featured from "./components/Featured";
import Login from "./components/Login";
import Recommended from "./components/Recommended";
import Register from "./components/Register";
import Shop from "./pages/Shop";
import Layout from "./components/Layout";
import Basket from "./components/Basket";
import ProtectedRoute from "./components/ProtectedRoute";
import { ProdsContext } from "./ProductsContext";

const App = ():JSX.Element => {
  const { openBasket } = useContext(ProdsContext)!;
  return (
    <div className="relative">
      <Layout>
        <Routes>
          <Route index element={<Home />} /> {/* public */}
          <Route path="shop" element={<Shop />} />
          <Route path="recommended" element={<Recommended />} />
          <Route path="featured" element={<Featured />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Routes>
      </Layout>
      {openBasket && <Basket />}
      <ToastContainer />
    </div>
  );
};

export default App;
