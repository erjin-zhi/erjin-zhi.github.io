const profiles = 'https://github.com/erjin-zhi/';
const products = [
  {
    id: 'remote',
    name: 'RemoteMate',
    cn: '远程伴侣',
    repo: 'remote-mate',
    color: '#c9f5ec',
    spec: 'macOS 14+ · Apple 芯片',
    intro: '让 Mac 保持清醒，随时准备好远程连接。',
    use: '远程连接时防止 Mac 休眠',
    keywords: '远程控制 防止休眠 不休眠 息屏 远程办公',
    text: '在被控 Mac 上一键开启防休眠，按需创建虚拟屏幕。即使没有外接显示器，也可以用熟悉的远程桌面软件连接。',
    caption: '一键远程模式、网络状态和防休眠选项',
    spot: [29, 17, 41, 44, '远程伴侣'],
  },
  {
    id: 'sendword',
    name: 'SendWord',
    cn: '捎信',
    repo: 'send-word',
    color: '#d6e6ff',
    spec: 'macOS 15+ · Apple 芯片',
    intro: 'AI 的回复和待确认提醒，手机上就能看。',
    use: '用手机接收 AI 的回复和提醒',
    keywords: '远程 通知转发 消息推送 AI 任务 手机提醒 AI 通知 收通知 转发通知',
    text: 'Codex 或 Claude Code 有了回复，或是需要你确认时，捎信可以把消息转发到企业微信、飞书、钉钉或自建服务。',
    caption: '在最近通知中查看回复内容和转发记录',
    spot: [72, 5, 16, 21, '捎信'],
  },
  {
    id: 'silk',
    name: 'Silk',
    cn: '丝阅',
    repo: 'silk',
    color: '#e8ddff',
    spec: 'macOS 27+ · Apple 芯片',
    intro: '核对 AI 整理的报告，导出 PDF 或长图。',
    use: '核对并导出报告',
    keywords: '汇总 总结 导出长图 导出 PDF 导出 Word 周报 md 转 PDF 报告导出 核对报告 查看报告 Markdown 转 PDF',
    text: '用丝阅打开 AI 整理的 Markdown 报告，核对数字、表格和结论。需要分享时，选个版式，导出 PDF、Word 或长图。',
    caption: '左侧修改 Markdown 原文，右侧查看排版效果',
    spot: [71, 39, 27, 39, '丝阅'],
  },
  {
    id: 'onelink',
    name: 'OneLink',
    cn: '唤邻',
    repo: 'OneLink',
    color: '#dce0ff',
    spec: 'macOS 13+ · Apple 芯片',
    intro: '碰边唤醒旁边的 Mac，指纹解锁，用完一键锁定。',
    use: '唤醒、解锁或锁定旁边的 Mac',
    keywords: '多屏 息屏 跨屏 碰边 边缘唤醒 通用控制 Touch ID 指纹解锁 立即锁定 锁屏 配对',
    text: '两台 Mac 在同一局域网核对六位码配对。鼠标在屏幕边缘停留 0.2 秒，就能点亮另一台 Mac。单独授权后，还能用本机的 Touch ID 解锁它。要远程锁屏，在另一台 Mac 的设备菜单勾选「允许对方锁定本机」，再点本机猫头鹰菜单里的「立即锁定」。无需重新配对。',
    screen: 'onelink-screen.png?v=1.1.0',
    caption: '唤邻收到 Mac mini 的锁屏确认，设备行显示「已锁定」，使用示例设备',
    spot: [63, 76, 10, 11, '唤邻'],
  },
  {
    id: 'commitbar',
    icon: 'commitbar.png',
    name: 'CommitBar',
    cn: '提交簿',
    repo: 'commit-bar',
    color: '#cdeefb',
    spec: 'macOS 14+ · Apple 芯片 · 需要 Git',
    intro: '在 Mac 菜单栏对比本地、GitHub 和 GitLab 仓库的提交趋势。',
    use: '对比多个仓库的 Git 提交趋势',
    keywords: 'commit bar commit-bar 提交数 代码 提交墙 热力图 提交记录 版本控制 分支 活跃时段 GitHub GitLab 自建 GitLab 私有仓库 Token 登录 多仓库 批量同步 刷新进度 缓存管理 清除缓存',
    text: '在菜单栏看今天的提交次数，点提交墙上的日期查看记录。用 Token 登录 GitHub 或 GitLab（支持自建），就能看到有权限的项目。勾选仓库批量刷新，随时查看进度。还能按项目查看缓存占用，清理不再需要的快照。',
    screen: 'commitbar-screen.png',
    caption: '提交簿的多仓库对比、30 天趋势和 26 周提交墙，使用示例数据',
    spot: [4, 32, 22, 28, '提交簿'],
  },
  {
    id: 'meow',
    name: 'LANMeow',
    cn: '懒喵',
    repo: 'LANMeow',
    color: '#ffdbdd',
    spec: 'macOS 27+ · Apple 芯片',
    intro: '在局域网里分享 Mac 上的代理。',
    use: '把 Mac 的代理分享给其他设备',
    keywords: '共享代理 分享代理 代理共享 代理分享 网络 proxy',
    text: '在菜单栏选好已有的代理。手机扫码看配置步骤，电脑复制一行命令，同一局域网里的设备就能借用这台 Mac 的代理。',
    caption: '给手机扫码和电脑接入的两种入口示例',
    spot: [5, 66, 22, 22, '懒喵'],
  },
  {
    id: 'tolan',
    icon: 'tolan.svg',
    name: 'ToLAN',
    cn: '投篮',
    repo: 'tolan',
    color: '#ffebcc',
    spec: 'macOS 26+ · Apple 芯片和 Intel',
    intro: '把文件投进局域网，手机扫码就能接住。',
    use: '在局域网里用手机和 Mac 互传文件',
    keywords: 'LanBox lan-box LBX 投LAN 投篮LAN 局域网投送 局域网传输 同网互传 传照片 共享文件 文件传输 手机传文件 扫码传文件 局域网传文件 隔空投送 langbox',
    text: '把文件拖进 Mac 上的「投篮」，同一局域网（LAN）里的手机或平板扫码就能下载。想把照片传回 Mac？在网页里点「上传」就行。另一台电脑也能用浏览器收发，文件不经云端。',
    caption: '投篮 ToLAN 的 Mac 共享窗口，左侧显示连接二维码和两台演示设备，右侧是共享文件列表',
    spot: [13, 5, 15, 20, '投篮'],
  },
  {
    id: 'markdown',
    name: 'Markdown Viewer',
    cn: '',
    repo: 'markdown-viewer',
    color: '#d5f4e3',
    spec: 'Chrome 128+',
    chrome: true,
    store: 'https://chromewebstore.google.com/detail/markdown-viewer/apgilbfecpelkbdlpicghlioaffpglfd',
    intro: '在 Chrome 里预览、对比 Markdown。',
    use: '在浏览器里预览 Markdown',
    keywords: '浏览器扩展 Chrome 插件 看文档 md 文件',
    text: '打开 .md 文件或返回 Markdown 的接口，自动显示目录、表格和高亮代码。临时编辑后可以对比原文，另存修改过的版本。',
    caption: '浏览器中的目录、代码高亮和表格预览',
    spot: [28, 71, 35, 17, 'MD 扩展'],
  },
];
const appIcon = (p) =>
  '<span class="app-icon"><img src="assets/' +
  (p.icon || p.id + (p.chrome ? '.svg' : '.webp')) +
  '" alt=""></span>';
