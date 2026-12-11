import { useMemo, useState } from "react";
import { calculateEmi, validate } from "../emi.js";

export default function useEmiForm({ amount, rate, tenure, unit }) {
  const [values, setValues] = useState({ amount, rate, tenure, unit });

  const [touched, setTouched] = useState({});

  const result = useMemo(() => validate(values), [values]);
  const figures = result.ok ? calculateEmi(result.values) : null;

  const setField = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }));
  const touch = (name) => () => setTouched((t) => ({ ...t, [name]: true }));
  const errorFor = (name) => (!result.ok && touched[name] ? result.errors[name] : "");

  return {
    values,
    principal: result.ok ? result.values.principal : null,
    figures,
    setField,
    touch,
    errorFor,
  };
}
