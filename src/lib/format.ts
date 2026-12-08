export function formatBDT(amount: number): string {
  if (!Number.isFinite(amount) || amount <= 0) return "Call for Price";
  return `৳${amount.toLocaleString("en-BD", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function parseStoreMinorPrice(
  raw: string | number | undefined,
  minorUnit = 2
): number {
  const num = Number(raw ?? 0);
  if (!Number.isFinite(num)) return 0;
  return num / Math.pow(10, minorUnit);
}
