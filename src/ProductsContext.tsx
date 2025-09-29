import { useState, createContext } from "react";
import { glassesData } from "./data";

// eslint-disable-next-line react-refresh/only-export-components
export const ProdsContext = createContext();
export const ProdsProvider = ({ children }) => {
  const [glasses, setGlasses] = useState(glassesData);
  const [openBasket, setOpenBasket]=useState(false)
  return (
    <ProdsContext.Provider value={{ glasses, setGlasses, openBasket, setOpenBasket }}>
      {children}
    </ProdsContext.Provider>
  );
};
