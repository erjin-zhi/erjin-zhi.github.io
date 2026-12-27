const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
// Local previews lack the directory index resolution provided by GitHub Pages.
if (location.protocol === 'file:') {
  for (const link of $$('a[href]')) {
    const url = new URL(link.href);
    if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
      url.pathname += 'index.html';
      link.href = url.href;
    }
  }
}
const paths = {
  moon: '<path d="M20.6 14a8.9 8.9 0 0 1-10.7-11A9.1 9.1 0 1 0 20.6 14Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  out: '<path d="M5 19 19 5M6 5h13v13"/>',
  down: '<path d="M12 3v17m-7-7 7 7 7-7"/>',
  up: '<path d="M12 21V4m-7 7 7-7 7 7"/>',
  search: '<circle cx="10" cy="10" r="7.2"/><path d="m15.3 15.3 5.9 5.9"/>',
  right: '<path d="M3 12h17m-7-7 7 7-7 7"/>',
  play: '<circle cx="12" cy="12" r="9.65"/><path fill="currentColor" stroke="none" d="M10 7.9a.45.45 0 0 0-.7.39v7.42a.45.45 0 0 0 .7.39l6.1-3.7a.46.46 0 0 0 0-.8Z"/>',
  grid: '<g fill="currentColor" stroke="none"><rect x="2" y="2" width="8.6" height="8.6" rx="2"/><rect x="13.4" y="2" width="8.6" height="8.6" rx="2"/><rect x="2" y="13.4" width="8.6" height="8.6" rx="2"/><rect x="13.4" y="13.4" width="8.6" height="8.6" rx="2"/></g>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M5 5l14 14m0-14L5 19"/>',
  chrome:
    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4.4"/><path d="M12 7.6h8.8m-5 6.6-4.5 7.6m-3.1-7.6L3.6 6.5"/>',
  mac: '<path stroke="none" fill="currentColor" d="M17.18.52c.12 1.45-.51 2.89-1.39 3.93-.94 1.1-2.44 1.95-3.88 1.83-.19-1.38.53-2.97 1.43-4.01C14.32 1.2 15.91.45 17.18.52ZM21.52 17.41c-.53 1.22-.79 1.77-1.48 2.87-1.04 1.57-2.53 3.51-4.36 3.53-1.59.02-2.05-1.03-4.16-1.02-2.1.01-2.62 1.03-4.2 1.01-1.82-.02-3.23-1.77-4.27-3.34C.15 16.08-.17 10.96 2.18 8.24 3.4 6.87 5.05 6.06 6.59 6.06c1.7 0 2.77.94 4.17.94 1.36 0 2.21-.94 4.13-.94 1.65 0 3.41.9 4.63 2.41-4.06 2.2-3.47 7.98 2 8.94Z"/>',
  github:
    '<path fill="currentColor" stroke="none" d="M12 .7a11.55 11.55 0 0 0-3.65 22.5c.58.11.79-.25.79-.55v-2.16c-3.23.7-3.91-1.38-3.91-1.38-.52-1.35-1.29-1.71-1.29-1.71-1.06-.72.08-.71.08-.71 1.17.09 1.79 1.2 1.79 1.2 1.03 1.78 2.72 1.27 3.38.98.1-.75.41-1.27.74-1.56-2.57-.3-5.27-1.29-5.27-5.74 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.48.12-3.08 0 0 .97-.31 3.18 1.19a11 11 0 0 1 5.8 0c2.21-1.5 3.18-1.19 3.18-1.19.64 1.6.24 2.79.12 3.08.74.81 1.19 1.84 1.19 3.11 0 4.46-2.71 5.44-5.28 5.73.41.35.78 1.06.78 2.14v3.21c0 .31.21.67.8.55A11.55 11.55 0 0 0 12 .7Z"/>',
};
const icon = (name) =>
  '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
  paths[name] +
  '</svg>';
$$('[data-i]').forEach((el) => (el.innerHTML = icon(el.dataset.i)));
const pixel = (box, body) => '<svg aria-hidden="true" class="pixel" viewBox="0 0 ' + box + '">' + body + '</svg>';
const star = (x, y, s, fill) =>
  '<path fill="' +
  fill +
  '" transform="translate(' +
  x +
  ' ' +
  y +
  ') scale(' +
  s +
  ')" d="M3 0h1v2h1v1h2v1H5v1H4v2H3V5H2V4H0V3h2V2h1z"/>';
