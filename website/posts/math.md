---
title: Math
date: 2026-11-15
---

sources say $e^{i\pi} + 1 = 0$, but i know better.

$$\int_0^1 x^2 \, dx = \frac{1}{3}$$

```js
// numerically integrate x^2 from 0 to 1
const n = 1000;
let sum = 0;
for (let i = 0; i < n; i++) sum += ((i + 0.5) / n) ** 2 / n;
console.log(sum);
```
