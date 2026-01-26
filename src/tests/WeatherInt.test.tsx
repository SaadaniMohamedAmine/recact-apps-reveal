import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import WeatherInt from "../components/WeatherInt";

describe("WeatherInt component tests", () => {
  const mockHandleResetForm = vi.fn();
  const city = "paris";
  const weatherData = {
    main: {
      temp: 22.7,
      temp_min: 18.3,
      temp_max: 25.8,
      humidity: 60,
      pressure: 1012,
    },
    wind: {
      speed: 5.2,
    },
    clouds: {
      all: 75,
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
    render(
      <WeatherInt
        city={city}
        weatherData={weatherData}
        handleResetForm={mockHandleResetForm}
      />
    );
  });

  it("renders the heading with capitalized city and hand icon", () => {
    const heading = screen.getByRole("heading", { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent("Hello from Paris");
    // The icon is rendered inside heading
    expect(heading.querySelector("svg")).toBeInTheDocument();
  });

  it("renders temperature, humidity, and wind info correctly", () => {
    expect(
      screen.getByText(Math.round(weatherData.main.temp) + "°C")
    ).toBeInTheDocument();
    expect(
      screen.getByText(weatherData.main.humidity + "%")
    ).toBeInTheDocument();
    expect(
      screen.getByText(weatherData.wind.speed + " m/s")
    ).toBeInTheDocument();

    // Check labels
    expect(screen.getByText("Temp")).toBeInTheDocument();
    expect(screen.getByText("Humidity")).toBeInTheDocument();
    expect(screen.getByText("Wind")).toBeInTheDocument();
  });

  it("renders extra info (min/max, pressure, cloudiness) correctly", () => {
    // Match Min/Max with a function
    expect(
      screen.getByText(
        (content, element) =>
          element?.textContent ===
          `Min: ${Math.round(weatherData.main.temp_min)}°C | Max: ${Math.round(
            weatherData.main.temp_max
          )}°C`
      )
    ).toBeInTheDocument();

    // Pressure
    expect(
      screen.getByText(`Pressure: ${weatherData.main.pressure} hPa`)
    ).toBeInTheDocument();

    // Cloudiness
    expect(
      screen.getByText(`Cloudiness: ${weatherData.clouds.all}%`)
    ).toBeInTheDocument();
  });

  it("calls handleResetForm when clicking the reset button", async () => {
    const user = userEvent.setup();
    const button = screen.getByRole("button", { name: /button/i });
    expect(button).toBeInTheDocument();

    await user.click(button);
    expect(mockHandleResetForm).toHaveBeenCalledTimes(1);
  });

  it("renders all FontAwesome icons", () => {
    // There are 5 icons in the component
    const icons = screen.getAllByRole("img", { hidden: true });
    expect(icons.length).toBeGreaterThanOrEqual(5);
  });

  it("matches snapshot", () => {
    const { container } = render(
      <WeatherInt
        city={city}
        weatherData={weatherData}
        handleResetForm={mockHandleResetForm}
      />
    );
    expect(container).toMatchSnapshot();
  });
});
