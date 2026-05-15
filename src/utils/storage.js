const STORAGE_KEY = 'mortgage-helper-saved';

export function getSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch { return []; }
}

export function saveCalculation(calc) {
  const saved = getSaved();
  saved.unshift({ ...calc, id: Date.now(), date: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  return saved;
}

export function deleteCalculation(id) {
  const saved = getSaved().filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  return saved;
}
