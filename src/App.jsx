import { useMemo, useState } from "react";
import { Calculator, IndianRupee, Percent, CalendarDays, RotateCcw, TrendingUp } from "lucide-react";

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

export default function App() {
  const [amount, setAmount] = useState("1000000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");
  const [tenureUnit, setTenureUnit] = useState("years");
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const validate = () => {
    const next = {};
    const principal = Number(amount);
    const annualRate = Number(rate);
    const duration = Number(tenure);

    if (!amount.trim() || !Number.isFinite(principal) || principal <= 0)
      next.amount = "Enter a loan amount greater than zero.";
    if (!rate.trim() || !Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100)
      next.rate = "Enter an annual rate between 0 and 100%.";
    if (!tenure.trim() || !Number.isFinite(duration) || duration <= 0)
      next.tenure = "Enter a tenure greater than zero.";
    else if (tenureUnit === "years" && duration > 50)
      next.tenure = "Tenure cannot exceed 50 years.";
    else if (tenureUnit === "months" && duration > 600)
      next.tenure = "Tenure cannot exceed 600 months.";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const calculateEMI = (event) => {
    event.preventDefault();
    if (!validate()) {
      setResult(null);
      return;
    }

    const principal = Number(amount);
    const monthlyRate = Number(rate) / 12 / 100;
    const months = Number(tenure) * (tenureUnit === "years" ? 12 : 1);

    const emi = monthlyRate === 0
      ? principal / months
      : principal * monthlyRate * Math.pow(1 + monthlyRate, months) /
        (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayment = emi * months;
    setResult({
      emi,
      totalInterest: totalPayment - principal,
      totalPayment,
      months,
      principal
    });
  };

  const reset = () => {
    setAmount("");
    setRate("");
    setTenure("");
    setTenureUnit("years");
    setErrors({});
    setResult(null);
  };

  const interestPercent = useMemo(() => {
    if (!result || result.totalPayment === 0) return 0;
    return (result.totalInterest / result.totalPayment) * 100;
  }, [result]);

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="EMI Wise home">
          <span className="brand-mark"><Calculator size={20} /></span>
          <span>EMI<span className="brand-accent">Wise</span></span>
        </a>
        <span className="top-note">Simple. Clear. Calculated.</span>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="eyebrow-dot" /> SMART FINANCIAL PLANNING</div>
        <h1>Plan your loan.<br /><span>Know your EMI.</span></h1>
        <p>Estimate your monthly payments and understand the total cost of your loan before you commit.</p>
      </section>

      <section className="calculator-layout">
        <form className="input-card" onSubmit={calculateEMI} noValidate>
          <div className="card-heading">
            <div>
              <p className="section-kicker">LOAN DETAILS</p>
              <h2>Enter your details</h2>
            </div>
            <span className="heading-icon"><Calculator size={21} /></span>
          </div>

          <div className="field">
            <label htmlFor="amount">Loan amount</label>
            <div className={`input-wrap ${errors.amount ? "has-error" : ""}`}>
              <IndianRupee size={18} />
              <input id="amount" type="number" min="1" step="1" placeholder="e.g. 1000000"
                value={amount} onChange={(e) => { setAmount(e.target.value); setErrors(p => ({...p, amount: ""})); }} />
            </div>
            {errors.amount && <small className="error">{errors.amount}</small>}
          </div>

          <div className="field">
            <label htmlFor="rate">Annual interest rate</label>
            <div className={`input-wrap ${errors.rate ? "has-error" : ""}`}>
              <input id="rate" type="number" min="0" max="100" step="0.01" placeholder="e.g. 8.5"
                value={rate} onChange={(e) => { setRate(e.target.value); setErrors(p => ({...p, rate: ""})); }} />
              <Percent size={18} />
            </div>
            {errors.rate && <small className="error">{errors.rate}</small>}
          </div>

          <div className="field">
            <label htmlFor="tenure">Loan tenure</label>
            <div className={`input-wrap tenure-wrap ${errors.tenure ? "has-error" : ""}`}>
              <CalendarDays size={18} />
              <input id="tenure" type="number" min="1" step="1" placeholder="e.g. 5"
                value={tenure} onChange={(e) => { setTenure(e.target.value); setErrors(p => ({...p, tenure: ""})); }} />
              <select aria-label="Tenure unit" value={tenureUnit} onChange={(e) => setTenureUnit(e.target.value)}>
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </div>
            {errors.tenure && <small className="error">{errors.tenure}</small>}
          </div>

          <div className="button-row">
            <button className="calculate-btn" type="submit">Calculate EMI <TrendingUp size={17} /></button>
            <button className="reset-btn" type="button" onClick={reset} aria-label="Reset calculator"><RotateCcw size={17} /> Reset</button>
          </div>
          <p className="form-footnote">Your inputs stay in this browser session and are not sent anywhere.</p>
        </form>

        <section className="result-card" aria-live="polite">
          <div className="result-top">
            <div>
              <p className="section-kicker light-kicker">YOUR ESTIMATE</p>
              <h2>Monthly EMI</h2>
            </div>
            <span className="result-icon"><IndianRupee size={21} /></span>
          </div>

          {result ? (
            <>
              <div className="emi-value">{money(result.emi)}<span> / month</span></div>
              <p className="result-caption">Based on the loan details you entered</p>
              <div className="result-divider" />
              <div className="breakdown">
                <div><span>Loan principal</span><strong>{money(result.principal)}</strong></div>
                <div><span>Total interest</span><strong>{money(result.totalInterest)}</strong></div>
                <div><span>Total payment</span><strong>{money(result.totalPayment)}</strong></div>
                <div><span>Repayment period</span><strong>{result.months} months</strong></div>
              </div>
              <div className="share-bar" aria-label={`Principal ${100 - interestPercent.toFixed(1)} percent, interest ${interestPercent.toFixed(1)} percent`}>
                <span style={{ width: `${100 - interestPercent}%` }} />
                <span style={{ width: `${interestPercent}%` }} />
              </div>
              <div className="legend">
                <span><i className="principal-dot" /> Principal <b>{(100 - interestPercent).toFixed(1)}%</b></span>
                <span><i className="interest-dot" /> Interest <b>{interestPercent.toFixed(1)}%</b></span>
              </div>
            </>
          ) : (
            <div className="empty-result">
              <div className="empty-illustration"><Calculator size={34} /></div>
              <h3>Your results will appear here</h3>
              <p>Enter your loan details and select <strong>Calculate EMI</strong> to see your monthly payment and interest breakdown.</p>
            </div>
          )}
          <p className="result-disclaimer">Illustrative estimate only. Actual lender terms, fees and rounding may differ.</p>
        </section>
      </section>

      <footer>Built with React <span>•</span> Loan EMI Calculator</footer>
    </main>
  );
}
