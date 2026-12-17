import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HolidayBanner from "@/components/HolidayBanner";
import { isHolidayBannerVisible } from "@/lib/holidayClosure";

describe("HolidayBanner", () => {
  it("is visible before and during the closure", () => {
    expect(isHolidayBannerVisible(new Date(2026, 11, 17))).toBe(true);
    expect(isHolidayBannerVisible(new Date(2026, 11, 24, 10))).toBe(true);
    expect(isHolidayBannerVisible(new Date(2027, 0, 3, 23, 59))).toBe(true);
  });

  it("is hidden from the reopening day on", () => {
    expect(isHolidayBannerVisible(new Date(2027, 0, 4, 0, 0))).toBe(false);
    expect(isHolidayBannerVisible(new Date(2027, 5, 1))).toBe(false);
  });

  it("renders closure dates and wishes", () => {
    render(<HolidayBanner now={new Date(2026, 11, 20)} />);
    expect(screen.getByText("PRZERWA ŚWIĄTECZNA")).toBeInTheDocument();
    expect(screen.getByText("24.12.2026 – 03.01.2027")).toBeInTheDocument();
    expect(screen.getByText(/Wesołych Świąt/)).toBeInTheDocument();
  });

  it("renders nothing after the closure", () => {
    const { container } = render(<HolidayBanner now={new Date(2027, 0, 5)} />);
    expect(container).toBeEmptyDOMElement();
  });
});
