

export const LIMITS = {
  amount: { min: 1000, max: 100000000 }, 
  rate: { min: 0, max: 50 }, 
  months: { min: 1, max: 360 }, 
};

export function calculateEmi({ principal, annualRate, months }) {
  const r = annualRate / 12 / 100;
  let emi;
  if (r === 0) {
    emi = principal / months;
  } else {
    const growth = Math.pow(1 + r, months);
    emi = (principal * r * growth) / (growth - 1);
  }
  const totalPayable = emi * months;
  return { emi, totalPayable, totalInterest: totalPayable - principal };
}

export function parseNumber(text) {
  const cleaned = String(text).replace(/[,\s]/g, "");
  if (!/^\d+(\.\d+)?$/.test(cleaned)) return NaN;
  return Number(cleaned);
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const inrWhole = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export const formatMoney = (n) => inr.format(n);
export const formatWhole = (n) => inrWhole.format(n);

export function validate({ amount, rate, tenure, unit }) {
  const errors = {};
  const a = parseNumber(amount);
  const r = parseNumber(rate);
  const t = parseNumber(tenure);

  if (Number.isNaN(a) || a < LIMITS.amount.min || a > LIMITS.amount.max) {
    errors.amount = `Enter an amount between ₹${formatWhole(LIMITS.amount.min)} and ₹${formatWhole(LIMITS.amount.max)}.`;
  }
  if (Number.isNaN(r) || r < LIMITS.rate.min || r > LIMITS.rate.max) {
    errors.rate = `Enter a yearly rate between ${LIMITS.rate.min}% and ${LIMITS.rate.max}%.`;
  }

  const months = unit === "years" ? t * 12 : t;
  if (Number.isNaN(t)) {
    errors.tenure = "Enter the tenure as a number.";
  } else if (Math.abs(months - Math.round(months)) > 1e-9) {
    errors.tenure = "Tenure has to work out to a whole number of months.";
  } else if (months < LIMITS.months.min || months > LIMITS.months.max) {
    errors.tenure = "Enter a tenure between 1 month and 30 years (360 months).";
  }

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, values: { principal: a, annualRate: r, months: Math.round(months) } };
}
