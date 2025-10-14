import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import "@testing-library/jest-dom/vitest";
import MediaCard from "../components/MediaCard";

const mockMedia = {
  name: "Instagram",
  userName: "@osvaldo",
  followers: "4550",
  todayFollowers: 30,
  icon: "https://cdn-icons-png.flaticon.com/512/2111/2111463.png",
};

describe("UTs for the MediaCard component", () => {
  it("render the Media card id !", () => {
    render(<MediaCard media={mockMedia} />);
    const mediaCardContainer = screen.getByTestId("media-card-container");
    expect(mediaCardContainer).toBeInTheDocument();
  });
  it("render the Media card with image, followers and today followers with good data", () => {
    render(<MediaCard media={mockMedia} />);
    const mediaCardContainer = screen.getByTestId("media-card-container");
    const mediaCardImage = screen.getByTestId("media-card-image");
    const mediaCardFollowers = screen.getByTestId("media-card-followers");
    const mediaCardTodayFollowers = screen.getByTestId(
      "media-card-today-followers"
    );
    expect(mediaCardContainer).toBeInTheDocument();
    expect(mediaCardImage).toBeInTheDocument();
    expect(mediaCardImage).toHaveAttribute("src", mockMedia.icon);
    expect(mediaCardFollowers).toBeInTheDocument();
    expect(mediaCardFollowers).toHaveTextContent(mockMedia.followers);
    expect(mediaCardTodayFollowers).toBeInTheDocument();
    expect(mediaCardTodayFollowers).toHaveTextContent(
      `${mockMedia.todayFollowers}`
    );
  });
  it("render the up svg if the card today followers is positive", () => {
    render(<MediaCard media={mockMedia} />);
    const svgTodayFollowersPositive = screen.getByTestId(
      "media-card-svg-followers-positive"
    );
    expect(svgTodayFollowersPositive).toBeInTheDocument();
  });
  it("render the down svg if the card today followers is negative", () => {
    render(<MediaCard media={{ ...mockMedia, todayFollowers: -10 }} />);
    const svgTodayFollowersNegative = screen.getByTestId(
      "media-card-svg-followers-negative"
    );
    expect(svgTodayFollowersNegative).toBeInTheDocument();
  });
  it("render the Media card to match snapshot with positive today followers value ", () => {
    const { container } = render(<MediaCard media={mockMedia} />);
    expect(container).toMatchSnapshot();
  });
  it("render the Media card to match snapshot with negative today followers value ", () => {
    const { container } = render(
      <MediaCard media={{ ...mockMedia, todayFollowers: -10 }} />
    );
    expect(container).toMatchSnapshot();
  });
});
