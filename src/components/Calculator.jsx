import { useState } from 'react';
import { calculateRepayment, formatCurrency } from '../utils/mortgage';
import { saveCalculation } from '../utils/storage';

export default function Calculator({ onSave }) {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [result, setResult] = useState(null);

  function calculate() {
    const p = parseFloat(principal), r = parseFloat(rate), y = parseFloat(years);
    if (!p || !r || !y) return;
    const monthly = calculateRepayment(p, r, y);
    const totalPaid = monthly * y * 12;
    const totalInterest = totalPaid - p;
    setResult({ monthly, totalPaid, totalInterest, principal: p, rate: r, years: y });
  }

  function handleSave() {
    if (!result) return;
    const saved = saveCalculation({ label: `${formatCurrency(result.principal)} @ ${result.rate}% / ${result.years}yr`, ...result });
    onSave(saved);
  }

  return (
    <>
      <div className="card">
        <h3>Loan Details</h3>
        <div className="form-group">
          <label>Loan Amount ($)</label>
          <input type="number" placeholder="500000" value={principal} onChange={e => setPrincipal(e.target.value)} />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Interest Rate (%)</label>
            <input type="number" step="0.01" placeholder="6.5" value={rate} onChange={e => setRate(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Loan Term (years)</label>
            <input type="number" placeholder="30" value={years} onChange={e => setYears(e.target.value)} />
          </div>
        </div>
        <button className="btn" onClick={calculate}>Calculate</button>
      </div>

      {result && (
        <div className="card">
          <h3>Results</h3>
          <div className="result-grid">
            <div className="result-item highlight">
              <div className="value">{formatCurrency(result.monthly)}</div>
              <div className="label">Monthly Payment</div>
            </div>
            <div className="result-item">
              <div className="value">{formatCurrency(result.totalPaid)}</div>
              <div className="label">Total Paid</div>
            </div>
            <div className="result-item">
              <div className="value">{formatCurrency(result.totalInterest)}</div>
              <div className="label">Total Interest</div>
            </div>
            <div className="result-item">
              <div className="value">{((result.totalInterest / result.principal) * 100).toFixed(0)}%</div>
              <div className="label">Interest Ratio</div>
            </div>
          </div>
          <button className="btn-outline btn" style={{ marginTop: '1rem' }} onClick={handleSave}>💾 Save Calculation</button>
        </div>
      )}
    </>
  );
}
