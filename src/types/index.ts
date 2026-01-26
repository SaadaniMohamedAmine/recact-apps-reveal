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

export type EntryDataType = {
  city: string;
  country: string;
};

export type FormIntProps = {
  handleData: (e: React.FormEvent<HTMLFormElement>) => void;
  entryData: EntryDataType;
  handleChangeEntry: (e: React.ChangeEvent<HTMLInputElement>) => void;
};
