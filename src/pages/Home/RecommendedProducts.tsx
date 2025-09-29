import React, { useContext, type JSX } from "react";
import { Link } from "react-router";
import { ProdsContext } from "../../ProductsContext";
import { type Glass } from "../../data";

const RecommendedProducts = (): JSX.Element => {
  const { glasses } = useContext(ProdsContext)!;
  return (
    <div className="mt-16 px-10">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Recommended Products</h1>
        <Link to="/recommended" className="underline font-bold text-sm">
          See all
        </Link>
      </div>
      <div className="mt-20 grid grid-cols-4 gap-10">
        {glasses.map(
          (item: Glass): JSX.Element => (
            <div className=" p-4 w-full border border-gray-200 rounded-md">
              <a className="block relative rounded bg-gray-100">
                <img
                  alt="ecommerce"
                  className="object-cover object-center w-full h-full block cursor-pointer transition-transform duration-400 ease-in-out transform hover:scale-120"
                  src={item.image}
                />
              </a>
              <div className="mt-4">
                <h3 className="text-gray-500 text-xs tracking-widest title-font mb-1">
                  {item.brand}
                </h3>
                <h2 className="text-white title-font text-lg font-medium">
                  {item.name}
                </h2>
                <p className="mt-1">${item.price}.00</p>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default RecommendedProducts;
