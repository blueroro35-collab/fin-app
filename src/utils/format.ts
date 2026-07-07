/** Format a KRW amount, e.g. 17000 -> "17,000원". */
export function formatKRW(amount: number): string {
  return `${Math.round(amount).toLocaleString('ko-KR')}원`;
}

/** Format without the 원 suffix, e.g. 17000 -> "17,000". */
export function formatNumber(amount: number): string {
  return Math.round(amount).toLocaleString('ko-KR');
}
