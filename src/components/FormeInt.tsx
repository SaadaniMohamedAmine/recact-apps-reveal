import React, { type JSX } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloudSun } from "@fortawesome/free-solid-svg-icons";
import { FormIntProps } from "../types";

const FormeInt = ({
  handleData,
  entryData,
  handleChangeEntry,
}: FormIntProps): JSX.Element => {
  return (
    <>
      <h2 className="text-white text-lg mb-1 font-medium title-font text-center">
        Weather App
      </h2>
      <p className="leading-relaxed mb-5">
        A modern weather app that provides real-time forecasts and accurate
        climate updates. Stay informed with temperature, humidity, and wind
        speed in a simple interface. 👉 You must specify the city and country to
        get the weather.
      </p>
      <form action="" onSubmit={handleData}>
        <div className="relative mb-4">
          <label htmlFor="city" className="leading-7 text-sm text-gray-400">
            City
          </label>
          <input
            type="city"
            id="city"
            name="city"
            value={entryData.city}
            required
            onChange={handleChangeEntry}
            className="w-full bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
          />
        </div>
        <div className="relative mb-4">
          <label htmlFor="country" className="leading-7 text-sm text-gray-400">
            Country
          </label>
          <input
            type="country"
            id="country"
            name="country"
            value={entryData.country}
            required
            onChange={handleChangeEntry}
            className="w-full bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            className="text-white cursor-pointer  bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg w-full"
          >
            Get <FontAwesomeIcon icon={faCloudSun} data-testid="icon" />
          </button>
        </div>
      </form>
      <p className="text-xs text-gray-400 text-opacity-90 mt-3 text-center">
        Made By Saadani Mohamed Amine
      </p>
    </>
  );
};

export default FormeInt;
