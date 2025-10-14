import { render, screen } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import "@testing-library/jest-dom/vitest";
import Preface from "../components/Preface";

describe("UTs for the Preface component", () => {
  beforeEach(() => {
    render(<Preface title="I am a title" subTitle="I am a subtitle" />);
  });

  it("renders title and subtitle", () => {
    expect(screen.getByTestId("preface-title")).toBeInTheDocument();
    expect(screen.getByTestId("preface-sub-title")).toBeInTheDocument();
  });

  it("renders title with correct text", () => {
    expect(screen.getByTestId("preface-title")).toHaveTextContent("I am a title");
  });

  it("renders subtitle with correct text", () => {
    expect(screen.getByTestId("preface-sub-title")).toHaveTextContent("I am a subtitle");
  });

  it("renders title with correct classes", () => {
    expect(screen.getByTestId("preface-title")).toHaveClass(
      "title-font",
      "sm:text-4xl",
      "text-3xl",
      "mb-4",
      "font-medium",
      "text-white",
      "dark:text-gray-100"
    );
  });

  it("renders subtitle with correct class", () => {
    expect(screen.getByTestId("preface-sub-title")).toHaveClass("my-5");
  });

  it("renders hr after subtitle", () => {
    const subtitle = screen.getByTestId("preface-sub-title");
    const hr = screen.getByRole("separator");
    expect(subtitle.nextElementSibling).toBe(hr);
  });

  it("renders hr with correct classes", () => {
    const hr = screen.getByRole("separator");
    expect(hr).toHaveClass("text-gray-700", "mb-5", "dark:text-gray-600");
  });
  it("render correctly and match snapshot", ()=>{
    const {container}=render(<Preface title="I am a title" subTitle="I am a subtitle" />)
    expect(container).toMatchSnapshot()
  })
});
