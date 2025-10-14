import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import Main from "../components/Main";
import * as api from "../api"; // to mock handleGetWeatherDetails

// Mock toast to avoid errors
const mockToast = { success: vi.fn(), error: vi.fn() };
vi.mock("react-toastify", () => ({
  toast: { success: vi.fn(), error: vi.fn() }, // static object only
  ToastContainer: () => <div data-testid="toast-container" />,
}));

// Mock weather data to simulate API response
const mockWeatherData = {
  main: { temp: 22, temp_min: 18, temp_max: 26, humidity: 60, pressure: 1012 },
  wind: { speed: 5 },
  clouds: { all: 75 },
};

describe("Main component tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    vi.spyOn(api, "handleGetWeatherDetails").mockImplementation(
      // @ts-ignore
      (_entryData, setEntryData, setToggleView, setWeatherData, _toast) => {
        setWeatherData(mockWeatherData);
        setToggleView(true);
      }
    );
  });

  it("renders FormeInt initially and WeatherInt is hidden", () => {
    render(<Main />);

    // Use heading role to avoid multiple matches
    const heading = screen.getByRole("heading", {
      level: 2,
      name: /Weather App/i,
    });
    expect(heading).toBeInTheDocument();

    // WeatherInt should not be visible
    expect(screen.queryByText(/Hello from/i)).not.toBeInTheDocument();

    // Toast container exists
    expect(screen.getByTestId("toast-container")).toBeInTheDocument();
  });

  it("calls handleGetWeatherDetails on form submit and toggles view", async () => {
    render(<Main />);
    const user = userEvent.setup();

    const cityInput = screen.getByLabelText(/City/i);
    const countryInput = screen.getByLabelText(/Country/i);
    const submitButton = screen.getByRole("button", { name: /Get/i });

    await user.type(cityInput, "Paris");
    await user.type(countryInput, "France");
    await user.click(submitButton);

    expect(api.handleGetWeatherDetails).toHaveBeenCalled();
    // After submit, WeatherInt should appear
    expect(screen.getByText(/Hello from Paris/i)).toBeInTheDocument();
    // FormeInt should be hidden
    expect(screen.queryByText(/Weather App/i)).not.toBeInTheDocument();
  });

  it("resets form and toggles back to FormeInt", async () => {
    render(<Main />);
    const user = userEvent.setup();

    // Submit form to show WeatherInt
    await user.type(screen.getByLabelText(/City/i), "Paris");
    await user.type(screen.getByLabelText(/Country/i), "France");
    await user.click(screen.getByRole("button", { name: /Get/i }));

    // Click reset button in WeatherInt
    // Use role + title or testid to find the button reliably
    const resetButton = screen.getByRole("button", { name: /button/i });
    await user.click(resetButton);

    // WeatherInt hidden
    expect(screen.queryByText(/Hello from/i)).not.toBeInTheDocument();

    // FormeInt visible
    // Use heading role instead of text to avoid multiple matches
    const formHeading = screen.getByRole("heading", {
      level: 2,
      name: /Weather App/i,
    });
    expect(formHeading).toBeInTheDocument();
  });

  it("matches initial snapshot", () => {
    const { container } = render(<Main />);
    expect(container).toMatchSnapshot();
  });
});
