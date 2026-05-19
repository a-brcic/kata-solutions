# Kata Solutions 🥋

Codewars kata solutions — with explanations of the algorithms and reasoning behind them.

Not just "here's the code that passes" — but **why** it works.

## Solutions

### The Millionth Fibonacci Kata — 3 kyu

**Challenge:** Compute F(n) for any n, including very large and negative values.

**Naive approaches fail because:**
- Recursive Fibonacci is O(2^n) — way too slow for n = 1,000,000
- Iterative O(n) is better, but still too slow for very large n
- Standard algorithms don't handle negative indices

**Solution: Fast Doubling Algorithm — O(log n)**

The fast doubling algorithm uses two mathematical identities to halve 
the problem at each step, achieving O(log n) time complexity:

F(2k)   = F(k) * (2*F(k+1) - F(k))
F(2k+1) = F(k)^2 + F(k+1)^2

This means to compute F(1,000,000), we only need ~20 recursive steps 
instead of a million.

**The negative index case:**

Most people don't know that Fibonacci extends into negative indices.
The rule is:

F(-n) = (-1)^(n+1) * F(n)

So: F(-1) = 1, F(-2) = -1, F(-3) = 2, F(-4) = -3 ...

The fast doubling identities assume positive n, so negative indices 
need a separate code path — compute F(|n|) first, then apply the 
negation formula.

**BigInt** is required because Fibonacci numbers grow astronomically 
large. F(1,000,000) has over 200,000 digits.

## Stack
- JavaScript
- BigInt for arbitrary precision arithmetic

## Source
- [Codewars — The Millionth Fibonacci Kata](https://www.codewars.com/kata/53d40c1e2f13e331fc000c26)
- Fast doubling algorithm by [Project Nayuki](https://www.nayuki.io/page/fast-fibonacci-algorithms)
