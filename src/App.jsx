import { useState } from 'react';
import Calculator from './components/Calculator';
import Amortization from './components/Amortization';
import Saved from './components/Saved';
import { getSaved } from './utils/storage';

const TABS = ['Calculator', 'Schedule', 'Saved'];

export default function App() {
  const [tab, setTab] = useState(0);
  const [saved, setSaved] = useState(getSaved);

  return (
    <>
      <div className="bg-orbs" />
      <div className="app">
        <div className="header">
          <h1>🏠 Smart Mortgage Helper</h1>
          <p>crunch the numbers, make better decisions</p>
        </div>

        <div className="tabs">
          {TABS.map((t, i) => (
            <button key={t} className={tab === i ? 'active' : ''} onClick={() => setTab(i)}>{t}</button>
          ))}
        </div>

        {tab === 0 && <Calculator onSave={setSaved} />}
        {tab === 1 && <Amortization />}
        {tab === 2 && <Saved saved={saved} onUpdate={setSaved} />}
      </div>
    </>
  );
}
