/** Today in the visitor's own time zone, as YYYY-MM-DD. */
export function todayIso() {
  const now = new Date();
  const two = (n: number) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}

/** "1 line", "2 lines". */
export function count(amount: number, singular: string, plural = `${singular}s`) {
  return `${amount.toLocaleString("en-IN")} ${amount === 1 ? singular : plural}`;
}

/** Amount with Indian digit grouping, such as 1,00,000.00. */
export function indianAmount(amount: number) {
  return amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
