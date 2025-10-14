import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import Header from "../components/Header";

describe("Header component tests", () => {
  let setDarkModeMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    // Reset mock and clear DOM
    setDarkModeMock = vi.fn();
    document.documentElement.className = "";
  });

  it("renders the header container", () => {
    render(<Header darkMode={false} setDarkMode={setDarkModeMock} />);
    const header = screen.getByRole("banner"); // <header> has implicit role banner
    expect(header).toBeInTheDocument();
  });

  it("renders the logo image correctly", () => {
    render(<Header darkMode={false} setDarkMode={setDarkModeMock} />);
    const logo = screen.getByAltText("logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute(
      "src",
      "https://api-ninjas-data.s3.us-west-2.amazonaws.com/logos/l191c951ef407c5d4da9c23696fbe3bcdc426bbee.png"
    );
  });

  // Problem 1 is here !
  it("renders the navigation links", () => {
    render(<Header darkMode={false} setDarkMode={setDarkModeMock} />);
    expect(screen.getByText("First Link")).toBeInTheDocument();
    expect(screen.getByText("Second Link")).toBeInTheDocument();
    expect(screen.getByText("Third Link")).toBeInTheDocument();
    expect(screen.getByText("Fourth Link")).toBeInTheDocument();
  });

  it("renders the user button image", () => {
    render(<Header darkMode={false} setDarkMode={setDarkModeMock} />);
    const userImg = screen.getByAltText("user");
    expect(userImg).toBeInTheDocument();
    expect(userImg).toHaveClass("rounded-full w-12");
  });

  it("renders the switch and responds to click", () => {
    render(<Header darkMode={false} setDarkMode={setDarkModeMock} />);
    const switchElement = screen.getByRole("switch"); // Headless UI Switch has role "switch"
    expect(switchElement).toBeInTheDocument();

    // Click to toggle
    fireEvent.click(switchElement);
    expect(setDarkModeMock).toHaveBeenCalledTimes(1);
    expect(setDarkModeMock).toHaveBeenCalledWith(true);
  });

  it("applies dark class to document.documentElement when darkMode=true", () => {
    render(<Header darkMode={true} setDarkMode={setDarkModeMock} />);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });

  it("removes dark class when darkMode=false", () => {
    render(<Header darkMode={false} setDarkMode={setDarkModeMock} />);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("matches snapshot for darkMode=false", () => {
    const { asFragment } = render(
      <Header darkMode={false} setDarkMode={setDarkModeMock} />
    );
    expect(asFragment()).toMatchSnapshot();
  });

  it("matches snapshot for darkMode=true", () => {
    const { asFragment } = render(
      <Header darkMode={true} setDarkMode={setDarkModeMock} />
    );
    expect(asFragment()).toMatchSnapshot();
  });
});
