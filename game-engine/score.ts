export function matches(key: string[], answer: string[]) {
  return answer.length === key.length && key.every((v, i) => answer[i] === v);
}
export function shuffle(items: string[]) {
  const a = items.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  if (matches(items, a)) a.push(a.shift()!);
  return a;
}
