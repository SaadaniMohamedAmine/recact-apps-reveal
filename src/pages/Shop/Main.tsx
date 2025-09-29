import React, { useContext, type JSX } from "react";
import { ProdsContext } from "../../ProductsContext";
import { Glass } from "../../data";

type MainProps = {
  handleAddToBasket: (item:Glass) => void;
};

const Main = ({ handleAddToBasket }: MainProps): JSX.Element => {
  const { glasses } = useContext(ProdsContext)!;
  const newProds = [...glasses, ...glasses];
  return (
    <div className="mt-15 grid grid-cols-5 gap-5">
      {newProds.map((item) => (
        <div className="p-4 w-full border border-gray-200 rounded-md cursor-pointer group relative overflow-hidden">
          <a className="block relative rounded bg-gray-100">
            <img
              alt="ecommerce"
              className="object-cover object-center w-full h-full block cursor-pointer transition-all duration-500 ease-out transform group-hover:scale-75"
              src={item.image}
            />
          </a>

          {/* Card content */}
          <div className="mt-4 transition-all duration-500 ease-out transform group-hover:scale-95 group-hover:-translate-y-6">
            <h3 className="text-gray-500 text-xs tracking-widest title-font mb-1">
              {item.brand}
            </h3>
            <h2 className="text-white title-font text-lg font-medium">
              {item.name}
            </h2>
            <p className="mt-1">${item.price}.00</p>
          </div>

          {/* Add to Basket button */}
          <button
            className="cursor-pointer bg-black text-white p-2 w-full text-center absolute bottom-0 right-0 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out rounded-b-sm"
            onClick={() => handleAddToBasket(item)}
          >
            Add to Basket
          </button>
        </div>
      ))}
    </div>
  );
};

export default Main;
