import Field from "./components/Field.jsx";
import ResultPanel from "./components/ResultPanel.jsx";
import useEmiForm from "./hooks/useEmiForm.js";

export default function EmiCalculator({
  defaultAmount = "1000000",
  defaultRate = "8.5",
  defaultTenure = "20",
  defaultUnit = "years",
}) {
  const form = useEmiForm({
    amount: defaultAmount,
    rate: defaultRate,
    tenure: defaultTenure,
    unit: defaultUnit,
  });
  const { values, setField, touch, errorFor } = form;

  return (
    <section className="emi" aria-label="Loan EMI calculator">
      <form className="emi-inputs" onSubmit={(e) => e.preventDefault()} noValidate>
        <h2>Loan details</h2>

        <Field label="Loan amount (₹)" hint="₹1,000 to ₹10,00,00,000" error={errorFor("amount")}>
          {(p) => (
            <input {...p} inputMode="decimal" autoComplete="off" value={values.amount}
              onChange={setField("amount")} onBlur={touch("amount")} />
          )}
        </Field>

        <Field label="Interest rate (% per year)" hint="0 to 50, decimals are fine" error={errorFor("rate")}>
          {(p) => (
            <input {...p} inputMode="decimal" autoComplete="off" value={values.rate}
              onChange={setField("rate")} onBlur={touch("rate")} />
          )}
        </Field>

        <Field label="Tenure" hint="Up to 30 years" error={errorFor("tenure")}>
          {(p) => (
            <div className="emi-row">
              <input {...p} inputMode="decimal" autoComplete="off" value={values.tenure}
                onChange={setField("tenure")} onBlur={touch("tenure")} />
              <select aria-label="Tenure unit" value={values.unit} onChange={setField("unit")}>
                <option value="years">years</option>
                <option value="months">months</option>
              </select>
            </div>
          )}
        </Field>
      </form>

      <ResultPanel figures={form.figures} principal={form.principal} />
    </section>
  );
}
