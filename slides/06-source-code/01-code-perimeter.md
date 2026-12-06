## Исходный код: Круг и Треугольник

```javascript
// ...
function updateCircle(source) {
    if (source === 'r') clearInputs(['c-p']);
    const r = getVal('c-r');
    if (r <= 0) return setError('c-err', 'Фигура не существует');
    renderTex('c-out-p', `P = 2\\pi \\cdot ${r} = ${fmt(2 * Math.PI * r)}`);
    renderTex('c-out-s', `S = \\pi \\cdot ${r}^2 = ${fmt(Math.PI * r * r)}`);
}

// Проверка существования треугольника и формула Герона
if (a + b <= c || a + c <= b || b + c <= a)
    return setError('tri-err', 'Треугольник не существует');
const p = (a + b + c) / 2;
const S = Math.sqrt(p * (p - a) * (p - b) * (p - c));
// ...

