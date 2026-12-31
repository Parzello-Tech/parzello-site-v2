export { cn } from "cn"

export function formatPublishedDateTime(value: string): string {
  const match = value.match(/^(\d{4}-\d{2}-\d{2})(?:T(\d{2}:\d{2}))?/);
  if (!match) return value;
  const [, date, time] = match;
  return time ? `${date} • ${time} WIB` : date;
}
