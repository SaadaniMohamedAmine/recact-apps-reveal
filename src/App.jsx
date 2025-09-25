import React, { Suspense } from "react";
import { Routes, Route } from "react-router";
import Main from "./components/Main";
import Users from "./components/Users";
import Investigate from "./components/Investigate";
import Layout from "./components/Layout";
import Spinner from "./components/Spinner";

const App = () => {
  return (
    <Layout>
      <Suspense fallback={<Spinner />}>
        <Routes>
          <Route index element={<Main />} />
          <Route path="users" element={<Users />} />
          <Route path="investigate" element={<Investigate />} />
        </Routes>
      </Suspense>
    </Layout>
  );
};

export default App;
