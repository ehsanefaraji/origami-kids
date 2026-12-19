// ===== رندر SVG برای هر نوع مرحله =====
// همه‌ی دیاگرام‌ها در یک viewBox 320x320 کشیده می‌شوند.
// مرکز: (160,160). مربع کاغذ: x=60..260, y=60..260 (طول 200).

const SVG = (function () {
  const VB = 320;
  const X0 = 60, Y0 = 60, X1 = 260, Y1 = 260;       // مربع اصلی
  const CX = (X0 + X1) / 2, CY = (Y0 + Y1) / 2;     // مرکز
  const C = "#33373b";        // خط ورق
  const DASH = "#7c5cff";     // خط تا
  const ARROW = "#ff5c5c";    // پیکان

  function wrap(inner) {
    return `<svg viewBox="0 0 ${VB} ${VB}" xmlns="http://www.w3.org/2000/svg" class="step-svg">` +
           inner + `</svg>`;
  }

  // کاغذ مربع با رنگ داده‌شده
  function square(color, x0 = X0, y0 = Y0, x1 = X1, y1 = Y1) {
    return `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="6" ry="6" fill="${color}" stroke="${C}" stroke-width="2.5"/>`;
  }

  // خط نقطه‌چین (خط تا)
  function dash(x1, y1, x2, y2, color = DASH) {
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2.5" stroke-dasharray="7 5" stroke-linecap="round"/>`;
  }

  // پیکان بزرگ
  function arrow(x1, y1, x2, y2, color = ARROW) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const head = 12;
    // دو شاخه‌ی سرِ پیکان
    const a1x = x2 - ux * head - uy * head * 0.6;
    const a1y = y2 - uy * head + ux * head * 0.6;
    const a2x = x2 - ux * head + uy * head * 0.6;
    const a2y = y2 - uy * head - ux * head * 0.6;
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>` +
           `<polygon points="${x2},${y2} ${a1x},${a1y} ${a2x},${a2y}" fill="${color}"/>`;
  }

  // فلش گرد (برگرداندن کاغذ)
  function flipArrow() {
    return `<path d="M 90 200 Q 160 240 230 200" fill="none" stroke="${ARROW}" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 6"/>` +
           `<polygon points="230,200 222,192 222,208" fill="${ARROW}"/>`;
  }

  // برچسب گوشه
  function cornerDot(cx, cy, color = "#fff") {
    return `<circle cx="${cx}" cy="${cy}" r="6" fill="${color}" stroke="${C}" stroke-width="2"/>`;
  }

  // ----- انواع مراحل -----
  const KINDS = {
    sq: (c) => wrap(square(c) + cornerDot(CX, CY, "#fff")),

    fh_h: (c) => wrap(
      square(c) +
      dash(X0, CY, X1, CY) +
      arrow(CX - 50, Y1 - 18, CX - 50, CY + 12) +
      arrow(CX + 50, Y1 - 18, CX + 50, CY + 12)
    ),

    fh_v: (c) => wrap(
      square(c) +
      dash(CX, Y0, CX, Y1) +
      arrow(X1 - 18, CY - 50, CX + 12, CY - 50) +
      arrow(X1 - 18, CY + 50, CX + 12, CY + 50)
    ),

    fd_tr: (c) => wrap(
      square(c) +
      dash(X0, Y1, X1, Y0) +
      arrow(70, Y1 - 60, X0 + 18, Y1 - 18)
    ),

    fd_tl: (c) => wrap(
      square(c) +
      dash(X1, Y1, X0, Y0) +
      arrow(X1 - 30, Y1 - 60, X1 - 18, Y1 - 18)
    ),

    fc_tr: (c) => wrap(
      square(c) +
      dash(X1, Y0, CX, CY) +
      arrow(X1 - 35, Y0 + 25, CX + 18, CY - 12)
    ),

    fc_tl: (c) => wrap(
      square(c) +
      dash(X0, Y0, CX, CY) +
      arrow(X0 + 35, Y0 + 25, CX - 18, CY - 12)
    ),

    fc_br: (c) => wrap(
      square(c) +
      dash(X1, Y1, CX, CY) +
      arrow(X1 - 35, Y1 - 25, CX + 18, CY + 12)
    ),

    fc_bl: (c) => wrap(
      square(c) +
      dash(X0, Y1, CX, CY) +
      arrow(X0 + 35, Y1 - 25, CX - 18, CY + 12)
    ),

    fc_all: (c) => wrap(
      square(c) +
      dash(X0, Y0, CX, CY) + dash(X1, Y0, CX, CY) +
      dash(X0, Y1, CX, CY) + dash(X1, Y1, CX, CY) +
      cornerDot(CX, CY, "#fff")
    ),

    fe_top_c: (c) => wrap(
      square(c) +
      dash(X0, CY, X1, CY) +
      arrow(CX - 50, Y0 + 14, CX - 50, CY - 12) +
      arrow(CX + 50, Y0 + 14, CX + 50, CY - 12)
    ),

    fe_side_c: (c) => wrap(
      square(c) +
      dash(CX, Y0, CX, Y1) +
      arrow(X0 + 14, CY - 50, CX - 12, CY - 50) +
      arrow(X1 - 14, CY + 50, CX + 12, CY + 50)
    ),

    ft_down: (c) => wrap(
      square(c) +
      dash(CX - 40, Y0 + 30, CX + 40, Y0 + 30) +
      arrow(CX, Y0 + 36, CX, Y0 + 70)
    ),

    ft_up: (c) => wrap(
      square(c) +
      dash(CX - 40, Y1 - 30, CX + 40, Y1 - 30) +
      arrow(CX, Y1 - 36, CX, Y1 - 70)
    ),

    ft_left: (c) => wrap(
      square(c) +
      dash(X1 - 30, CY - 40, X1 - 30, CY + 40) +
      arrow(X1 - 36, CY, X1 - 70, CY)
    ),

    ft_right: (c) => wrap(
      square(c) +
      dash(X0 + 30, CY - 40, X0 + 30, CY + 40) +
      arrow(X0 + 36, CY, X0 + 70, CY)
    ),

    flip: (c) => wrap(
      square(c) +
      flipArrow() +
      `<text x="160" y="150" text-anchor="middle" font-size="34">↻</text>`
    ),

    open_squash: (c) => wrap(
      square(c) +
      `<path d="M 90 90 Q 160 60 230 90 Q 260 160 230 230 Q 160 260 90 230 Q 60 160 90 90 Z" fill="none" stroke="${ARROW}" stroke-width="3" stroke-dasharray="6 5"/>` +
      arrow(CX, 110, CX, 70)
    ),

    // ----- شکل نهایی هر مدل -----
    boat_shape: (c) => wrap(
      `<path d="M 60 170 L 100 230 L 220 230 L 260 170 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 160 170 L 160 90 L 230 170 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 60 170 Q 160 200 260 170" fill="none" stroke="${C}" stroke-width="2"/>` +
      sparkle()
    ),
    plane_shape: (c) => wrap(
      `<path d="M 50 170 L 270 150 L 160 170 L 270 190 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 160 150 L 130 110 L 160 170 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      sparkle()
    ),
    dog_shape: (c) => wrap(
      `<path d="M 80 120 L 110 70 L 140 130 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 240 120 L 210 70 L 180 130 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 80 120 L 240 120 L 230 240 L 90 240 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<circle cx="120" cy="170" r="6" fill="${C}"/>` +
      `<circle cx="200" cy="170" r="6" fill="${C}"/>` +
      `<ellipse cx="160" cy="205" rx="14" ry="10" fill="${C}"/>` +
      sparkle()
    ),
    heart_shape: (c) => wrap(
      `<path d="M 160 240 C 60 170 90 90 160 130 C 230 90 260 170 160 240 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      sparkle()
    ),
    frog_shape: (c) => wrap(
      `<ellipse cx="160" cy="180" rx="80" ry="55" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<circle cx="125" cy="135" r="26" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<circle cx="195" cy="135" r="26" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<circle cx="125" cy="135" r="8" fill="${C}"/>` +
      `<circle cx="195" cy="135" r="8" fill="${C}"/>` +
      sparkle()
    ),
    butterfly_shape: (c) => wrap(
      `<ellipse cx="160" cy="160" rx="14" ry="60" fill="${C}"/>` +
      `<path d="M 160 130 Q 80 90 90 160 Q 100 200 160 150 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 160 130 Q 240 90 230 160 Q 220 200 160 150 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 160 170 Q 95 200 110 235 Q 140 245 160 190 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 160 170 Q 225 200 210 235 Q 180 245 160 190 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      sparkle()
    ),
    tulip_shape: (c) => wrap(
      `<path d="M 100 130 Q 100 80 160 80 Q 220 80 220 130 L 200 200 L 120 200 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<rect x="155" y="200" width="10" height="60" fill="#4CAF50"/>` +
      `<path d="M 130 230 Q 100 250 110 270 Z" fill="#4CAF50"/>` +
      sparkle()
    ),
    fish_shape: (c) => wrap(
      `<ellipse cx="150" cy="170" rx="65" ry="40" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 215 170 L 260 140 L 260 200 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<circle cx="125" cy="160" r="6" fill="${C}"/>` +
      sparkle()
    ),
    crane_shape: (c) => wrap(
      `<path d="M 60 180 L 160 160 L 160 110 L 200 90 L 200 160 L 260 175 L 200 190 L 200 230 L 160 210 L 160 180 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 160 110 L 145 90 L 175 95 Z" fill="${c}" stroke="${C}" stroke-width="2"/>` +
      sparkle()
    ),
    fox_shape: (c) => wrap(
      `<path d="M 80 130 L 110 70 L 150 130 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 240 130 L 210 70 L 170 130 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 80 130 L 240 130 L 220 230 L 100 230 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 220 230 L 270 250 L 230 240 Z" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<circle cx="120" cy="170" r="5" fill="${C}"/>` +
      `<circle cx="200" cy="170" r="5" fill="${C}"/>` +
      `<polygon points="160,200 152,210 168,210" fill="${C}"/>` +
      sparkle()
    ),
    box_shape: (c) => wrap(
      `<polygon points="90,160 160,120 230,160 230,230 160,250 90,230" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<polygon points="90,160 160,180 230,160" fill="none" stroke="${C}" stroke-width="2"/>` +
      `<line x1="160" y1="180" x2="160" y2="250" stroke="${C}" stroke-width="2"/>` +
      sparkle()
    ),
    rose_shape: (c) => wrap(
      `<circle cx="160" cy="170" r="65" fill="${c}" stroke="${C}" stroke-width="2.5"/>` +
      `<path d="M 160 120 Q 130 150 160 180 Q 190 150 160 120 Z" fill="none" stroke="${C}" stroke-width="2"/>` +
      `<path d="M 120 170 Q 150 200 180 170" fill="none" stroke="${C}" stroke-width="2"/>` +
      sparkle()
    ),
    done: (c) => wrap(square(c) + sparkle())
  };

  function sparkle() {
    return `<text x="240" y="80" font-size="26">✨</text>` +
           `<text x="70" y="250" font-size="22">⭐</text>`;
  }

  function render(kind, color) {
    const fn = KINDS[kind] || KINDS.sq;
    return fn(color || "#90caf9");
  }

  return { render, KINDS };
})();
