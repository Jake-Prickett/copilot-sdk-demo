/**
 * Demo utilities for copilot-sdk-demo.
 */

export function add(a: number, b: number): number {
  return a + b;
}

export function greet(name: string): string {
  return `Hello, ${name}!`;
}

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0] ?? '';
}