const heading = (p) =>
  '<span class="card-heading">' +
  p.name +
  (p.cn ? '<small>' + p.cn + '</small>' : '') +
  '</span>';
const platform = (p) =>
  '<span class="platform">' + icon(p.chrome ? 'chrome' : 'mac') + (p.chrome ? 'Chrome 扩展' : 'macOS') + '</span>';
const title = (p) => p.name + (p.cn ? ' · ' + p.cn : '');
const demo =
  '<div class="demo"><div class="screens" aria-hidden="true"><div class="display"><div class="wall">' +
  pixel('20 12', '<path fill="white" d="M4 1h2v4H4zm10 0h2v4h-2zM3 7h2v2h10V7h2v2h-2v2H5V9H3z"/>') +
  '</div></div><div class="display"><div class="sleep">z Z</div><div class="wall">' +
  pixel(
    '20 12',
    '<path fill="white" d="M3 2h1V1h3v1h1v3H6V3H5v2H3zm9 0h1V1h3v1h1v3h-2V3h-1v2h-2zM4 7h2v2h8V7h2v2h-2v2H6V9H4z"/>',
  ) +
  '</div></div><svg class="pointer" viewBox="0 0 17 22"><path stroke="white" stroke-width="1.5" fill="#161933" d="M1 2v17l4.4-4.1L8 21l3.7-1.7L9 13h6Z"/></svg></div><button class="demo-button" aria-live="polite">' +
  icon('play') +
  '试试边缘唤醒</button></div>';
