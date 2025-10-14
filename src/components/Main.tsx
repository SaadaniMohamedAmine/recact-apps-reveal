import React, { useState, type JSX } from "react";
import { toast, ToastContainer } from "react-toastify";
import WeatherInt from "./WeatherInt";
import FormeInt from "./FormeInt";
import { WeatherDataType } from "../types";
import { handleGetWeatherDetails } from "../api";

const Main = (): JSX.Element => {
  const [entryData, setEntryData] = useState({ city: "", country: "" });
  const handleChangeEntry = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEntryData((prev) => ({ ...prev, [name]: value }));
  };

  const [toggleView, setToggleView] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherDataType | null>(null);

  const handleData = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleGetWeatherDetails(
      entryData,
      setEntryData,
      setToggleView,
      setWeatherData,
      toast
    );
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
        />
      </div>
      <div className="container px-5 py-24 mx-auto flex">
        <div className="lg:w-1/3 md:w-1/2 bg-gray-900 shadow-md rounded-lg p-8 flex flex-col md:ml-auto w-full mt-10 md:mt-0 relative z-10">
          {!toggleView && (
            <FormeInt
              handleData={handleData}
              entryData={entryData}
              handleChangeEntry={handleChangeEntry}
            />
          )}

          {toggleView && weatherData && (
            <WeatherInt
              city={entryData.city}
              weatherData={weatherData}
              handleResetForm={handleResetForm}
            />
          )}
        </div>
      </div>
      <ToastContainer />
    </section>
  );
};

export default Main;
