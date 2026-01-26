import { render, screen } from "@testing-library/react";
import App from "../App";
import { vi } from "vitest";

// Optional: mock Main if you want to isolate App tests
vi.mock("../components/Main", () => ({
  default: () => <div data-testid="main-component" />,
}));

describe("App component", () => {
  it("renders without crashing", () => {
    render(<App />);
    // The Main component should be present
    expect(screen.getByTestId("main-component")).toBeInTheDocument();
  });

  it("matches snapshot", () => {
    const { asFragment } = render(<App />);
    expect(asFragment()).toMatchSnapshot();
  });
});
