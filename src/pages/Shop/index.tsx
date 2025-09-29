import React, { useContext, type JSX  } from "react";
import Main from "./Main";
import { ToastContainer, toast } from "react-toastify";
import { ProdsContext } from "../../ProductsContext";
import { type Glass } from "../../data";

const index = ():JSX.Element => {
  const { setGlasses } = useContext(ProdsContext)!;
  const handleAddToBasket = (item: Glass) => {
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
