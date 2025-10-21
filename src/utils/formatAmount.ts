export function formatAmount(amount: number): string {
  return amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

export function parseAmount(formattedAmount: string): number {
  const normalized = formattedAmount.replace(/,/g, "");
  return parseFloat(normalized);
}
