import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import App from "../App";

describe("App component tests", () => {
  beforeEach(() => {
    // Clear dark class before each test
    document.documentElement.className = "";
  });

  it("renders Header and Main components", () => {
    render(<App />);

    // Header elements
    const header = screen.getByRole("banner");
    expect(header).toBeInTheDocument();

    // Preface inside Main
    const prefaceTitle = screen.getByTestId("preface-title");
    expect(prefaceTitle).toBeInTheDocument();
  });

  it("initially has darkMode = false", () => {
    render(<App />);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("toggles darkMode when Header switch is clicked", () => {
    render(<App />);

    const switchElement = screen.getByRole("switch");
    expect(switchElement).toBeInTheDocument();

    // Simulate user toggling the switch
    fireEvent.click(switchElement);

    // App state changes → dark class added
    expect(document.documentElement.classList.contains("dark")).toBe(true);

    // Toggle again
    fireEvent.click(switchElement);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });

  it("matches snapshot", () => {
    const { asFragment } = render(<App />);
    expect(asFragment()).toMatchSnapshot();
  });
});
