import { describe, expect, it } from "vitest";
import { calculateEmi, parseNumber, validate } from "./emi.js";

describe("calculateEmi", () => {
  it("matches the standard figure for ₹10,00,000 at 8.5% over 20 years", () => {
    const { emi, totalInterest } = calculateEmi({ principal: 1000000, annualRate: 8.5, months: 240 });
    expect(emi).toBeCloseTo(8678.23, 2);
    
    expect(Math.abs(totalInterest - 1082775)).toBeLessThan(2);
  });

  it("handles a 0% rate without dividing by zero", () => {
    const { emi, totalInterest } = calculateEmi({ principal: 120000, annualRate: 0, months: 12 });
    expect(emi).toBe(10000);
    expect(totalInterest).toBe(0);
  });

  it("total payable is EMI times months", () => {
    const { emi, totalPayable } = calculateEmi({ principal: 500000, annualRate: 11, months: 60 });
    expect(totalPayable).toBeCloseTo(emi * 60, 6);
  });
});

describe("parseNumber", () => {
  it("reads Indian-style commas", () => expect(parseNumber("10,00,000")).toBe(1000000));
  it("rejects junk", () => {
    for (const bad of ["", "abc", "-5", "1e5", "1.2.3"]) expect(parseNumber(bad)).toBeNaN();
  });
});

describe("validate", () => {
  const good = { amount: "1000000", rate: "8.5", tenure: "20", unit: "years" };

  it("accepts good input and converts years to months", () => {
    const res = validate(good);
    expect(res.ok).toBe(true);
    expect(res.values.months).toBe(240);
  });

  it("flags each bad field separately", () => {
    const res = validate({ amount: "500", rate: "99", tenure: "0", unit: "months" });
    expect(Object.keys(res.errors).sort()).toEqual(["amount", "rate", "tenure"]);
  });

  it("rejects a tenure that is not a whole number of months", () => {
    expect(validate({ ...good, tenure: "2.55" }).errors.tenure).toMatch(/whole number/);
  });

  it("rejects tenure above 30 years", () => {
    expect(validate({ ...good, tenure: "31" }).ok).toBe(false);
  });
});
