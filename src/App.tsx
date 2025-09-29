import React, { type JSX } from "react";
import Layout from "./components/Layout";

const App = (): JSX.Element => {
  return (
    <Layout>
      <div className="min-h-[518px] bg-gray-100 p-20">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Obcaecati,
        doloremque libero. Dolorem debitis iste in mollitia. Veniam est nulla ea
        non, quisquam suscipit, voluptatem quos ex doloribus veritatis iusto
        provident!
      </div>
    </Layout>
  );
};

export default App;
