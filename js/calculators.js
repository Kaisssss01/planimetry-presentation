// Вспомогательные функции
function fmt(num) {
    return Number(num.toFixed(5));
}

function getVal(id) {
    const raw = document.getElementById(id).value.trim();
    if (raw === '') return null;
    return parseFloat(raw);
}

function clearInputs(ids) {
    ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });
}

function renderTex(id, tex) {
    const el = document.getElementById(id);
    if (!el) return;
    if (typeof katex !== 'undefined') {
        el.innerHTML = katex.renderToString(tex, { throwOnError: false });
    } else {
        el.textContent = tex;
    }
}

function setError(id, msg) {
    const el = document.getElementById(id);
    if (el) el.textContent = msg || '';
}

function degToRad(deg) {
    return (deg * Math.PI) / 180;
}

// =========================================================
// 1. КРУГ (P по r; S по r и по P)
// =========================================================
function updateCircle(source) {
    if (source === 'r') clearInputs(['c-p']);
    if (source === 'p') clearInputs(['c-r']);

    const r = getVal('c-r');
    const pIn = getVal('c-p');
    setError('c-err', '');

    if (r !== null) {
        if (r <= 0) {
            setError('c-err', 'Фигура не существует: r должно быть > 0');
            renderTex('c-out-p', 'P = \\text{—}');
            renderTex('c-out-s', 'S = \\text{—}');
            return;
        }
        const P = 2 * Math.PI * r;
        const S = Math.PI * r * r;
        renderTex('c-out-p', `P = 2\\pi \\cdot ${r} = ${fmt(P)}`);
        renderTex('c-out-s', `S = \\pi \\cdot ${r}^2 = ${fmt(S)}`);
        return;
    }

    if (pIn !== null) {
        if (pIn <= 0) {
            setError('c-err', 'Фигура не существует: P должно быть > 0');
            renderTex('c-out-p', 'P = \\text{—}');
            renderTex('c-out-s', 'S = \\text{—}');
            return;
        }
        const S = (pIn * pIn) / (4 * Math.PI);
        renderTex('c-out-p', `P = ${fmt(pIn)}`);
        renderTex('c-out-s', `S = \\frac{${pIn}^2}{4\\pi} = ${fmt(S)}`);
        return;
    }

    renderTex('c-out-p', 'P = \\text{—}');
    renderTex('c-out-s', 'S = \\text{—}');
}

// =========================================================
// 2. КВАДРАТ (P по a; S по a и по диагонали d)
// =========================================================
function updateSquare(source) {
    if (source === 'a') clearInputs(['sq-d']);
    if (source === 'd') clearInputs(['sq-a']);

    const a = getVal('sq-a');
    const d = getVal('sq-d');
    setError('sq-err', '');

    if (a !== null) {
        if (a <= 0) {
            setError('sq-err', 'Фигура не существует: a должно быть > 0');
            renderTex('sq-out-p', 'P = \\text{—}');
            renderTex('sq-out-s', 'S = \\text{—}');
            return;
        }
        renderTex('sq-out-p', `P = 4 \\cdot ${a} = ${fmt(4 * a)}`);
        renderTex('sq-out-s', `S = ${a}^2 = ${fmt(a * a)}`);
        return;
    }

    if (d !== null) {
        if (d <= 0) {
            setError('sq-err', 'Фигура не существует: d должно быть > 0');
            renderTex('sq-out-p', 'P = \\text{—}');
            renderTex('sq-out-s', 'S = \\text{—}');
            return;
        }
        const P = (4 * d) / Math.SQRT2;
        const S = (d * d) / 2;
        renderTex('sq-out-p', `P = 2\\sqrt{2} \\cdot ${d} = ${fmt(P)}`);
        renderTex('sq-out-s', `S = \\frac{${d}^2}{2} = ${fmt(S)}`);
        return;
    }

    renderTex('sq-out-p', 'P = \\text{—}');
    renderTex('sq-out-s', 'S = \\text{—}');
}

