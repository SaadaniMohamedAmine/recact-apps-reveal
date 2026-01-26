import { render, screen, fireEvent } from "@testing-library/react";
import { vi } from "vitest";
import userEvent from "@testing-library/user-event";
import FormeInt from "../components/FormeInt";

describe("FormeInt component tests", () => {
  const mockHandleData = vi.fn((e) => e.preventDefault());
  const mockHandleChangeEntry = vi.fn();
  const entryData = { city: "Paris", country: "France" };

  beforeEach(() => {
    vi.clearAllMocks();
    render(
      <FormeInt
        handleData={mockHandleData}
        handleChangeEntry={mockHandleChangeEntry}
        entryData={entryData}
      />
    );
  });

  it("renders heading, description, and footer", () => {
    expect(screen.getByText("Weather App")).toBeInTheDocument();
    expect(
      screen.getByText(
        /A modern weather app that provides real-time forecasts/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Made By Saadani Mohamed Amine/i)
    ).toBeInTheDocument();
  });

  it("renders input fields with correct initial values", () => {
    const cityInput = screen.getByLabelText(/City/i) as HTMLInputElement;
    const countryInput = screen.getByLabelText(/Country/i) as HTMLInputElement;

    expect(cityInput.value).toBe("Paris");
    expect(countryInput.value).toBe("France");
  });

  it("calls handleChangeEntry when typing in inputs", async () => {
    const user = userEvent.setup();
    const cityInput = screen.getByLabelText(/City/i) as HTMLInputElement;
    const countryInput = screen.getByLabelText(/Country/i) as HTMLInputElement;

    // Type in city input
    await user.type(cityInput, "London");
    expect(mockHandleChangeEntry).toHaveBeenCalled();

    // Type in country input
    await user.type(countryInput, "UK");
    expect(mockHandleChangeEntry).toHaveBeenCalled();
  });

  it("calls handleData when submitting the form", async () => {
    const user = userEvent.setup();
    const submitButton = screen.getByRole("button", { name: /Get/i });

    await user.click(submitButton);
    expect(mockHandleData).toHaveBeenCalledTimes(1);
  });

  it("renders submit button with icon", () => {
    const button = screen.getByRole("button", { name: /Get/i });
    expect(button).toBeInTheDocument();

    // Optional: test FontAwesome icon if you add data-testid="icon"
    const icon = screen.getByTestId("icon");
    expect(icon).toBeInTheDocument();
  });

  it("matches the snapshot", () => {
    const { asFragment } = render(
      <FormeInt
        handleData={mockHandleData}
        handleChangeEntry={mockHandleChangeEntry}
        entryData={entryData}
      />
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
