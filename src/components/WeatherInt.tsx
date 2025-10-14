import React, { type JSX } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrashAlt,
  faHand,
  faTemperatureHigh,
  faTint,
  faWind,
} from "@fortawesome/free-solid-svg-icons";
import { WeatherDataType, WeatherTypeProps } from "../types";

const WeatherInt = ({
  city,
  weatherData,
  handleResetForm,
}: WeatherTypeProps): JSX.Element => {
  return (
    <div>
      <h1 className="mb-5">
        {" "}
        Hello from {`${city[0].toUpperCase()}${city.slice(1)}`}{" "}
        <FontAwesomeIcon icon={faHand} />
      </h1>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <FontAwesomeIcon
            icon={faTemperatureHigh}
            className="text-red-400 mb-1"
          />
          <p className="text-lg font-bold">
            {Math.round(weatherData.main.temp)}°C
          </p>
          <p className="text-xs">Temp</p>
        </div>
        <div>
          <FontAwesomeIcon icon={faTint} className="text-blue-400 mb-1" />
          <p className="text-lg font-bold">{weatherData.main.humidity}%</p>
          <p className="text-xs">Humidity</p>
        </div>
        <div>
          <FontAwesomeIcon icon={faWind} className="text-green-400 mb-1" />
          <p className="text-lg font-bold">{weatherData.wind.speed} m/s</p>
          <p className="text-xs">Wind</p>
        </div>
      </div>

      {/* Extra Info */}
      <div className="my-6 text-center text-sm">
        <p>
          Min:{" "}
          <span className="font-semibold">
            {Math.round(weatherData.main.temp_min)}°C
          </span>{" "}
          | Max:{" "}
          <span className="font-semibold">
            {Math.round(weatherData.main.temp_max)}°C
          </span>
        </p>
        <p>Pressure: {weatherData.main.pressure} hPa</p>
        <p>Cloudiness: {weatherData.clouds.all}%</p>
      </div>
      <button
        title="button"
        type="button"
        onClick={handleResetForm}
        className="text-white cursor-pointer flex-1 bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg w-full"
      >
        <FontAwesomeIcon icon={faTrashAlt} />
      </button>
    </div>
  );
};

export default WeatherInt;
