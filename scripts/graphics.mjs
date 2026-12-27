// Draws the pictures on my GitHub profile. No packages needed, only Node 20 or newer.
//   node scripts/graphics.mjs assets   skills, route, LeetCode, buttons  -> assets/  (run by hand after a change)
//   node scripts/graphics.mjs daily    commit history, numbers, languages -> dist/    (run by GitHub every night)
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { skills, route, leetcode, live, certificates, buttons, typed } from './data.mjs';

const here = new URL('.', import.meta.url);
const icons = JSON.parse(await readFile(new URL('icons.json', here), 'utf8'));
const font = (await readFile(new URL('anek.woff2', here))).toString('base64');

const C = { ink: '#15130c', yellow: '#ffc629', cream: '#fffaf0', blue: '#1b3fa0', steel: '#23262f', dim: '#b9b39f' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const r = (v) => Math.round(v * 100) / 100;

const svg = (w, h, title, css, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title>
<style>@font-face{font-family:Anek;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:500 800}
text{font-family:Anek,'Segoe UI',Arial,sans-serif;font-weight:600}.b{font-weight:800}
.wheel{animation:spin 1.6s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes spin{to{transform:rotate(360deg)}}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>
${body}</svg>\n`;

const t = (x, y, s, size, fill, more = '') => `<text x="${r(x)}" y="${r(y)}" font-size="${size}" fill="${fill}" ${more}>${esc(s)}</text>`;
const mid = 'text-anchor="middle"', end = 'text-anchor="end"', bold = 'class="b"';

/* ---------- the train ---------- */
const wheel = (x, y, k = 1) => `<g transform="translate(${r(x)} ${y}) scale(${k})"><g class="wheel"><circle r="11.5" fill="${C.steel}"/><circle r="8" fill="#8d95a8"/><path d="M-8 0H8M0-8V8" stroke="${C.steel}" stroke-width="2.4"/><circle r="2.6" fill="${C.steel}"/></g></g>`;
const bogie = (x) => `<path d="M${x - 34} 82h68l-6 9h-56z" fill="${C.steel}"/>${wheel(x - 19, 92)}${wheel(x + 19, 92)}`;
const pane = (x) => `<rect x="${x}" y="28" width="35" height="24" rx="6" fill="#1a2a52"/>`;
const coach = (x, name) => `${bogie(x + 78)}${bogie(x + 362)}<path d="M${x + 4} 14q0-8 8-8h416q8 0 8 8v70H${x + 4}z" fill="#fff"/><path d="M${x + 4} 62h432v22H${x + 4}z" fill="${C.blue}"/><path d="M${x + 4} 57h432v5H${x + 4}z" fill="${C.yellow}"/>${[0, 1, 2, 3, 4, 5, 6].map((i) => pane(x + 62 + i * 46)).join('')}<path d="M${x + 18} 24h28v58h-28zM${x + 394} 24h28v58h-28z" fill="none" stroke="${C.blue}" stroke-width="2.4"/>${t(x + 220, 79, name, 17, '#fff', mid + ' ' + bold)}<path d="M${x + 436} 22h8v56h-8z" fill="${C.steel}"/>`;
const engine = (x) => `${bogie(x + 78)}${bogie(x + 318)}<path d="M${x + 4} 14q0-8 8-8h292C${x + 372} 8 ${x + 420} 44 ${x + 440} 70q8 14-12 14H${x + 4}z" fill="#fff"/><path d="M${x + 4} 62h426q7 5 9 8q8 14-11 14H${x + 4}z" fill="${C.blue}"/><path d="M${x + 4} 57h419l6 5H${x + 4}z" fill="${C.yellow}"/><path d="M${x + 334} 18q40 12 68 36h-58q-10 0-14-10z" fill="#15192b"/>${[62, 108, 154, 200, 246].map((d) => pane(x + d)).join('')}<rect x="${x + 290}" y="24" width="28" height="24" rx="6" fill="#1a2a52"/><path d="M${x + 18} 24h28v58h-28z" fill="none" stroke="${C.blue}" stroke-width="2.4"/><ellipse cx="${x + 424}" cy="68" rx="8" ry="4.6" fill="#fff6cf" transform="rotate(38 ${x + 424} 68)"/>${t(x + 220, 79, 'ANKIT EXPRESS', 17, '#fff', mid + ' ' + bold)}`;

/* ---------- skills: one coach for each group ---------- */
const line = (d, w = 2) => `<path d="${d}" fill="none" stroke="${C.blue}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// Simple drawings (24 x 24) for skills that have no logo.
const drawn = {
  rag: line('M5 3h8l4 4v5M5 3v18h6M13 3v4h4M8 11h5M8 15h3') + `<circle cx="16" cy="16" r="3.6" fill="none" stroke="${C.blue}" stroke-width="2"/>` + line('M18.8 18.8L22 22'),
  agent: line('M5 9h14v10H5zM12 9V5M2 13v3M22 13v3M9.5 16h5') + `<circle cx="12" cy="3.6" r="1.7" fill="${C.blue}"/><circle cx="9" cy="13" r="1.3" fill="${C.blue}"/><circle cx="15" cy="13" r="1.3" fill="${C.blue}"/>`,
  tool: line('M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z'),
  vector: `<g fill="${C.blue}"><circle cx="5" cy="18" r="2.4"/><circle cx="10" cy="9" r="2.4"/><circle cx="18" cy="5" r="2.4"/><circle cx="17" cy="16" r="2.4"/></g>` + line('M5 18L10 9L18 5M10 9L17 16', 1.6),
  wave: line('M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 10v4', 2.4),
  socket: line('M3 8h15l-4-4M21 16H6l4 4', 2.4),
  stream: line('M4 6h16M4 12h11M4 18h6', 2.4) + `<path d="M14 15.500l6 3-6 3z" fill="${C.blue}"/>`,
  micro: line('M12 2l4 2.300v4.600L12 11.2 8 8.900V4.300zM6.5 12.500l4 2.300v4.600l-4 2.3-4-2.300v-4.600zM17.5 12.500l4 2.300v4.600l-4 2.3-4-2.300v-4.600z', 1.8),
  flow: line('M2 4h7v5H2zM15 9h7v5h-7zM2 15h7v5H2zM9 6.500h3v5h3M9 17.500h3v-6', 1.8),
  face: line('M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M9 9.500v1M15 9.500v1M8.5 14.500q3.5 3 7 0'),
  yolo: line('M3 7V3h4M17 3h4v4M21 17v4h-4M7 21H3v-4') + `<circle cx="12" cy="8.5" r="2.5" fill="${C.blue}"/><path d="M7 18q0-6 5-6t5 6z" fill="${C.blue}"/>`,
  sql: t(12, 17, 'SQL', 13, C.blue, mid + ' ' + bold),
  aws: t(12, 14, 'aws', 14, '#232f3e', mid + ' ' + bold) + `<path d="M3 17.500q9 5.5 18 0" fill="none" stroke="#ff9900" stroke-width="2" stroke-linecap="round"/><path d="M18.3 16.700l3.2-.2-1 3" fill="none" stroke="#ff9900" stroke-width="1.7" stroke-linecap="round"/>`,
};
// A few brand colours are too pale on a light window, so they get a darker one.
const darker = { react: '#0f8fb8', langchain: '#1c5fa8', langgraph: '#1c5fa8', neon: '#0f9d6a', docker: '#1d63ed', numpy: '#4d77cf', pandas: '#150458' };
const logo = (id, x, y, s) => `<g transform="translate(${r(x)} ${r(y)}) scale(${r(s / 24)})">${drawn[id] ?? (id === 'javascript' ? '<path d="M1 1h22v22H1z" fill="#15130c"/>' : '') + `<path d="${icons[id].d}" fill="${darker[id] ?? icons[id].c}"/>`}</g>`;

const skillCoach = ({ title, color, items }) => {
  const cols = items.length > 6 ? 4 : 3, gap = 10, w = (378 - gap * (cols - 1)) / cols;
  const windows = items.map(([name, id], i) => {
    const x = 16 + (i % cols) * (w + gap), y = 68 + Math.floor(i / cols) * 90;
    return `<g class="win" style="animation-delay:${r(i * 0.35)}s"><rect x="${r(x)}" y="${y}" width="${r(w)}" height="80" rx="12" fill="${C.cream}"/>${logo(id, x + w / 2 - 17, y + 10, 34)}${t(x + w / 2, y + 68, name, name.length > 12 ? 13.5 : 15, C.ink, mid)}</g>`;
  }).join('');
  return svg(410, 296, `${title}: ${items.map(([n]) => n).join(', ')}`,
    `.win{animation:hop 7s ease-in-out infinite}@keyframes hop{0%,8%,100%{transform:none}4%{transform:translateY(-4px)}}.sl{animation:run 1.2s linear infinite}@keyframes run{to{stroke-dashoffset:26}}`,
    `<path class="sl" d="M0 291H410" stroke="#8b8674" stroke-width="7" stroke-dasharray="13 13"/><path d="M0 285.500H410" stroke="#8d95a8" stroke-width="3"/>
<path d="M50 258h90l-8 12H58zM270 258h90l-8 12h-74z" fill="${C.steel}"/>${[70, 120, 290, 340].map((x) => wheel(x, 271, 1.1)).join('')}
<path d="M4 26q0-20 20-20h362q20 0 20 20v236H4z" fill="${color}"/><path d="M4 249h402v6H4z" fill="${C.yellow}"/>
<rect x="16" y="18" width="378" height="38" rx="9" fill="${C.ink}"/>${t(30, 45, title.toUpperCase(), 23, C.yellow, bold + ' letter-spacing=".5"')}<circle cx="374" cy="37" r="6" fill="#3ddc84"/>${windows}`);
};

/* ---------- commit history ---------- */
const shades = { NONE: '#2d2a1f', FIRST_QUARTILE: '#6e5716', SECOND_QUARTILE: '#a8811a', THIRD_QUARTILE: '#dda820', FOURTH_QUARTILE: '#ffd45c' };
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const commits = (cal, phone) => {
  const W = phone ? 400 : 846, weeks = phone ? cal.weeks.slice(-22) : cal.weeks;
  const left = phone ? 14 : 48, pitch = (W - left - 14) / weeks.length, cell = pitch * 0.8, top = phone ? 112 : 92;
  const secs = phone ? 11 : 16, k = phone ? 0.36 : 0.4, train = 888 * k + 444 * k, ground = top + 7 * pitch + 66, H = ground + 34;
  let cells = '';
  const starts = [];
  weeks.forEach((w, i) => {
    const x = left + i * pitch, m = +w.contributionDays[0].date.slice(5, 7) - 1, before = i ? +weeks[i - 1].contributionDays[0].date.slice(5, 7) - 1 : -1;
    if (m !== before && i < weeks.length - 1) starts.push([i, m]);
    // Each column hops when the front of the train passes under it.
    const delay = r((x / (W + train)) * secs);
    cells += `<g class="col" style="animation-delay:${delay}s">` + w.contributionDays.map((d) => `<rect x="${r(x)}" y="${r(top + d.weekday * pitch)}" width="${r(cell)}" height="${r(cell)}" rx="${r(cell * 0.24)}" fill="${shades[d.contributionLevel]}"/>`).join('') + '</g>';
  });
  // Leave out a month name when the next one would sit on top of it.
  const labels = starts.filter(([i], n) => !starts[n + 1] || starts[n + 1][0] - i > 2).map(([i, m]) => t(left + i * pitch, top - 9, months[m], phone ? 16 : 15, C.dim)).join('');
  const days = phone ? '' : [[1, 'Mon'], [3, 'Wed'], [5, 'Fri']].map(([d, n]) => t(14, top + d * pitch + cell - 1, n, 14, C.dim)).join('');
  const total = cal.totalContributions.toLocaleString('en-IN');
  const head = phone
    ? t(14, 38, 'MY COMMIT HISTORY', 27, C.yellow, bold) + t(14, 66, `${total} contributions in 12 months`, 18, '#fff')
    : t(16, 42, 'MY COMMIT HISTORY', 29, C.yellow, bold) + t(W - 16, 41, `${total} contributions in the last 12 months`, 20, '#fff', end);
  const key = Object.values(shades), kx = W - 14 - key.length * 17 - 40;
  const legend = t(kx - 6, ground + 25, 'Less', 13, C.dim, end) + key.map((c, i) => `<rect x="${kx + i * 17}" y="${r(ground + 14)}" width="13" height="13" rx="3" fill="${c}"/>`).join('') + t(kx + key.length * 17 + 4, ground + 25, 'More', 13, C.dim);
  const when = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
  return svg(W, Math.ceil(H), `My commit history: ${total} contributions in the last 12 months`,
    `.train{animation:go ${secs}s linear infinite}@keyframes go{from{transform:translateX(${r(-train)}px)}to{transform:translateX(${W}px)}}
.col{animation:hop ${secs}s ease-out infinite}@keyframes hop{0%,5%,100%{transform:none}2%{transform:translateY(-6px)}}`,
    `<defs><clipPath id="c"><rect width="${W}" height="${Math.ceil(H)}" rx="16"/></clipPath></defs><g clip-path="url(#c)"><rect width="${W}" height="${Math.ceil(H)}" fill="${C.ink}"/>${head}${labels}${days}
<g>${cells}</g><path d="M0 ${r(ground)}H${W}" stroke="#8d95a8" stroke-width="3"/><path d="M0 ${r(ground + 5)}H${W}" stroke="#4a4536" stroke-width="6" stroke-dasharray="10 12"/>
<g class="train"><g transform="translate(0 ${r(ground - 104 * k)}) scale(${k})">${coach(0, 'COMMITS')}${coach(444, 'PROJECTS')}${engine(888)}</g></g>
${legend}${t(14, ground + 25, 'Updated ' + when, 13, C.dim)}</g>`);
};

/* ---------- LeetCode year: one square for each active day ---------- */
const niceDate = (iso, month) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' });
const leetYear = ({ streak, active, checked }, phone) => {
  // The squares are only true when every day of the year was active. Otherwise the picture must not be drawn.
  if (active !== 365) throw new Error('leetYear needs a full year of active days');
  const DAY = 864e5, stop = Date.parse(checked), start = stop - 364 * DAY, first = start - new Date(start).getUTCDay() * DAY;
  const all = Math.floor((stop - first) / DAY / 7) + 1, skip = phone ? all - 22 : 0, n = all - skip;
  const W = phone ? 400 : 846, left = phone ? 14 : 48, pitch = (W - left - 14) / n, cell = pitch * 0.8, top = phone ? 112 : 92, H = Math.ceil(top + 7 * pitch + 34), secs = 6;
  let cells = '';
  const starts = [];
  for (let w = skip; w < all; w++) {
    const x = left + (w - skip) * pitch, sunday = new Date(first + w * 7 * DAY), before = new Date(+sunday - 7 * DAY);
    if (w === skip || sunday.getUTCMonth() !== before.getUTCMonth()) starts.push([w - skip, sunday.getUTCMonth()]);
    let col = '';
    for (let d = 0; d < 7; d++) {
      const day = first + (w * 7 + d) * DAY;
      if (day < start || day > stop) continue;
      col += `<rect x="${r(x)}" y="${r(top + d * pitch)}" width="${r(cell)}" height="${r(cell)}" rx="${r(cell * 0.24)}"/>`;
    }
    cells += `<g class="col" style="animation-delay:${r(((w - skip) / n) * secs * 0.6)}s">${col}</g>`;
  }
  const labels = starts.filter(([i], k) => i < n - 1 && (!starts[k + 1] || starts[k + 1][0] - i > 2)).map(([i, m]) => t(left + i * pitch, top - 9, months[m], phone ? 16 : 15, C.dim)).join('');
  const days = phone ? '' : [[1, 'Mon'], [3, 'Wed'], [5, 'Fri']].map(([d, s]) => t(14, top + d * pitch + cell - 1, s, 14, C.dim)).join('');
  const head = phone
    ? t(14, 38, `${streak}-DAY LEETCODE STREAK`, 27, '#4fe08b', bold) + t(14, 66, `Active on ${active} of the last 365 days`, 18, '#fff')
    : t(16, 42, `${streak}-DAY LEETCODE STREAK`, 29, '#4fe08b', bold) + t(W - 16, 41, `Active on ${active} of the last 365 days`, 20, '#fff', end);
  return svg(W, H, `${streak}-day longest streak on LeetCode, active on ${active} of the last 365 days, checked on ${niceDate(checked, 'long')}`,
    `.col{fill:#1f9d57;animation:glow ${secs}s ease-in-out infinite}@keyframes glow{0%,22%,100%{fill:#1f9d57}10%{fill:#7df0ab}}`,
    `<rect width="${W}" height="${H}" rx="16" fill="${C.ink}"/>${head}${labels}${days}<g>${cells}</g>${t(14, H - 12, phone ? 'One square = one active day' : 'One square for each active day. Longest streak so far.', 13, C.dim)}${t(W - 14, H - 12, 'Checked ' + niceDate(checked, 'short'), 13, C.dim, end)}`);
};

/* ---------- numbers ---------- */
const numbers = (list, phone) => {
  const W = phone ? 400 : 846, cols = phone ? 2 : 4, gap = 12, w = (W - gap * (cols - 1)) / cols, h = 128, H = Math.ceil(list.length / cols) * (h + gap) - gap;
  return svg(W, H, list.map(([n, l]) => `${n} ${l}`).join(', '), `.n{animation:flip 9s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 60%}@keyframes flip{0%,6%,100%{transform:none}3%{transform:scaleY(.08)}}`,
    list.map(([n, label], i) => {
      const x = (i % cols) * (w + gap), y = Math.floor(i / cols) * (h + gap);
      return `<rect x="${r(x)}" y="${y}" width="${r(w)}" height="${h}" rx="14" fill="${C.ink}"/><g class="n" style="animation-delay:${r(i * 0.5)}s">${t(x + w / 2, y + 72, n, 62, C.yellow, mid + ' ' + bold)}</g><path d="M${r(x + 14)} ${y + 51}h${r(w - 28)}" stroke="${C.ink}" stroke-width="1.2"/>${t(x + w / 2, y + 106, label, 19, '#fff', mid)}`;
    }).join(''));
};

/* ---------- languages and LeetCode ---------- */
const panel = (title, note) => `<rect width="410" height="300" rx="16" fill="${C.ink}"/>${t(20, 42, title, 25, C.yellow, bold)}${t(20, 66, note, 16, C.dim)}`;
const languages = (list) => {
  const max = list[0].share;
  return svg(410, 300, `Languages in my public projects: ${list.map((l) => `${l.name} ${l.share}%`).join(', ')}`,
    `.bar{animation:grow 1.4s ease-out both;transform-box:fill-box;transform-origin:left}@keyframes grow{from{transform:scaleX(0)}}`,
    panel('LANGUAGES I CODE IN', 'Share of the code in my public projects') + list.map((l, i) => {
      const y = 86 + i * 34;
      return `${t(20, y + 19, l.name, 18, '#fff')}<rect x="130" y="${y + 4}" width="200" height="18" rx="9" fill="#2d2a1f"/><rect class="bar" style="animation-delay:${r(i * 0.12)}s" x="130" y="${y + 4}" width="${r(Math.max(18, (l.share / max) * 200))}" height="18" rx="9" fill="${l.color}"/>${t(390, y + 19, l.share + '%', 18, '#fff', end + ' ' + bold)}`;
    }).join(''));
};
const leet = ({ easy, medium, hard, checked }) => {
  const total = easy + medium + hard, R = 74, len = 2 * Math.PI * R, parts = [['Easy', easy, '#2cbb5d'], ['Medium', medium, '#ffb800'], ['Hard', hard, '#ff5a4f']];
  let at = 0;
  const ring = parts.map(([, n, c]) => { const a = (n / total) * len, o = `<circle cx="112" cy="184" r="${R}" fill="none" stroke="${c}" stroke-width="24" stroke-dasharray="${r(a - 4)} ${r(len - a + 4)}" stroke-dashoffset="${r(-at)}" transform="rotate(-90 112 184)"/>`; at += a; return o; }).join('');
  return svg(410, 300, `${total} LeetCode problems solved: ${easy} easy, ${medium} medium, ${hard} hard`, `.ring{animation:in 1.2s ease-out both;transform-box:fill-box;transform-origin:center}@keyframes in{from{transform:rotate(-120deg);opacity:0}}`,
    panel('LEETCODE PROBLEMS', `Solved by ${niceDate(checked, 'long')}`) + `<g class="ring">${ring}</g>${t(112, 192, total, 46, '#fff', mid + ' ' + bold)}${t(112, 214, 'solved', 17, C.dim, mid)}` +
    parts.map(([n, v, c], i) => `<rect x="228" y="${112 + i * 54}" width="14" height="34" rx="7" fill="${c}"/>${t(254, 137 + i * 54, v, 30, '#fff', bold)}${t(314, 136 + i * 54, n, 19, C.dim)}`).join(''));
};

/* ---------- route map ---------- */
const routeMap = (stops, phone) => {
  if (phone) {
    const H = 84 + stops.length * 74;
    return svg(400, H, `My route: ${stops.map((s) => s.join(' ')).join('; ')}`, `.dot{animation:ride 10s ease-in-out infinite}@keyframes ride{0%,8%{transform:none}92%,100%{transform:translateY(${(stops.length - 1) * 74}px)}}`,
      `<rect width="400" height="${H}" rx="16" fill="${C.blue}"/>${t(20, 42, 'MY ROUTE SO FAR', 27, C.yellow, bold)}<path d="M34 84v${(stops.length - 1) * 74}" stroke="#fff" stroke-width="6"/>${stops.map(([when, a, b], i) => `<circle cx="34" cy="${84 + i * 74}" r="10" fill="${C.blue}" stroke="${C.yellow}" stroke-width="5"/>${t(60, 80 + i * 74, when, 16, C.yellow)}${t(60, 101 + i * 74, a, 20, '#fff', bold)}${t(60, 121 + i * 74, b, 16, '#dbe4ff')}`).join('')}<g class="dot"><circle cx="34" cy="84" r="6" fill="#fff"/></g>`);
  }
  const step = (846 - 184) / (stops.length - 1), x = (i) => 88 + i * step;
  return svg(846, 196, `My route: ${stops.map((s) => s.join(' ')).join('; ')}`, `.dot{animation:ride 12s ease-in-out infinite}@keyframes ride{0%,6%{transform:none}94%,100%{transform:translateX(${r(step * (stops.length - 1))}px)}}`,
    `<rect width="846" height="196" rx="16" fill="${C.blue}"/>${t(20, 42, 'MY ROUTE SO FAR', 27, C.yellow, bold)}<path d="M${x(0)} 110H${x(stops.length - 1)}" stroke="#fff" stroke-width="6"/>${stops.map(([when, a, b], i) => `<circle cx="${r(x(i))}" cy="110" r="11" fill="${C.blue}" stroke="${C.yellow}" stroke-width="5"/>${t(x(i), 84, when, 16, C.yellow, mid)}${t(x(i), 148, a, 17, '#fff', mid + ' ' + bold)}${t(x(i), 170, b, 15, '#dbe4ff', mid)}`).join('')}<g class="dot"><circle cx="${x(0)}" cy="110" r="7" fill="#fff"/></g>`);
};

/* ---------- moving headline and buttons ---------- */
const headline = (lines, phone) => {
  const W = phone ? 400 : 846, H = phone ? 92 : 74, n = lines.length, secs = n * 3.2, on = 100 / n;
  return svg(W, H, `I build ${lines.join(', ')}`,
    `.l{opacity:0;animation:show ${secs}s infinite}@keyframes show{0%{opacity:0;transform:translateY(14px)}${r(on * 0.12)}%,${r(on * 0.88)}%{opacity:1;transform:none}${r(on)}%,100%{opacity:0;transform:translateY(-14px)}}@media (prefers-reduced-motion:reduce){.first{opacity:1}}`,
    `<rect width="${W}" height="${H}" rx="14" fill="${C.ink}"/><circle cx="28" cy="${phone ? 33 : H / 2}" r="7" fill="#3ddc84"/>${t(48, phone ? 40 : 47, 'I BUILD', 27, '#fff', bold)}${lines.map((l, i) => `<g class="l${i ? '' : ' first'}" style="animation-delay:${r(i * 3.2)}s">${t(phone ? 20 : 150, phone ? 74 : 47, l.toUpperCase(), phone ? 24 : 27, C.yellow, bold)}</g>`).join('')}`);
};
const button = ([label, id]) => {
  const w = 58 + label.length * 11.5;
  const art = id === 'linkedin' ? t(28, 34, 'in', 27, '#0a66c2', mid + ' ' + bold) : id === 'site' ? line('M4 11L12 4l8 7M6 10v10h12V10', 2.4) : `<path d="${icons[id].d}" fill="${icons[id].c}"/>`;
  return svg(r(w), 48, label, '', `<rect x="1.5" y="1.5" width="${r(w - 3)}" height="45" rx="11" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/><rect x="8" y="8" width="38" height="32" rx="7" fill="#fff"/>${id === 'linkedin' ? art : `<g transform="translate(17 14) scale(.86)">${art}</g>`}${t(54, 32, label, 22, C.ink, bold)}`);
};

/* ---------- write the files ---------- */
const save = async (dir, files) => {
  await mkdir(dir, { recursive: true });
  for (const [name, text] of Object.entries(files)) { await writeFile(`${dir}/${name}.svg`, text); console.log(`${dir}/${name}.svg`, Math.round(text.length / 1024) + ' KB'); }
};

if (process.argv[2] === 'assets') {
  await save('assets', {
    ...Object.fromEntries(skills.map((s) => ['skills-' + s.id, skillCoach(s)])),
    ...Object.fromEntries(buttons.map((b) => ['link-' + b[1], button(b)])),
    leetcode: leet(leetcode), 'leetcode-year': leetYear(leetcode, false), 'leetcode-year-phone': leetYear(leetcode, true), route: routeMap(route, false), 'route-phone': routeMap(route, true), headline: headline(typed, false), 'headline-phone': headline(typed, true),
  });
} else {
  const query = `{user(login:"IdealAnkit"){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date weekday contributionLevel}}}}
repositories(first:100,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){totalCount nodes{languages(first:20){edges{size node{name color}}}}}}}`;
  const res = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { authorization: 'bearer ' + process.env.GITHUB_TOKEN, 'content-type': 'application/json' }, body: JSON.stringify({ query }) });
  const { data, errors } = await res.json();
  if (!res.ok || errors) throw new Error('GitHub did not answer: ' + JSON.stringify(errors ?? res.status)); // stop here and keep yesterday's pictures
  const cal = data.user.contributionsCollection.contributionCalendar, repos = data.user.repositories, sum = {};
  for (const n of repos.nodes) for (const e of n.languages.edges) { sum[e.node.name] ??= { name: e.node.name, color: e.node.color, size: 0 }; sum[e.node.name].size += e.size; }
  const all = Object.values(sum), code = all.reduce((s, l) => s + l.size, 0);
  const top = all.sort((a, b) => b.size - a.size).slice(0, 6).map((l) => ({ ...l, share: Math.round((l.size / code) * 100) }));
  const list = [[live, 'live projects'], [repos.totalCount, 'public repositories'], [leetcode.easy + leetcode.medium + leetcode.hard, 'LeetCode solved'], [certificates, 'certificates with proof']];
  await save('dist', { commits: commits(cal, false), 'commits-phone': commits(cal, true), numbers: numbers(list, false), 'numbers-phone': numbers(list, true), languages: languages(top) });
}