$('.shine').innerHTML = pixel(
  '19 16',
  star(0, 4, 1.6, '#ffb316') + star(11, 0, 1, '#ffcf24') + star(13, 11, 0.65, '#7065ff'),
);
const cloudBody =
  '<path d="M0 11v-1h2V8h3V6h5V4h2V2h3V0h6v2h3v2h2v4h2V6h5v2h2v2h4v1h2v2H0Z" fill="currentColor"/><path class="shade" d="M0 12h16v-1h4v-1h3V8h3v2h2V9h4v2h3v1h6v2H0z"/>';
$('.clouds').innerHTML =
  Array.from(
    { length: 6 },
    (_, i) => '<svg viewBox="0 0 41 14" class="cloud c' + (i + 1) + '">' + cloudBody + '</svg>',
  ).join('') +
  [
    [3, 42, '#96bdff', 14],
    [43, 41, '#9e9aff', 11],
    [53, 64, '#8799fb', 15],
    [95, 63, '#948afd', 17],
    [89, 10, '#83b0ff', 13],
    [15, 91, '#8bb6ff', 10],
    [49, 31, '#ffbd35', 10],
  ]
    .map(
      ([x, y, color, size]) =>
        '<span class="tiny" style="left:' +
        x +
        '%;top:' +
        y +
        '%;width:' +
        size +
        'px">' +
        pixel('7 7', star(0, 0, 1, color)) +
        '</span>',
    )
    .join('');
$('#case').innerHTML = pixel(
  '22 19',
  '<path fill="#16214e" d="M7 1h8v1h1v3h5v2h1v10h-1v1H1v-1H0V7h1V5h5V2h1zm1 2v2h6V3z" fill-rule="evenodd"/><path fill="#5066ff" d="M2 6h18v1h1v4H1V7h1zM1 12h20v4h-1v1H2v-1H1z"/><path fill="#91c5ff" d="M2 6h17v1H2zM1 7h1v3H1z"/><path fill="#3040c9" d="M2 16h18v1H2zm17-4h2v4h-2zm1-5h1v4h-1z"/><path fill="#142050" d="M4 10h4v4H4zm10 0h4v4h-4z"/><path fill="#ffdf43" d="M5 11h2v2H5zm10 0h2v2h-2z"/>',
);

