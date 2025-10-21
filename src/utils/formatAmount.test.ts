import { formatAmount, parseAmount } from "./formatAmount";

describe("formatAmount", () => {
  it("formats amount with two decimal places and commas", () => {
    expect(formatAmount(1234.5)).toBe("1,234.50");
    expect(formatAmount(1000000)).toBe("1,000,000.00");
    expect(formatAmount(9876543.21)).toBe("9,876,543.21");
  });

  it("handles zero and negative amounts", () => {
    expect(formatAmount(0)).toBe("0.00");
    expect(formatAmount(-1234.56)).toBe("-1,234.56");
  });

  it("handles amounts with more than two decimal places", () => {
    expect(formatAmount(1234.5678)).toBe("1,234.57");
    expect(formatAmount(0.9999)).toBe("1.00");
  });

  it("parses formatted amount back to number", () => {
    expect(parseAmount("1,234.50")).toBe(1234.5);
    expect(parseAmount("1,000,000.00")).toBe(1000000);
    expect(parseAmount("9,876,543.21")).toBe(9876543.21);
    expect(parseAmount("-1,234.56")).toBe(-1234.56);
  });
});
