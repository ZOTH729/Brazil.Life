export function createInitialState() {
  return {
    version: 1,
    createdAt: new Date().toISOString(),
    currentYear: new Date().getFullYear(),
    character: null,
    family: [],
    relationships: [],
    finances: { balance: 0, income: 0, expenses: 0, debts: 0 },
    history: []
  };
}