// =========================================================
// 3. РОМБ (P по a; S по a и h, по a и углу, по диагоналям d1, d2)
// =========================================================
function updateRhombus(source) {
    if (source === 'h') clearInputs(['rh-ang', 'rh-d1', 'rh-d2']);
    if (source === 'ang') clearInputs(['rh-h', 'rh-d1', 'rh-d2']);
    if (source === 'diag') clearInputs(['rh-a', 'rh-h', 'rh-ang']);
    if (source === 'a') clearInputs(['rh-d1', 'rh-d2']);

    const a = getVal('rh-a');
    const h = getVal('rh-h');
    const ang = getVal('rh-ang');
    const d1 = getVal('rh-d1');
    const d2 = getVal('rh-d2');
    setError('rh-err', '');

    if (d1 !== null || d2 !== null) {
        if ((d1 !== null && d1 <= 0) || (d2 !== null && d2 <= 0)) {
            setError('rh-err', 'Фигура не существует: диагонали должны быть > 0');
            renderTex('rh-out-p', 'P = \\text{—}');
            renderTex('rh-out-s', 'S = \\text{—}');
            return;
        }
        if (d1 !== null && d2 !== null) {
            const side = Math.hypot(d1 / 2, d2 / 2);
            renderTex('rh-out-p', `P = ${fmt(4 * side)}`);
            renderTex('rh-out-s', `S = \\frac{${d1} \\cdot ${d2}}{2} = ${fmt((d1 * d2) / 2)}`);
            return;
        }
        renderTex('rh-out-p', 'P = \\text{—}');
        renderTex('rh-out-s', 'S = \\text{—}');
        return;
    }

    if (a !== null) {
        if (a <= 0) {
            setError('rh-err', 'Фигура не существует: сторона a должна быть > 0');
            renderTex('rh-out-p', 'P = \\text{—}');
            renderTex('rh-out-s', 'S = \\text{—}');
            return;
        }
        renderTex('rh-out-p', `P = 4 \\cdot ${a} = ${fmt(4 * a)}`);

        if (h !== null) {
            if (h <= 0 || h > a) {
                setError('rh-err', 'Фигура не существует: нужно 0 < h ≤ a');
                renderTex('rh-out-s', 'S = \\text{—}');
                return;
            }
            renderTex('rh-out-s', `S = ${a} \\cdot ${h} = ${fmt(a * h)}`);
            return;
        }
        if (ang !== null) {
            if (ang <= 0 || ang >= 180) {
                setError('rh-err', 'Фигура не существует: угол α должен быть от 0° до 180°');
                renderTex('rh-out-s', 'S = \\text{—}');
                return;
            }
            const S = a * a * Math.sin(degToRad(ang));
            renderTex('rh-out-s', `S = ${a}^2 \\cdot \\sin(${ang}^\\circ) = ${fmt(S)}`);
            return;
        }
        renderTex('rh-out-s', 'S = \\text{—}');
        return;
    }

    renderTex('rh-out-p', 'P = \\text{—}');
    renderTex('rh-out-s', 'S = \\text{—}');
}

// =========================================================
// 4. ПАРАЛЛЕЛОГРАММ (P по a, b; S по a и h, по a, b и углу)
// =========================================================
function updateParallelogram(source) {
    if (source === 'h') clearInputs(['par-ang']);
    if (source === 'ang') clearInputs(['par-h']);

    const a = getVal('par-a');
    const b = getVal('par-b');
    const h = getVal('par-h');
    const ang = getVal('par-ang');
    setError('par-err', '');

    if ((a !== null && a <= 0) || (b !== null && b <= 0) || (h !== null && h <= 0)) {
        setError('par-err', 'Фигура не существует: стороны и высота должны быть > 0');
        renderTex('par-out-p', 'P = \\text{—}');
        renderTex('par-out-s', 'S = \\text{—}');
        return;
    }

    if (a !== null && b !== null) {
        renderTex('par-out-p', `P = 2(${a} + ${b}) = ${fmt(2 * (a + b))}`);
    } else {
        renderTex('par-out-p', 'P = \\text{—}');
    }

    if (a !== null && h !== null) {
        if (b !== null && h > b) {
            setError('par-err', 'Фигура не существует: высота h не может быть больше стороны b');
            renderTex('par-out-s', 'S = \\text{—}');
            return;
        }
        renderTex('par-out-s', `S = ${a} \\cdot ${h} = ${fmt(a * h)}`);
        return;
    }

    if (a !== null && b !== null && ang !== null) {
        if (ang <= 0 || ang >= 180) {
            setError('par-err', 'Фигура не существует: угол α должен быть от 0° до 180°');
            renderTex('par-out-s', 'S = \\text{—}');
            return;
        }
        const S = a * b * Math.sin(degToRad(ang));
        renderTex('par-out-s', `S = ${a} \\cdot ${b} \\cdot \\sin(${ang}^\\circ) = ${fmt(S)}`);
        return;
    }

    renderTex('par-out-s', 'S = \\text{—}');
}

