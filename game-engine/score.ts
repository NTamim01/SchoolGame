function normalize(s: string) {
  return s
    .normalize("NFC")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[০-৯]/g, (c) => String("০১২৩৪৫৬৭৮৯".indexOf(c)))
    .toLowerCase();
}
export function matches(key: string, answer: string[]) {
  if (answer.length !== 1) return false;
  const value = normalize(answer[0]);
  return /^\d+$/.test(key)
    ? /^\d+(?:\.0+)?$/.test(value) && Number(key) === Number(value)
    : normalize(key) === value;
}
export function shuffle(items: string[]) {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
