## Исходный код: Трапеция, Ромб и вывод KaTeX

```javascript
// ...
// Проверка существования трапеции по 4 сторонам
const diff = Math.abs(a - b);
if (diff === 0 || diff >= c + d || c >= diff + d || d >= diff + c)
    return setError('tr-err', 'Трапеция не существует');

// Площадь ромба по стороне и углу (в градусах)
const S = a * a * Math.sin((ang * Math.PI) / 180);

// Вывод результата через локальный KaTeX (до 5 знаков)
function renderTex(id, tex) {
    document.getElementById(id).innerHTML =
        katex.renderToString(tex, { throwOnError: false });
}
// ...
```
