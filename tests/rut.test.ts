import { describe, expect, it } from "vitest";
import {
  EmptyRUTError,
  InvalidRUTError,
  clean,
  format,
  formatSafe,
  getCheckDigit,
  parse,
  validate,
} from "../src/index.js";

describe("clean", () => {
  it("strips leading zeros and non-digit characters", () => {
    expect(clean("00.123.456-k")).toBe("123456K");
  });

  it("returns empty string for non-string input", () => {
    expect(clean(123 as unknown)).toBe("");
  });
});

describe("validate", () => {
  it("accepts a valid RUT", () => {
    expect(validate("12.345.678-5")).toBe(true);
  });

  it("rejects invalid check digit", () => {
    expect(validate("12.345.678-4")).toBe(false);
  });

  it("rejects leading zeros", () => {
    expect(validate("0000123-4")).toBe(false);
  });

  it("rejects non-string input", () => {
    expect(validate(123 as unknown)).toBe(false);
  });
});

describe("format", () => {
  it("formats with dots by default", () => {
    expect(format("12345678-5")).toBe("12.345.678-5");
  });

  it("formats without dots when requested", () => {
    expect(format("12.345.678-5", { dots: false })).toBe("12345678-5");
  });

  it("throws on invalid input", () => {
    expect(() => format("bad-rut")).toThrow(InvalidRUTError);
  });

  it("throws on empty input", () => {
    expect(() => format("")).toThrow(InvalidRUTError);
  });
});

describe("formatSafe", () => {
  it("returns null for invalid input", () => {
    expect(formatSafe("bad-rut")).toBeNull();
  });

  it("returns null for empty input", () => {
    expect(formatSafe("")).toBeNull();
  });

  it("formats valid RUT", () => {
    expect(formatSafe("24400051-7")).toBe("24.400.051-7");
  });
});

describe("getCheckDigit", () => {
  it("computes check digit from body", () => {
    expect(getCheckDigit("24.400.051")).toBe("7");
  });

  it("throws EmptyRUTError on empty input", () => {
    expect(() => getCheckDigit("")).toThrow(EmptyRUTError);
  });

  it("throws InvalidRUTError on invalid characters", () => {
    expect(() => getCheckDigit("12A")).toThrow(InvalidRUTError);
  });
});

describe("parse", () => {
  it("parses a valid RUT", () => {
    expect(parse("24.400.051-7")).toEqual({
      body: "24400051",
      checkDigit: "7",
      formatted: "24.400.051-7",
    });
  });

  it("returns null for invalid RUT", () => {
    expect(parse("12.345.678-4")).toBeNull();
  });
});
