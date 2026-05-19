/**
 * The Millionth Fibonacci Kata - 3 kyu
 * https://www.codewars.com/kata/53d40c1e2f13e331fc000c26
 *
 * Computes F(n) for any integer n, including negative indices and
 * very large values (n up to 1,000,000+).
 *
 * Naive recursive and iterative O(n) approaches are too slow for large n.
 * This solution uses the Fast Doubling algorithm - O(log n) time complexity.
 *
 * Fast Doubling identities:
 *   F(2k)   = F(k) * (2*F(k+1) - F(k))
 *   F(2k+1) = F(k)^2 + F(k+1)^2
 *
 * Negative indices:
 *   The Fibonacci sequence extends into negative n via:
 *   F(-n) = (-1)^(n+1) * F(n)
 *
 *   Fast doubling identities assume positive n, so negative indices
 *   are handled by a separate code path.
 *
 * BigInt is required because Fibonacci numbers grow astronomically large.
 * F(1,000,000) has over 200,000 digits.
 *
 * Algorithm credit: Project Nayuki (2023) — Public Domain
 * https://www.nayuki.io/page/fast-fibonacci-algorithms
 */

// Public entry point — returns F(n)
function fib(n) {
  if (n <= 0) {
    return negativeFibonacci(n)[0];
  }
  return positiveFibonacci(n)[0];
}

function negativeFibonacci(n) {
  if (n == 0)
    return [0n, 1n];
  else {
    const [a, b] = negativeFibonacci(Math.ceil(n / 2));
    const c = a * (b * 2n + a);
    const d = a * a + b * b;
    if (n % 2 == 0)
      return [c, d];
    else
      return [d, c - d];
  }
}

function positiveFibonacci(n) {
  if (n == 0)
    return [0n, 1n];
  else {
    const [a, b] = positiveFibonacci(Math.floor(n / 2));
    const c = a * (b * 2n - a);
    const d = a * a + b * b;
    if (n % 2 == 0)
      return [c, d];
    else
      return [d, c + d];
  }
}
