export function getNetWorth(finances) {
  if (!finances) return 0;
  return (finances.balance ?? 0) - (finances.debts ?? 0);
}
