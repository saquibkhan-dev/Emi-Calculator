import { formatMoney } from "../emi.js";

export default function ResultPanel({ figures, principal }) {
  if (!figures) {
    return (
      <div className="emi-result" aria-live="polite">
        <p className="emi-empty">Fill in a valid amount, rate and tenure to see your EMI.</p>
      </div>
    );
  }

  const interestShare = (figures.totalInterest / figures.totalPayable) * 100;

  return (
    <div className="emi-result" aria-live="polite">
      <p className="emi-label">Monthly EMI</p>
      <p className="emi-big">{formatMoney(figures.emi)}</p>

      <div className="emi-bar" role="img"
        aria-label={`${interestShare.toFixed(0)}% of what you repay is interest`}>
        <span className="emi-bar-principal" style={{ width: `${100 - interestShare}%` }} />
        <span className="emi-bar-interest" style={{ width: `${interestShare}%` }} />
      </div>

      <dl>
        <div><dt><i className="dot dot-principal" />Principal</dt><dd>{formatMoney(principal)}</dd></div>
        <div><dt><i className="dot dot-interest" />Total interest</dt><dd>{formatMoney(figures.totalInterest)}</dd></div>
        <div className="emi-total"><dt>Total payable</dt><dd>{formatMoney(figures.totalPayable)}</dd></div>
      </dl>
    </div>
  );
}
