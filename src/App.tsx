import React, { type JSX } from "react";
import {Routes, Route} from "react-router"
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
    </Layout>
  );
};

export default App;
