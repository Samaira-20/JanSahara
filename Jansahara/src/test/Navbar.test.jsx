
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "../components/Navbar";

describe("JanSahara Navbar Testing", () => {

  it("should render the JanSahara brand", () => {
    render(
      <Navbar
        page="home"
        navigate={vi.fn()}
        openSOS={vi.fn()}
      />
    );

    expect(
      screen.getByRole("button", { name: "JanSahara Home" })
    ).toBeInTheDocument();
  });

  it("should display main navigation links", () => {
    render(
      <Navbar
        page="home"
        navigate={vi.fn()}
        openSOS={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Nearby Help" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Trusted Contacts" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Report an Incident" })).toBeInTheDocument();
  });

  it("should navigate to Nearby Help when clicked", () => {
    const mockNavigate = vi.fn();

    render(
      <Navbar
        page="home"
        navigate={mockNavigate}
        openSOS={vi.fn()}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: "Nearby Help" })
    );

    expect(mockNavigate).toHaveBeenCalledWith("nearby");
  });

  it("should open Support dropdown when clicked", () => {
    render(
      <Navbar
        page="home"
        navigate={vi.fn()}
        openSOS={vi.fn()}
      />
    );

    const supportButton = screen.getByRole("button", { name: /Support/ });

    expect(supportButton).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(supportButton);

    expect(supportButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: "Women Support" })).toBeInTheDocument();
  });

  it("should call openSOS when SOS button is clicked", () => {
    const mockOpenSOS = vi.fn();

    render(
      <Navbar
        page="home"
        navigate={vi.fn()}
        openSOS={mockOpenSOS}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: /SOS Emergency/ })
    );

    expect(mockOpenSOS).toHaveBeenCalledTimes(1);
  });

});