// Values match the public example in CommitBar’s comparison screenshot.
const sampleRepos = [
  { name: 'mosaic-kit', today: 11, month: 168 },
  { name: 'atlas-web', today: 24, month: 184 },
  { name: 'CommitBar', today: 18, month: 310 },
];
const comparison = `
  <div class="comparison">
    <div class="sample-head">
      <span>提交次数 · 示例</span>
      <div role="group" aria-label="示例统计周期">
        <button data-period="today" aria-pressed="true">今日</button>
        <button data-period="month" aria-pressed="false">近 30 天</button>
      </div>
    </div>
    <div class="sample-rows" aria-live="polite" aria-atomic="true"></div>
  </div>`;
const exhibits = { onelink: demo, commitbar: comparison };
$('#cards').innerHTML = products
  .map((p) => {
    const attrs = `class="${exhibits[p.id] ? 'feature' : 'product'} is-${p.id}" style="--tone:${p.color}" data-platform="${p.chrome ? 'chrome' : 'mac'}"`;
    const action = `data-item="${p.id}" aria-haspopup="dialog"`;
    const arrow = `<span class="arrow">${icon('out')}</span>`;
    if (exhibits[p.id]) {
      return `<article ${attrs}>
        <button class="feature-link" ${action}>
          <span class="feature-title">${appIcon(p)}${heading(p)}${arrow}</span>
          <span class="description">${p.intro}</span>
        </button>
        ${exhibits[p.id]}
      </article>`;
    }
    return `<button ${attrs} ${action}>
      ${appIcon(p)}${stamp(p.id)}${heading(p)}
      <span class="description">${p.intro}</span>
      <span class="card-bottom">${platform(p)}${arrow}</span>
    </button>`;
  })
  .join('');

