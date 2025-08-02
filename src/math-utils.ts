type Operation = "add" | "subtract" | "multiply" | "divide";

type MemoKey = string;
type MemoStore = Record<MemoKey, number>;

const memo: Record<Operation, MemoStore> = {
  add: {},
  subtract: {},
  multiply: {},
  divide: {},
};

function getMemoKey(a: number, b: number): string {
  return `${a},${b}`;
}

export function add(a: number, b: number): number {
  const key = getMemoKey(a, b);
  if (memo.add[key] !== undefined) return memo.add[key];
  return (memo.add[key] = a + b);
}

export function subtract(a: number, b: number): number {
  const key = getMemoKey(a, b);
  if (memo.subtract[key] !== undefined) return memo.subtract[key];
  return (memo.subtract[key] = a - b);
}

export function multiply(a: number, b: number): number {
  const key = getMemoKey(a, b);
  if (memo.multiply[key] !== undefined) return memo.multiply[key];
  return (memo.multiply[key] = a * b);
}

export function divide(a: number, b: number): number {
  const key = getMemoKey(a, b);
  if (memo.divide[key] !== undefined) return memo.divide[key];
  if (b === 0) throw new Error("Cannot divide by zero");
  return (memo.divide[key] = a / b);
}
