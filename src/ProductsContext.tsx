import {
  useState,
  createContext,
  type JSX,
  Dispatch,
  SetStateAction,
} from "react";
import { glassesData, type Glass } from "./data";

type TypeProd = {
  children: React.ReactNode;
};

type ContextType = {
  glasses: Glass[];
  setGlasses: Dispatch<SetStateAction<Glass[]>>;
  openBasket: boolean;
  setOpenBasket: Dispatch<SetStateAction<boolean>>;
};

export const ProdsContext = createContext<ContextType | null>(null);
export const ProdsProvider = ({ children }: TypeProd): JSX.Element => {
  const [glasses, setGlasses] = useState<Glass[]>(glassesData);
  const [openBasket, setOpenBasket] = useState<boolean>(false);
  return (
    <ProdsContext.Provider
      value={{ glasses, setGlasses, openBasket, setOpenBasket }}
    >
      {children}
    </ProdsContext.Provider>
  );
};
