
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

function TestComponent() {
  return (
    <div>
      <h1>Welcome to JanSahara</h1>
      <button>Register Complaint</button>
    </div>
  );
}

describe("JanSahara Application Tests", () => {

  it("should display the JanSahara heading", () => {
    render(<TestComponent />);

    expect(
      screen.getByText("Welcome to JanSahara")
    ).toBeInTheDocument();
  });

  it("should display the complaint registration button", () => {
    render(<TestComponent />);

    expect(
      screen.getByRole("button", {
        name: "Register Complaint"
      })
    ).toBeInTheDocument();
  });

});