function showComparison(period) {
  $$('[data-period]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.period === period)));
  const max = Math.max(...sampleRepos.map((repo) => repo[period]));
  $('.sample-rows').innerHTML = sampleRepos.map((repo) => `
    <div class="sample-row">
      <span>${repo.name}</span>
      <span class="track" aria-hidden="true"><span style="width:${100 * repo[period] / max}%"></span></span>
      <strong>${repo[period]}</strong>
    </div>`).join('');
}
$$('[data-period]').forEach((b) => b.onclick = () => showComparison(b.dataset.period));
showComparison('today');

$('#spots').innerHTML = products
  .map((p) => {
    const [x, y, w, h, tip] = p.spot;
    return (
      '<button class="hot" aria-label="查看' +
      title(p) +
      '" data-item="' +
      p.id +
      '" style="left:' +
      x +
      '%;top:' +
      y +
      '%;width:' +
      w +
      '%;height:' +
      h +
      '%"><span>' +
      tip +
      '</span></button>'
    );
  })
  .join('');
const deskPrompt = `点亮桌上的 ${products.length} 款工具`;
$('.desk-hint span').textContent = deskPrompt;
$('.desk-hint').onclick = () => {
  const active = $('.desk').classList.toggle('reveal');
  $('.desk-hint').setAttribute('aria-pressed', String(active));
  $('.desk-hint span').textContent = active ? '收起工具名称' : deskPrompt;
};
function setFilter(value) {
  $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === value)));
  $$('[data-platform]').forEach((b) => (b.hidden = value !== 'all' && b.dataset.platform !== value));
  $('.count').textContent = String($$('[data-platform]:not([hidden])').length).padStart(2, '0');
}
$$('[data-filter]').forEach((b) => (b.onclick = () => setFilter(b.dataset.filter)));
setFilter('all');
function armDemo(container) {
  const button = container.querySelector('.demo-button');
  const edge = container.querySelector('.display');
  let wait;
  function cancel() {
    clearTimeout(wait);
    edge.classList.remove('holding');
  }
  edge.onpointermove = (event) => {
    if (event.pointerType !== 'mouse') return;
    if (edge.getBoundingClientRect().right - event.clientX > 15) {
      cancel();
      return;
    }
    if (edge.classList.contains('holding')) return;
    edge.classList.add('holding');
    wait = setTimeout(() => button.click(), 200);
  };
  edge.onpointerleave = cancel;
  edge.title = '鼠标在这块屏幕的右边缘停留 0.2 秒';
  button.onclick = () => {
    container.classList.remove('awake');
    void container.offsetWidth;
    container.classList.add('awake');
    button.innerHTML = icon('play') + '重播唤醒演示';
  };
}
armDemo($('.feature .demo'));
const details = $('#details'),
  finder = $('#finder'),
  search = $('#search');
const external = (url, cls, html) =>
  '<a class="btn ' + cls + '" href="' + url + '" target="_blank" rel="noopener noreferrer">' + html + '</a>';
const linkedProduct = () => {
  // Keep links from the original LanBox release working.
  const hash = location.hash === '#lanbox' ? '#tolan' : location.hash;
  return products.find((p) => hash === '#' + p.id);
};
let previousSection = '';
function openProduct(id) {
  const p = products.find((item) => item.id === id);
  if (!details.open) previousSection = linkedProduct() ? '' : location.hash;
  if (location.hash !== '#' + p.id) history.replaceState(history.state, '', '#' + p.id);
  $('#detail-body').innerHTML =
    '<div class="detail-name is-' +
    p.id +
    '">' +
    appIcon(p) +
    '<div><h2 id="detail-title">' +
    title(p) +
    '</h2><div class="requirements">' +
    icon(p.chrome ? 'chrome' : 'mac') +
    p.spec +
    '</div></div></div><p>' +
    p.text +
    '</p>' +
    '<button type="button" class="media screenshot" aria-label="放大查看界面" style="--tone:' +
    p.color +
    '"><img src="assets/' +
    (p.screen || p.id + '-screen.webp') +
    '" alt="' +
    p.caption +
    '"><span>' +
    icon('out') +
    '</span></button><div class="buttons">' +
    external(
      p.store || profiles + p.repo + '/releases/latest',
      'primary',
      (p.chrome ? '前往 Chrome 商店' : '下载最新版') + icon('out'),
    ) +
    external(profiles + p.repo, 'secondary', icon('github') + '源代码') +
    '</div>';
  if (p.id === 'onelink' || p.id === 'silk') setupPreview(p);
  details.showModal();
  details.scrollTop = 0;
}

