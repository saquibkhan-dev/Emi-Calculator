# Loan EMI calculator

A small React component that takes a loan amount, a yearly interest rate and a tenure, and shows the monthly EMI, the total interest and the total you'll repay. Amounts are in rupees and use Indian digit grouping (₹10,00,000).

## How the EMI is worked out

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

`P` is the amount, `r` is the yearly rate ÷ 12 ÷ 100, and `n` is the number of months. Total payable is EMI × n, and total interest is that minus `P`. At a 0% rate the formula divides by zero, so the code uses `P / n` instead.

As a check, ₹10,00,000 at 8.5% for 20 years comes to ₹8,678.23 a month. That case is one of the tests.


## Where things are

- `src/EmiCalculator.jsx` is the component you import. It lays out the form and the result.
- `src/hooks/useEmiForm.js` holds the form state, the touched-field tracking and the calculation.
- `src/components/Field.jsx` is one labelled input with its hint or error.
- `src/components/ResultPanel.jsx` shows the EMI, the split bar and the totals.
- `src/emi.js` has the formula, limits, parsing and validation as plain functions.
- `src/emi.test.js` has the tests (Vitest).
- `src/main.jsx` is the Main page.

