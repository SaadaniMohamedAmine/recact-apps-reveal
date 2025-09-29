import React, { type JSX } from "react";
import { useLocation } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

type HeroType = {
  title: string;
  text: string;
  buttonText: string;
  imageUrl: string;
  handleAction: () => void;
};

const Hero = ({
  title,
  text,
  buttonText,
  imageUrl,
  handleAction,
}: HeroType): JSX.Element => {
  const location = useLocation();

  return (
    <section className=" mt-10 px-10 min-h-96">
      <div className="rounded-sm px-5text-gray-400 bg-gray-100 body-font container mx-auto px-5 grid grid-cols-2">
        <div className="lg:flex-grow py-20 lg:pr-24 md:pr-16 flex flex-col md:items-start md:text-left mb-16 md:mb-0 items-center text-center">
          <h1 className="title-font sm:text-4xl text-5xl mb-6 font-medium text-black w-3xs">
            {title}
          </h1>
          {text && (
            <p className="mb-8 leading-relaxed text-sm font-bold text-gray-600 w-md">
              {text}
            </p>
          )}
          {location.pathname === "/" && (
            <div className="flex justify-center">
              <button
                className="inline-flex items-center text-white bg-black cursor-pointer border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-sm"
                onClick={handleAction}
              >
                {buttonText}{" "}
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="text-white text-sm mx-3 cursor-pointer"
                />
              </button>
            </div>
          )}
        </div>
        <img className="h-full rounded flex-10" alt="hero" src={imageUrl} />
      </div>
    </section>
  );
};

export default Hero;