// =========================================================
// 5. ТРАПЕЦИЯ (P по a,b,c,d; S по a,b,h и по m,h)
// =========================================================
function updateTrapezoid(source) {
    if (source === 'm') clearInputs(['tr-a', 'tr-b', 'tr-c', 'tr-d']);
    if (source === 'side') clearInputs(['tr-m']);

    const a = getVal('tr-a');
    const b = getVal('tr-b');
    const c = getVal('tr-c');
    const d = getVal('tr-d');
    const h = getVal('tr-h');
    const m = getVal('tr-m');
    setError('tr-err', '');

    const nums = [a, b, c, d, h, m].filter((v) => v !== null);
    if (nums.some((v) => v <= 0)) {
        setError('tr-err', 'Фигура не существует: все параметры должны быть > 0');
        renderTex('tr-out-p', 'P = \\text{—}');
        renderTex('tr-out-s', 'S = \\text{—}');
        return;
    }

    // Периметр по 4 сторонам с проверкой существования трапеции
    if (a !== null && b !== null && c !== null && d !== null) {
        const diff = Math.abs(a - b);
        if (diff === 0 || diff >= c + d || c >= diff + d || d >= diff + c) {
            setError('tr-err', 'Трапеция с такими 4 сторонами не существует');
            renderTex('tr-out-p', 'P = \\text{—}');
            renderTex('tr-out-s', 'S = \\text{—}');
            return;
        }
        renderTex('tr-out-p', `P = ${a}+${b}+${c}+${d} = ${fmt(a + b + c + d)}`);
    } else {
        renderTex('tr-out-p', 'P = \\text{—}');
    }

    // Площадь через среднюю линию и высоту
    if (m !== null && h !== null) {
        renderTex('tr-out-s', `S = ${m} \\cdot ${h} = ${fmt(m * h)}`);
        return;
    }

    // Площадь через основания и высоту
    if (a !== null && b !== null && h !== null) {
        if ((c !== null && h > c) || (d !== null && h > d)) {
            setError('tr-err', 'Фигура не существует: высота h больше боковой стороны');
            renderTex('tr-out-s', 'S = \\text{—}');
            return;
        }
        renderTex('tr-out-s', `S = \\frac{${a}+${b}}{2} \\cdot ${h} = ${fmt(((a + b) / 2) * h)}`);
        return;
    }

    renderTex('tr-out-s', 'S = \\text{—}');
}

// =========================================================
// 6. ТРЕУГОЛЬНИК (P по a,b,c; S по a,h; по a,b,α; по Герону a,b,c)
// =========================================================
function updateTriangle(source) {
    if (source === 'h') clearInputs(['tri-ang']);
    if (source === 'ang') clearInputs(['tri-h', 'tri-c']);
    if (source === 'c') clearInputs(['tri-ang']);

    const a = getVal('tri-a');
    const b = getVal('tri-b');
    const c = getVal('tri-c');
    const h = getVal('tri-h');
    const ang = getVal('tri-ang');
    setError('tri-err', '');

    const nums = [a, b, c, h].filter((v) => v !== null);
    if (nums.some((v) => v <= 0)) {
        setError('tri-err', 'Фигура не существует: стороны и высота должны быть > 0');
        renderTex('tri-out-p', 'P = \\text{—}');
        renderTex('tri-out-s', 'S = \\text{—}');
        return;
    }

    // По 3 сторонам (Периметр + Герон)
    if (a !== null && b !== null && c !== null) {
        if (a + b <= c || a + c <= b || b + c <= a) {
            setError('tri-err', 'Треугольник не существует (нарушено неравенство сторон)');
            renderTex('tri-out-p', 'P = \\text{—}');
            renderTex('tri-out-s', 'S = \\text{—}');
            return;
        }
        const P = a + b + c;
        const p = P / 2;
        const S = Math.sqrt(p * (p - a) * (p - b) * (p - c));
        renderTex('tri-out-p', `P = ${a}+${b}+${c} = ${fmt(P)}`);
        renderTex('tri-out-s', `S = \\sqrt{p(p-a)(p-b)(p-c)} = ${fmt(S)}`);
        return;
    }

    renderTex('tri-out-p', 'P = \\text{—}');

    // Через основание a и высоту h
    if (a !== null && h !== null) {
        if (b !== null && h > b) {
            setError('tri-err', 'Фигура не существует: высота h больше боковой стороны b');
            renderTex('tri-out-s', 'S = \\text{—}');
            return;
        }
        renderTex('tri-out-s', `S = \\frac{1}{2} \\cdot ${a} \\cdot ${h} = ${fmt(0.5 * a * h)}`);
        return;
    }

    // По двум сторонам a, b и углу α между ними
    if (a !== null && b !== null && ang !== null) {
        if (ang <= 0 || ang >= 180) {
            setError('tri-err', 'Фигура не существует: угол α должен быть от 0° до 180°');
            renderTex('tri-out-s', 'S = \\text{—}');
            return;
        }
        const S = 0.5 * a * b * Math.sin(degToRad(ang));
        renderTex('tri-out-s', `S = \\frac{1}{2} \\cdot ${a} \\cdot ${b} \\cdot \\sin(${ang}^\\circ) = ${fmt(S)}`);
        return;
    }

    renderTex('tri-out-s', 'S = \\text{—}');
}

