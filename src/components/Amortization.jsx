import { useState } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { generateAmortization, calculateRepayment, formatCurrency } from '../utils/mortgage';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export default function Amortization() {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [years, setYears] = useState('');
  const [schedule, setSchedule] = useState(null);

  function generate() {
    const p = parseFloat(principal), r = parseFloat(rate), y = parseFloat(years);
    if (!p || !r || !y) return;
    setSchedule(generateAmortization(p, r, y));
  }

  const chartData = schedule ? {
    labels: schedule.filter((_, i) => i % 12 === 11).map(s => `Yr ${Math.ceil(s.month / 12)}`),
    datasets: [
      { label: 'Balance', data: schedule.filter((_, i) => i % 12 === 11).map(s => s.balance), borderColor: '#00e5ff', backgroundColor: 'rgba(0,229,255,0.1)', fill: true, tension: 0.3, pointRadius: 0 },
      { label: 'Cumulative Interest', data: schedule.filter((_, i) => i % 12 === 11).map((_, idx) => schedule.slice(0, (idx + 1) * 12).reduce((s, m) => s + m.interest, 0)), borderColor: '#f472b6', backgroundColor: 'rgba(244,114,182,0.1)', fill: true, tension: 0.3, pointRadius: 0 },
    ]
  } : null;

  const chartOptions = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#f0f0f0' } } },
    scales: {
      y: { ticks: { color: '#8a8a9a', callback: v => '$' + (v / 1000).toFixed(0) + 'k' }, grid: { color: 'rgba(255,255,255,0.05)' } },
      x: { ticks: { color: '#8a8a9a' }, grid: { display: false } }
    }
  };

  return (
    <>
      <div className="card">
        <h3>Generate Schedule</h3>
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
        <button className="btn" onClick={generate}>Generate Schedule</button>
      </div>

      {schedule && (
        <div className="card">
          <h3>Amortization Chart</h3>
          <div className="chart-container">
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>
      )}

      {schedule && (
        <div className="card">
          <h3>Year-by-Year Breakdown</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', fontSize: '0.8rem', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ color: 'var(--muted)', textAlign: 'left' }}>
                  <th style={{ padding: '0.5rem' }}>Year</th>
                  <th style={{ padding: '0.5rem' }}>Principal</th>
                  <th style={{ padding: '0.5rem' }}>Interest</th>
                  <th style={{ padding: '0.5rem' }}>Balance</th>
                </tr>
              </thead>
              <tbody>
                {schedule.filter((_, i) => i % 12 === 11).map((row, idx) => {
                  const yearPrincipal = schedule.slice(idx * 12, (idx + 1) * 12).reduce((s, m) => s + m.principal, 0);
                  const yearInterest = schedule.slice(idx * 12, (idx + 1) * 12).reduce((s, m) => s + m.interest, 0);
                  return (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                      <td style={{ padding: '0.5rem' }}>{idx + 1}</td>
                      <td style={{ padding: '0.5rem', color: 'var(--success)' }}>{formatCurrency(yearPrincipal)}</td>
                      <td style={{ padding: '0.5rem', color: '#f472b6' }}>{formatCurrency(yearInterest)}</td>
                      <td style={{ padding: '0.5rem' }}>{formatCurrency(row.balance)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
