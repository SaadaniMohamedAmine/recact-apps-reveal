import { EntryDataType, WeatherDataType } from "../types";

const baseUrl = `https://api.openweathermap.org/data/2.5/weather?q=`;
const appId = "efd27939422568e0819599e77416275e";

export const handleGetWeatherDetails = async (
  entryData: EntryDataType,
  setEntryData: React.Dispatch<React.SetStateAction<EntryDataType>>,
  setToggleView: React.Dispatch<React.SetStateAction<boolean>>,
  setWeatherData: React.Dispatch<React.SetStateAction<WeatherDataType | null>>,
  toast: { error: (msg: string) => void }
): Promise<void> => {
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
