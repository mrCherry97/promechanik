// Closure period config — update these dates for future holiday breaks.
export const HOLIDAY_CLOSURE = {
  from: "24.12.2026",
  to: "03.01.2027",
  reopen: "04.01.2027",
  // Banner is hidden from this moment on (local time, start of reopening day).
  hideAfter: new Date(2027, 0, 4, 0, 0, 0),
};

export const isHolidayBannerVisible = (now: Date = new Date()) =>
  now < HOLIDAY_CLOSURE.hideAfter;
