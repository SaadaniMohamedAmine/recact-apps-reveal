import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import Main from "../components/Main";
import { overviewStats, socialStats } from "../data";

describe("Main component tests (UT + IT)", () => {
  it("renders the main section container", () => {
    render(<Main />);
    const section = screen.getByTestId("main-section");
    // fallback if no explicit role/testid
    expect(
      section || screen.getByText(/Social Media Dashboard/i)
    ).toBeInTheDocument();
  });

  it("renders the Preface component with correct title and subtitle", () => {
    render(<Main />);
    const title = screen.getByTestId("preface-title");
    const subtitle = screen.getByTestId("preface-sub-title");

    expect(title).toBeInTheDocument();
    expect(title).toHaveTextContent("Social Media Dashboard");

    expect(subtitle).toBeInTheDocument();
    expect(subtitle).toHaveTextContent("Total followers, 22400");
  });

  it("renders the correct number of MediaCard components", () => {
    render(<Main />);
    const mediaCards = screen.getAllByTestId("media-card-container");
    expect(mediaCards.length).toBe(socialStats.length);
  });

  it("renders the correct number of OverViewCard components", () => {
    render(<Main />);
    const overviewCards = screen.getAllByTestId("overview-card-container"); // OverViewCard icons have empty alt
    expect(overviewCards.length).toBe(overviewStats.length);
  });

  it("renders 'Overview Today' heading", () => {
    render(<Main />);
    const heading = screen.getByText(/Overview Today/i);
    expect(heading).toBeInTheDocument();
  });

  it("renders grids for social stats and overview stats", () => {
    render(<Main />);

    // If MediaCards exist, the social stats grid exists
    const mediaCards = screen.getAllByTestId("media-card-container");
    expect(mediaCards.length).toBeGreaterThan(0);

    // If OverViewCards exist, the overview grid exists
    const overviewCards = screen.getAllByTestId("overview-card-container"); // add this test-id to OverViewCard if not already
    expect(overviewCards.length).toBeGreaterThan(0);
  });

    it("matches snapshot", () => {
      const { container } = render(<Main />);
      expect(container).toMatchSnapshot();
    });
});
