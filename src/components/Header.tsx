import { useContext, type JSX } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBagShopping } from "@fortawesome/free-solid-svg-icons";
import { NavLink, Link } from "react-router";
import { ProdsContext } from "../ProductsContext";
import { useAuth } from "../AuthContext";
import type { Glass } from "../data";

const navItems = [
  {
    name: "Home",
    url: "/",
  },
  {
    name: "Shop",
    url: "/shop",
  },
  {
    name: "Featured",
    url: "/featured",
  },
  {
    name: "Recommended",
    url: "/recommended",
  },
];

const Header = (): JSX.Element => {
  const { glasses, setOpenBasket } = useContext(ProdsContext)!;
  const glassesInBasket = glasses.filter(
    (item) => item.inBasket === true
  );
  const handleOpenBasket = () => setOpenBasket(true);
  const { user, logout } = useAuth();
  return (
    <header className="text-gray-400 bg-gray-100 body-font px-10 py-2">
      <div className="container mx-auto flex flex-wrap  flex-col md:flex-row items-center justify-between">
        <div className="flex gap-6">
          <a className="flex title-font font-medium items-center text-white mb-4 md:mb-0">
            <img
              src="https://salinaka-ecommerce.web.app/images/logo-full.059e10fa5fedbfb65165e7565ed3936f.png"
              alt=""
              className=" h-12"
            />
          </a>
          <nav className=" flex flex-wrap items-center text-base justify-center">
            {navItems.map((item) => (
              <NavLink
                to={item.url}
                className={({ isActive }) =>
                  isActive ? "text-black mr-5" : "text-gray-300 mr-5"
                }
                key={item.name}
              >
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
        <div>
          <div></div>
          <div className="flex items-center gap-2">
            <input
              type="text"
              id="footer-field"
              name="footer-field"
              className="bg-white rounded border bg-opacity-40 border-gray-300 focus:bg-transparent focus:ring-1 focus:ring-gray-400 focus:border-gray-400 text-base outline-none text-black py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
            />
            <div className="relative">
              <FontAwesomeIcon
                icon={faBagShopping}
                className="text-black text-xl mx-3 cursor-pointer"
                onClick={handleOpenBasket}
              />
              {glassesInBasket.length > 0 && (
                <span className="absolute -top-3 -right-0 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {glassesInBasket.length}
                </span>
              )}
            </div>
            {user ? (
              <div className="flex items-center gap-3">
                <img
                  src={user.photoURL ?? ""}
                  alt="user-image"
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-sm font-medium text-black">
                  Hello {user.displayName || user.email}
                </span>
                <button
                  onClick={logout}
                  className="bg-gray-200 text-black py-1 px-3 rounded hover:bg-gray-300 cursor-pointer rounded-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex justify-center items-center gap-3 text-sm">
                <button className=" cursor-pointer inline-flex items-center bg-black text-white border-0 py-2 px-3 focus:outline-none hover:bg-gray-700 text-sm mt-4 md:mt-0">
                  <Link to="/register">Sign Up</Link>
                </button>
                <button className=" cursor-pointer inline-flex items-center bg-gray-200 text-black border-0 py-2 px-3 focus:outline-none hover:bg-gray-700 text-sm mt-4 md:mt-0">
                  <Link to="/login">Sign In</Link>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
