import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import OverViewCard from "../components/OverViewCard";

const mockOver = {
  growth: 30, // taken from todayFollowers of Instagram
  icon: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png",
  pageViews: "4550", // taken from followers of Instagram
};

describe("UTs for the OverViewCard component", () => {
  beforeEach(() => {
    // Clean DOM between each test to avoid side effects
    document.body.innerHTML = "";
  });

  it("should render the component without crashing", () => {
    render(<OverViewCard over={mockOver} />);
    const card = screen.getByTestId("over-image");
    expect(card).toBeInTheDocument();
  });

  it("should display the correct growth value", () => {
    render(<OverViewCard over={mockOver} />);
    const growthElement = screen.getByText(mockOver.growth);
    expect(growthElement).toBeInTheDocument();
  });

  it("should render the correct icon", () => {
    render(<OverViewCard over={mockOver} />);
    const icon = screen.getByTestId("over-image")
    expect(icon).toHaveAttribute("src", mockOver.icon);
  });

  it("should display the upward (green) arrow when growth > 0", () => {
    render(<OverViewCard over={mockOver} />);
    const arrowUp = screen.getByTestId("arrow-up");
    expect(arrowUp).toBeInTheDocument();
    expect(arrowUp).toHaveAttribute("fill", "green");
  });

  it("should display the downward (red) arrow when growth < 0", () => {
    render(<OverViewCard over={{ ...mockOver, growth: -10 }} />);
    const arrowDown = screen.getByTestId("arrow-down");
    expect(arrowDown).toBeInTheDocument();
    expect(arrowDown).toHaveAttribute("fill", "red");
  });

  it("should match the snapshot for visual consistency", () => {
    const { container } = render(<OverViewCard over={mockOver} />);
    expect(container).toMatchSnapshot();
  });
});
