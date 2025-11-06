const ADJ = ["calm","soft","warm","simple","quiet","bright","gentle","airy","cozy","clean"];
const NOUN = ["studio","corner","nook","living","reading","workspace","bedroom","kitchen","hall","loft"];

export function randomName(): string {
  const a = ADJ[Math.floor(Math.random()*ADJ.length)];
  const n = NOUN[Math.floor(Math.random()*NOUN.length)];
  return `${a} ${n}`;
}

export function generateNames(n: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < n; i++) out.push(randomName());
  return out;
}