// Small decorations share a pixel grid with the desktop illustration.
const stamps = {
  remote: [
    '#50b9b3',
    '#a0eee1',
    '<path fill="currentColor" d="M9 3h20v1h1v13h-1v1h-8v2h4v1H13v-1h4v-2H9v-1H8V4h1z"/><path fill="white" d="M9 4h20v13H9z"/><path fill="var(--tint)" d="M10 5h18v10H10z"/><path fill="white" d="M11 13h2v-2h2v-1h2v2h2v2h-8zm8 0h1v-2h2V9h2v2h2v2h1v1h-8z"/><path fill="#ffbc5c" d="M15 6h2v1h1v2h-1v1h-2V9h-1V7h1z"/>',
  ],
  sendword: [
    '#719df1',
    '#b6d3ff',
    '<path fill="currentColor" d="M2 10h7v1H2zM0 13h6v1H0zm4 3h4v1H4zM11 5h19v1h1v13h-1v1H11v-1h-1V6h1z"/><path fill="#fff" d="M11 6h19v13H11z"/><path fill="var(--tint)" d="M11 7h19v2h-2v2h-3v2h-3v1h-3v-1h-3v-2h-3V9h-2zM11 18h2v-2h2v-2h1v2h-1v2h-2v1h-2zm14-4h1v2h2v2h2v1h-2v-1h-2v-2h-1z"/><path fill="currentColor" d="M11 7h2v2h-2zm2 2h3v2h-3zm3 2h3v2h-3zm3 2h3v2h-3zm3-2h3v2h-3zm3-2h3v2h-3zm3-2h2v2h-2z"/><path fill="#ff7b80" d="M27 2h5v1h1v5h-1v1h-5V8h-1V3h1z"/><path fill="#fff" d="M29 3h1v3h-1zm0 4h1v1h-1z"/>',
  ],
  silk: [
    '#a38ada',
    '#dbcbff',
    '<path fill="currentColor" d="M12 1h11v2h2v2h2v2h2v14h-1v1H12v-1h-1V2h1z"/><path fill="white" d="M12 2h10v6h6v13H12z"/><path fill="var(--tint)" d="M23 3h1v2h2v2h-3zm-9 1h6v1h-6zm0 3h5v1h-5zm0 11h12v1H14z"/><path fill="currentColor" d="M14 10h2v1h1v1h1v-1h1v-1h2v6h-2v-3h-1v1h-1v-1h-1v3h-2zm9 0h2v3h2v1h-1v1h-1v1h-2v-1h-1v-1h-1v-1h2z"/>',
  ],
  lanbox: [
    '#f28b32',
    '#579ff4',
    '<path fill="var(--tint)" d="M15 1h7v2h2v2h2v7H14V2h1zM8 6h2V4h3v1h-2v2H8zm2 3h2V7h1v2h-1v1h-2zM11 13h2v3h2v4h3v-2h1v-1h-2v-2h-2v-2h2v1h1v1h3v-1h1v-1h2v2h-2v2h-2v1h1v2h3v-4h2v-3h2v4h-2v4h-1v1H14v-1h-1v-4h-2zm8 6h-1v1h3v-1h-1v-1h-1z"/><path fill="white" d="M21 1h1v2h2v2h2v1h-5zm-5 6h7v1h-7zm2 2h3v1h-3z"/><path fill="currentColor" d="M9 11h21v2h-2v1H11v-1H9z"/>',
  ],
  markdown: [
    '#6cba97',
    '#a3ebcc',
    '<path fill="currentColor" d="M9 3h21v1h1v16h-1v1H9v-1H8V4h1z"/><path fill="white" d="M9 4h21v16H9z"/><path fill="var(--tint)" d="M9 4h21v4H9z"/><path fill="currentColor" d="M8 8h23v1H8zm3-3h1v1h-1zm3 0h1v1h-1zm3 0h1v1h-1zm-1 6h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zm5-4h2v2h-2zm2 2h2v2h-2zm-2 2h2v2h-2z"/>',
  ],
  meow: [
    '#ed8d7a',
    '#ffd3b1',
    '<path fill="currentColor" d="M10 3h3v1h2v2h2v1h6V6h2V4h2V3h3v14h-2v2h-3v1H15v-1h-3v-2h-2z"/><path fill="var(--tint)" d="M11 4h2v1h1v2h2v1h8V7h2V5h1V4h2v12h-2v2h-2v1H15v-1h-2v-2h-2z"/><path fill="white" d="M18 9h4v3h2v3h3v2h-2v1H15v-1h-2v-2h3v-3h2z"/><path fill="currentColor" d="M14 12h3v1h-3zm9 0h3v1h-3zm-4 1h2v2h-2zm-2 2h2v1h-2zm4 0h2v1h-2z"/>',
  ],
};
function stamp(id) {
  const [tone, tint, body] = stamps[id];
  return (
    '<span class="stamp" style="color:' +
    tone +
    ';--tint:' +
    tint +
    '">' +
    pixel(
      '39 24',
      body +
        star(1, 3, 0.7, tone) +
        star(32, 13, 0.9, tone) +
        '<path fill="currentColor" d="M5 20h2v2H5zM34 4h1v1h-1z"/>',
    ) +
    '</span>'
  );
}
$('.story').innerHTML = pixel(
  '56 27',
  '<ellipse cx="29" cy="24.5" rx="22" ry="1.5" fill="var(--soft)"/><g color="#ec933f" style="--tint:#ffbc6a" transform="translate(6,0)">' +
    stamps.meow[2] +
    '</g>' +
    star(9, 6, 0.75, '#ffb020') +
    star(41, 15, 1, '#7d93fc') +
    '<path fill="#ff726b" d="M42 3h3v1h1V3h3v1h1v3h-1v1h-1v1h-1v1h-1v1h-1v-1h-1V9h-1V8h-1V7h-1V4h1z"/>',
);
const menu = $('.menu'),
  nav = $('nav');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('expanded', open);
  menu.innerHTML = icon(open ? 'close' : 'menu');
}
menu.onclick = () => toggleMenu(!nav.classList.contains('expanded'));
document.addEventListener('click', (event) => {
  // The menu button replaces its SVG on click. The event path still contains the original target.
  if (!event.composedPath().includes(menu) && nav.classList.contains('expanded')) toggleMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('expanded')) {
    toggleMenu(false);
    menu.focus();
  }
});
function syncTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  $('.theme').innerHTML = icon(dark ? 'sun' : 'moon');
  $('.theme').title = dark ? '切换到浅色模式' : '切换到深色模式';
  $('.theme').setAttribute('aria-label', $('.theme').title);
  $('meta[name=theme-color]').content = dark ? '#101329' : '#fafbff';
}
$('.theme').onclick = () => {
  document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem('desk-color', document.documentElement.dataset.theme);
  } catch {}
  syncTheme();
};
syncTheme();

window.addEventListener('pageshow', () => {
  try {
    document.documentElement.dataset.theme = localStorage.getItem('desk-color') === 'dark' ? 'dark' : 'light';
  } catch {}
  syncTheme();
});
