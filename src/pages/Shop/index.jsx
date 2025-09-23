import React, { useContext } from "react";
import Main from "./Main";
import { ToastContainer, toast } from "react-toastify";
import { ProdsContext } from "../../ProductsContext";

const index = () => {
  const { setGlasses } = useContext(ProdsContext);
  const handleAddToBasket = (item) => {
    setGlasses((prev) =>
      prev.map((prod) =>
        prod.id === item.id
          ? { ...prod, inBasket: true, quantity: item.quantity + 1 }
          : prod
      )
    );
    toast("New Item Added to the basket");
  };

  return (
    <div className="px-20">
      <Main handleAddToBasket={handleAddToBasket} />
      <ToastContainer />
    </div>
  );
};

export default index;
