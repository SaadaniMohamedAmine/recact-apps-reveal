import React, { useState, type JSX } from "react";
import { toast, ToastContainer } from "react-toastify";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCloudSun } from "@fortawesome/free-solid-svg-icons";
import WeatherInt from "./WeatherInt";
import { WeatherDataType } from "../types";

const baseUrl = `https://api.openweathermap.org/data/2.5/weather?q=`;
const appId = "efd27939422568e0819599e77416275e";

const Main = (): JSX.Element => {
  const [entryData, setEntryData] = useState({ city: "", country: "" });
  const handleChangeEntry = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEntryData((prev) => ({ ...prev, [name]: value }));
  };

  const [toggleView, setToggleView] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherDataType | null>(null);

  const handleGetWeatherDetails = async () => {
    const res = await fetch(
      `${baseUrl}${entryData.city},${entryData.country}&&APPID=${appId}`
    );
    const data = await res.json();
    if (res.status === 200) {
      setToggleView(true);
      setWeatherData(data);
    } else {
      toast.error("Please provide us a valid city ! ");
      setEntryData((data) => ({ ...data, city: "", country: "" }));
    }
  };

  const handleData = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleGetWeatherDetails();
  };

  const handleResetForm = () => {
    setToggleView(false);
    setEntryData({ city: "", country: "" });
  };
  return (
    <section className="text-gray-400 bg-gray-900 body-font relative min-h-screen">
      <div className="absolute inset-0 bg-gray-900">
        <iframe
          title="map"
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          src="https://maps.google.com/maps?width=100%&amp;height=600&amp;hl=en&amp;q=%C4%B0zmir+(My%20Business%20Name)&amp;ie=UTF8&amp;t=&amp;z=14&amp;iwloc=B&amp;output=embed"
          // bis_size='{"x":0,"y":0,"w":0,"h":0,"abs_x":0,"abs_y":0}'
          // bis_id="fr_j2l0kvg9n2fqb6s0fda5cs"
          // bis_depth="0"
          // bis_chainid="1"
          style={{ filter: "grayscale(1) contrast(1.2) opacity(0.16)" }}
        ></iframe>
      </div>
      <div className="container px-5 py-24 mx-auto flex">
        <div className="lg:w-1/3 md:w-1/2 bg-gray-900 shadow-md rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 relative z-10">
          {!toggleView ? (
            <>
              <h2 className="text-white text-lg mb-1 font-medium title-font text-center">
                Weather App
              </h2>
              <p className="leading-relaxed mb-5">
                A modern weather app that provides real-time forecasts and
                accurate climate updates. Stay informed with temperature,
                humidity, and wind speed in a simple interface. 👉 You must
                specify the city and country to get the weather.
              </p>
              <form
                action="
          "
                onSubmit={handleData}
              >
                <div className="relative mb-4">
                  <label
                    htmlFor="city"
                    className="leading-7 text-sm text-gray-400"
                  >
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
                  <label
                    htmlFor="country"
                    className="leading-7 text-sm text-gray-400"
                  >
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
                    Get <FontAwesomeIcon icon={faCloudSun} />
                  </button>
                </div>
              </form>
              <p className="text-xs text-gray-400 text-opacity-90 mt-3 text-center">
                Made By Saadani Mohamed Amine
              </p>
            </>
          ) : (
            toggleView &&
            weatherData && (
              <WeatherInt
                city={entryData.city}
                weatherData={weatherData}
                handleResetForm={handleResetForm}
              />
            )
          )}
        </div>
      </div>
      <ToastContainer />
    </section>
  );
};

export default Main;
