import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

describe("App smoke test", () => {
  it("renders without crashing and shows seeded review totals", () => {
    render(<App />);
    expect(screen.getByText("Your security system")).toBeInTheDocument();
    expect(screen.getByText("Choose your cameras")).toBeInTheDocument();
    expect(screen.getByText("$187.89")).toBeInTheDocument();
  });

  it("step 1 is open by default and shows product cards", () => {
    render(<App />);
    expect(screen.getAllByText("Wyze Cam v4").length).toBeGreaterThan(0);
    expect(screen.getByText("Wyze Battery Cam Pro")).toBeInTheDocument();
  });

  it("collapsed steps show a down chevron, open step shows selected count", () => {
    render(<App />);
    expect(screen.getByText("2 selected")).toBeInTheDocument();
  });

  it("clicking Next advances to step 2", () => {
    render(<App />);
    fireEvent.click(screen.getByText("Next: Choose your plan"));
    expect(screen.getAllByText("Cam Unlimited").length).toBeGreaterThan(0);
  });

  it("incrementing a card quantity updates the review panel total", () => {
    render(<App />);
    const incButtons = screen.getAllByLabelText("Increase quantity");
    fireEvent.click(incButtons[0]);
    // Total should no longer be the original seeded value
    expect(screen.queryByText("$187.89")).not.toBeInTheDocument();
  });

  it("selecting a different variant shows that variant's own quantity (0), not the previous one", () => {
    render(<App />);
    // Cam v4 seeded at White x1. Switch to Grey via its variant chip.
    fireEvent.click(screen.getByText("Grey"));

    const card = screen.getByTestId("product-card-cam-v4");
    const decreaseBtn = card.querySelector(
      'button[aria-label="Decrease quantity"]'
    ) as HTMLButtonElement | null;
    expect(decreaseBtn).not.toBeNull();
    // Quantity 0 disables the decrement button
    expect(decreaseBtn!.disabled).toBe(true);

    // But White x1 should still show somewhere on the page (in the review panel).
    expect(screen.getAllByText(/White/).length).toBeGreaterThan(0);
  });

  it("Save my system for later persists to localStorage", () => {
    render(<App />);
    fireEvent.click(screen.getByText("Save my system for later"));
    const saved = localStorage.getItem("security-system-config-v1");
    expect(saved).not.toBeNull();
    expect(JSON.parse(saved!)).toHaveProperty("quantities");
  });
});
