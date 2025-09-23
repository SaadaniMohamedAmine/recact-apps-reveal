import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBagShopping } from "@fortawesome/free-solid-svg-icons";
import { NavLink,Link } from "react-router";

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

const Header = () => {
  return (
    <header class="text-gray-400 bg-gray-100 body-font px-10 py-2">
      <div
        class="container mx-auto flex flex-wrap  flex-col md:flex-row items-center justify-between"
        bis_skin_checked="1"
      >
        <div className="flex gap-6">
          <a class="flex title-font font-medium items-center text-white mb-4 md:mb-0">
            <img
              src="https://salinaka-ecommerce.web.app/images/logo-full.059e10fa5fedbfb65165e7565ed3936f.png"
              alt=""
              className=" h-12"
            />
          </a>
          <nav class=" flex flex-wrap items-center text-base justify-center">
            {/* <a class="mr-5 hover:text-white">Home</a>
            <a class="mr-5 hover:text-white">Shop</a>
            <a class="mr-5 hover:text-white">Featured</a>
            <a class="mr-5 hover:text-white">Recommended</a> */}
            {navItems.map((item) => (
              <NavLink
                to={item.url}
                className={({ isActive }) =>
                  isActive ? "text-black mr-5" : "text-gray-300 mr-5"
                }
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
              class="bg-white rounded border bg-opacity-40 border-gray-300 focus:bg-transparent focus:ring-1 focus:ring-gray-400 focus:border-gray-400 text-base outline-none text-black py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
            />
            <FontAwesomeIcon
              icon={faBagShopping}
              className="text-black text-xl mx-3 cursor-pointer"
            />

            <div className="flex justify-center items-center gap-3 text-sm">
              <button className=" cursor-pointer inline-flex items-center bg-black text-white border-0 py-2 px-3 focus:outline-none hover:bg-gray-700 text-sm mt-4 md:mt-0">
                <Link to="/register">Sign Up</Link>
              </button>
              <button className=" cursor-pointer inline-flex items-center bg-gray-200 text-black border-0 py-2 px-3 focus:outline-none hover:bg-gray-700 text-sm mt-4 md:mt-0">
                <Link to="/login">Sign In</Link>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