// Инициализируем пустые формулы при загрузке страницы
window.addEventListener('DOMContentLoaded', () => {
    ['c', 'sq', 'rh', 'par', 'tr', 'tri'].forEach((prefix) => {
        renderTex(`${prefix}-out-p`, 'P = \\text{—}');
        renderTex(`${prefix}-out-s`, 'S = \\text{—}');
    });
});
// =========================================================
// ВЫДВИЖНОЕ МЕНЮ И СМЕНА ТЕМ
// =========================================================
const THEMES = [
    { id: 'graphite',   label: 'Тема: Графит' },
    { id: 'gray',       label: 'Тема: Серая' },
    { id: 'neon',       label: 'Тема: Неон' },
    { id: 'forest',     label: 'Тема: Лес' },
    { id: 'terracotta', label: 'Тема: Терракота' },
    { id: 'ocean',      label: 'Тема: Океан' }
];
let currentThemeIndex = 0;

function toggleFabMenu() {
    const menu = document.getElementById('fab-menu');
    if (menu) menu.classList.toggle('open');
}

function cycleTheme() {
    currentThemeIndex = (currentThemeIndex + 1) % THEMES.length;
    const theme = THEMES[currentThemeIndex];
    if (theme.id === 'graphite') {
        document.body.removeAttribute('data-theme');
    } else {
        document.body.setAttribute('data-theme', theme.id);
    }
    const btn = document.getElementById('theme-btn');
    if (btn) btn.textContent = theme.label;
}

// =========================================================
// ПЕРЕМЕЩЕНИЕ МЫШКОЙ И КОЛЁСИКОМ В РЕЖИМЕ ОБЗОРА (OVERVIEW)
// =========================================================
(function initOverviewMouseNav() {
    let dragging = false;
    let didDrag = false;
    let startX = 0;
    let startY = 0;
    let lastWheel = 0;
    const STEP = 85; // пикселей на один шаг при перетаскивании

    window.addEventListener('mousedown', (e) => {
        if (e.button !== 0 || typeof Reveal === 'undefined' || !Reveal.isOverview()) return;
        if (e.target.closest('.fab-menu, .slide-menu')) return;
        dragging = true;
        didDrag = false;
        startX = e.clientX;
        startY = e.clientY;
        document.querySelector('.reveal')?.classList.add('is-grabbing');
    });

    window.addEventListener('mousemove', (e) => {
        if (!dragging || !Reveal.isOverview()) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (Math.abs(dx) >= STEP) {
            dx < 0 ? Reveal.right() : Reveal.left();
            startX = e.clientX;
            didDrag = true;
        }
        if (Math.abs(dy) >= STEP) {
            dy < 0 ? Reveal.down() : Reveal.up();
            startY = e.clientY;
            didDrag = true;
        }
    });

    window.addEventListener('mouseup', () => {
        if (!dragging) return;
        dragging = false;
        document.querySelector('.reveal')?.classList.remove('is-grabbing');
    });

    // Если тащили карту, не закрываем Обзор при отпускании кнопки
    window.addEventListener('click', (e) => {
        if (didDrag) {
            e.stopPropagation();
            e.preventDefault();
            didDrag = false;
        }
    }, true);

    // Прокрутка колёсиком мыши в Обзоре
    window.addEventListener('wheel', (e) => {
        if (typeof Reveal === 'undefined' || !Reveal.isOverview()) return;
        e.preventDefault();
        const now = Date.now();
        if (now - lastWheel < 140) return;
        lastWheel = now;

        if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
            delta > 0 ? Reveal.right() : Reveal.left();
        } else {
            if (e.deltaY > 0) {
                Reveal.availableRoutes().down ? Reveal.down() : Reveal.right();
            } else {
                Reveal.availableRoutes().up ? Reveal.up() : Reveal.left();
            }
        }
    }, { passive: false });
})();
