import { useId } from "react";

export default function Field({ label, hint, error, children }) {
  const id = useId();
  return (
    <div className="emi-field">
      <label htmlFor={id}>{label}</label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": `${id}-msg` })}
      <p id={`${id}-msg`} className={error ? "emi-msg emi-error" : "emi-msg"}>
        {error || hint}
      </p>
    </div>
  );
}
