import { describe, expect, it } from "vitest";
import {
  convert12HourTo24Hour,
  display12HourValue,
  getValidArrow12Hour,
  getValidArrowHour,
  getValidHour,
  getValidMinuteOrSecond,
  isValid12Hour,
  isValidHour,
  setDateByType,
} from "./time-picker-utils.js";

describe("time picker utilities", () => {
  it("validates 24-hour and 12-hour boundaries", () => {
    expect(isValidHour("00")).toBe(true);
    expect(isValidHour("23")).toBe(true);
    expect(isValidHour("24")).toBe(false);
    expect(isValid12Hour("12")).toBe(true);
    expect(isValid12Hour("00")).toBe(false);
  });

  it("clamps invalid hour, minute, and second values", () => {
    expect(getValidHour("31")).toBe("23");
    expect(getValidMinuteOrSecond("75")).toBe("59");
    expect(getValidMinuteOrSecond("not-a-number")).toBe("00");
  });

  it("loops arrow-key increments across boundaries", () => {
    expect(getValidArrowHour("23", 1)).toBe("00");
    expect(getValidArrowHour("00", -1)).toBe("23");
    expect(getValidArrow12Hour("12", 1)).toBe("01");
  });

  it("converts AM and PM edge cases", () => {
    expect(convert12HourTo24Hour(12, "AM")).toBe(0);
    expect(convert12HourTo24Hour(12, "PM")).toBe(12);
    expect(convert12HourTo24Hour(7, "PM")).toBe(19);
    expect(display12HourValue(0)).toBe("12");
    expect(display12HourValue(19)).toBe("07");
  });

  it("updates a date according to input type", () => {
    const date = new Date(2026, 0, 1, 0, 0, 0);
    setDateByType(date, "45", "minutes");
    setDateByType(date, "09", "12hours", "PM");
    expect(date.getMinutes()).toBe(45);
    expect(date.getHours()).toBe(21);
  });
});