function setupPreview(p) {
  const preview = $('#detail-body .screenshot');
  const switcher = document.createElement('div');
  switcher.className = 'preview-options';
  switcher.setAttribute('role', 'group');
  switcher.setAttribute('aria-label', '选择' + p.cn + '预览内容');
  preview.before(switcher);
  const views = [];
  if (p.id === 'onelink') {
    const stage = document.createElement('div');
    stage.className = 'media';
    stage.style.setProperty('--tone', p.color);
    stage.innerHTML = demo;
    preview.before(stage);
    armDemo(stage.querySelector('.demo'));
    views.push({ label: '唤醒演示', element: stage });
    const permission = preview.cloneNode(true);
    const image = permission.querySelector('img');
    image.src = 'assets/onelink-authorization.png';
    image.alt = 'Mac mini 上的唤邻已允许指定的 MacBook Pro 锁定本机，使用示例设备';
    permission.setAttribute('aria-label', '放大查看锁定授权');
    preview.before(permission);
    views.push({ label: '锁定授权', element: permission });
    preview.setAttribute('aria-label', '放大查看锁定结果');
  } else {
    const report = preview.cloneNode(true);
    const image = report.querySelector('img');
    image.src = 'assets/silk-report.png';
    image.alt = '丝阅的报告版式示例，使用示例数据的教学服务周报';
    report.setAttribute('aria-label', '放大查看报告导出示例');
    preview.before(report);
    views.push({ label: '报告导出示例', element: report });
  }
  views.push({ label: p.id === 'onelink' ? '锁定结果' : '应用界面', element: preview });
  function show(current) {
    views.forEach((view, i) => {
      view.element.hidden = view !== current;
      switcher.children[i].setAttribute('aria-pressed', String(view === current));
    });
  }
  for (const view of views) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = view.label;
    button.onclick = () => show(view);
    switcher.append(button);
  }
  show(views[0]);
}

const matches = $('#matches');
const results = products.map((p) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'find-product is-' + p.id;
  button.dataset.item = p.id;
  button.setAttribute('aria-haspopup', 'dialog');
  button.innerHTML = appIcon(p) + '<span>' + p.use + '<small>' + title(p) + '</small></span>' + icon('right');
  matches.append(button);
  const terms = [p.use, title(p), p.repo, p.intro, p.text, p.spec, p.keywords]
    .join(' ')
    .toLowerCase()
    .replace(/\s+/g, '');
  return { button, terms };
});
function filterTools() {
  const words = search.value.trim().toLowerCase().split(/\s+/);
  for (const { button, terms } of results) {
    button.hidden = !words.every((word) => terms.includes(word));
  }
  $('#no-match').hidden = results.some((result) => !result.button.hidden);
  matches.scrollTop = 0;
}
function resetSearch() {
  search.value = '';
  filterTools();
}
search.addEventListener('input', filterTools);
$('#no-match button').onclick = () => {
  resetSearch();
  search.focus();
};
finder.addEventListener('keydown', (event) => {
  if (event.isComposing || event.keyCode === 229) return;
  const rows = $$('.find-product:not([hidden])');
  if (event.target === search && event.key === 'Enter') {
    event.preventDefault();
    rows[0]?.click();
    return;
  }
  if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
  const targets = [search, ...rows];
  const current = targets.indexOf(event.target);
  if (current < 0) return;
  event.preventDefault();
  const next = current + (event.key === 'ArrowDown' ? 1 : -1);
  targets[(next + targets.length) % targets.length].focus();
});
$$('dialog').forEach((d) => {
  d.querySelector('[data-close]').onclick = () => d.close();
  d.addEventListener('click', (e) => {
    if (e.target !== d) return;
    const b = d.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) d.close();
  });
});
document.addEventListener('click', (event) => {
  const el = event.target.closest('button,a');
  if (!el) return;
  if (el.dataset.item) openProduct(el.dataset.item);
  if (el.classList.contains('screenshot')) {
    const original = el.querySelector('img'),
      zoomImage = $('#zoom img');
    zoomImage.src = original.src;
    zoomImage.alt = original.alt;
    $('#zoom').showModal();
    $('.zoom-frame').scrollTo(0, 0);
  }
  if (el.hasAttribute('data-find')) {
    resetSearch();
    finder.showModal();
    if (matchMedia('(pointer: fine)').matches) search.focus();
  }
  if (el.getAttribute('href') === '#works') setFilter('all');
});
// Direct links such as /apps/#silk open the same details as a product card.
function followLink() {
  const product = linkedProduct();
  if ($('#zoom').open) $('#zoom').close();
  if (product) openProduct(product.id);
  else if (details.open) details.close();
}
details.addEventListener('close', () => {
  if (!details.open && linkedProduct()) {
    history.replaceState(history.state, '', location.pathname + location.search + previousSection);
  }
});
window.addEventListener('hashchange', followLink);
followLink();
