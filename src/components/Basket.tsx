import React, { useContext, type JSX } from "react";
import { toast } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faX } from "@fortawesome/free-solid-svg-icons";
import { ProdsContext } from "../ProductsContext";
import { Glass } from "../data";

const Basket = ():JSX.Element => {
  const { glasses, setOpenBasket, setGlasses } = useContext(ProdsContext)!;
  const glassesInBasket = glasses.filter((item) => item.inBasket === true);
  const handleCloseBasket = () => setOpenBasket(false);

  // Remove from Basket
  const handleRemoveFromBasket = (item:Glass):void => {
    setGlasses((prev) =>
      prev.map((prod) =>
        prod.id === item.id ? { ...prod, inBasket: false } : prod
      )
    );
    toast("Item Removed from the basket");
  };

  //get total price
  const totalPrice = glassesInBasket.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  // Increment quantity
  const handleIncrement = (id:number):void => {
    setGlasses((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrement quantity (cannot go below 0)
  const handleDecrement = (id:number):void => {
    setGlasses((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity > 0 ? item.quantity - 1 : 0 }
          : item
      )
    );
  };

  const handleClearBasket = () => {
    setGlasses((prev) =>
      prev.map((prod) => ({ ...prod, inBasket: false, quantity: 0 }))
    );
    toast("Basket Cleared");
  };

  return (
    <div className="fixed top-0 right-0 min-h-screen w-[500px] shadow-md shadow-gray-300 bg-white">
      <p className="text-right px-5 pt-10">
        <button
          className="p-2 text-sm rounded-sm bg-red-300 text-white cursor-pointer"
          onClick={handleClearBasket}
        >
          Clear Basket
        </button>
        <FontAwesomeIcon
          icon={faX}
          className="text-gray-300 text-xl mx-3 cursor-pointer"
          onClick={handleCloseBasket}
        />
      </p>
      <div className="p-10">
        <div className="flex flex-col gap-5">
          {glassesInBasket.length > 0 ? (
            glassesInBasket.map((item) => (
              <div className="flex justify-between items-center gap-5 bg-gray-100 rounded-md px-5">
                <div className="flex flex-col gap-2 items-center justify-center p-1">
                  <button
                    className="rounded-sm bg-gray-300 p-1 text-white w-6 h-6 cursor-pointer  inline-flex justify-center items-center"
                    onClick={() => handleIncrement(item.id)}
                  >
                    +
                  </button>
                  <button
                    className="rounded-sm bg-gray-300 p-1 text-white w-6 h-6 cursor-pointer inline-flex justify-center items-center"
                    onClick={() => handleDecrement(item.id)}
                  >
                    -
                  </button>
                </div>
                <img src={item.image} alt="" className="w-14 rounded-full" />
                <p className="text-xs flex flex-col items-center justify-center gap-1">
                  <span>{item.name}</span>
                  <span className="text-xs">{item.brand}</span>
                </p>
                <span className="text-xs font-bold">${item.price}.00</span>
                <p className="flex flex-col justify-center items-center p-2 text-sm">
                  <span className="text-sm">Quantity</span>
                  <span>{item.quantity}</span>
                </p>
                <button
                  className="bg-gray-500 p-2 rounded-md text-white text-sm cursor-pointer"
                  onClick={() => handleRemoveFromBasket(item)}
                >
                  X
                </button>
              </div>
            ))
          ) : (
            <h1 className="text-gray-300 mt-30 text-center text-3xl font-bold">
              No Item in the Basket
            </h1>
          )}
          <hr className="mt-10 text-gray-300" />
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-gray-500">Subtotal amount</h1>
              <p className="text-xl font-bold">${totalPrice}.00</p>
            </div>
            <button className="p-2 text-md rounded-sm bg-black text-white cursor-pointer">
              Checkout{" "}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Basket;
