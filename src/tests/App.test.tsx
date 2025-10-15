import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "../App";
import Main from "../components/Main";

describe("App Component", () => {
  it("renders without crashing", () => {
    render(<App />);
    expect(screen.getByText(/Todo App List/i)).toBeInTheDocument(); // Main's heading
  });

  it("renders the Main component", () => {
    render(<App />);
    expect(screen.getByText("Todo App List")).toBeInTheDocument();
  });

  it("matches snapshot", () => {
    const { asFragment } = render(<App />);
    expect(asFragment()).toMatchSnapshot();
  });
});
