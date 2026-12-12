
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

function TestComponent() {
  return <h1>JanSahara Testing Works!</h1>;
}

describe("JanSahara Basic Test", () => {
  it("renders the heading correctly", () => {
    render(<TestComponent />);

    expect(
      screen.getByText("JanSahara Testing Works!")
    ).toBeInTheDocument();
  });
});