export interface WeatherDataType {
  main: {
    temp: number;
    humidity: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
  };
  wind: {
    speed: number;
  };
  clouds: {
    all: number;
  };
}

export type WeatherTypeProps = {
  city: string;
  weatherData: WeatherDataType;
  handleResetForm: () => void;
};
