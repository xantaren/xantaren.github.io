(() => {
  const desktop = document.querySelector('.desktop');
  if (!desktop) return;
  const windows = [...document.querySelectorAll('.app-window')];
  const mobile = matchMedia('(max-width: 760px)');
  const paths = { messenger: '/', word: '/blog/posts.html', mail: '/now/' };
  const articlePath = '/blog/why_2024_sucks_for_junior_devs.html';
  const menu = document.querySelector('.start-menu');
  const start = document.querySelector('.start-button');
  let layer = 10;
  let current = desktop.dataset.initial;
  let isArticle = desktop.dataset.article === 'true';
  const announce = text => { document.querySelector('.desktop-announcement').textContent = text; };
  const root = document.documentElement;
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const themeToggle = document.getElementById('theme-toggle');
  const themeLabel = themeToggle.querySelector('.theme-label');
  function syncThemeToggle() {
    const dark = root.dataset.theme === 'dark';
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeLabel.textContent = dark ? 'Day mode' : 'Night mode';
    themeToggle.title = dark ? 'Switch to day mode' : 'Switch to night mode';
  }
  syncThemeToggle();
  // Let the initial wallpaper paint before enabling transitions.
  requestAnimationFrame(() => {
    requestAnimationFrame(() => root.classList.add('theme-ready'));
  });
  themeToggle.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {}
    syncThemeToggle();
    announce(next === 'dark' ? 'Night mode enabled' : 'Day mode enabled');
  });
  systemTheme.addEventListener('change', event => {
    let saved;
    try {
      saved = localStorage.getItem('theme');
    } catch {}
    if (saved === 'dark' || saved === 'light') return;
    root.dataset.theme = event.matches ? 'dark' : 'light';
    syncThemeToggle();
  });
  function closeMenu() { menu.hidden = true; start.setAttribute('aria-expanded', 'false'); }
  function syncTasks() {
    document.querySelectorAll('[data-task]').forEach(task => {
      const win = document.getElementById(task.dataset.task);
      task.classList.toggle('running', win.dataset.open === 'true');
      task.classList.toggle('active', !win.hidden && win.classList.contains('is-focused'));
      task.setAttribute('aria-label', `${task.textContent.trim()}${win.hidden || !win.classList.contains('is-focused') ? ': open or restore' : ': switch to'}`);
    });
  }
  function setDocument(article) {
    isArticle = article;
    document.querySelector('.document-view').hidden = !article;
    document.querySelector('.recent-documents').hidden = article;
    document.querySelector('.document-status').textContent = article ? 'Why 2024 Sucks for Junior Dev Applicants' : 'Recent documents';
    document.querySelector('#word .window-title').textContent = article ? 'Why 2024 Sucks for Junior Dev Applicants - Writer' : 'Writer';
  }
  function navigate(id) {
    const url = id === 'word' && isArticle ? articlePath : paths[id];
    if (location.pathname !== url) history.pushState({ app: id }, '', url);
    document.title = id === 'word' ? (isArticle ? 'Why 2024 Sucks for Junior Dev Applicants | Jayson Liang' : "Jayson Liang's Documents") : id === 'mail' ? 'What Jayson Liang is Doing Now' : 'Jayson Liang | Backend Engineer & Programmer';
  }
  function focusWindow(win, updateUrl = true, keyboard = false) {
    current = win.id;
    win.hidden = false;
    win.dataset.open = 'true';
    windows.forEach(w => w.classList.toggle('is-focused', w === win));
    win.style.zIndex = ++layer;
    if (!mobile.matches && !win.classList.contains('maximized')) {
      const bounds = win.getBoundingClientRect();
      if (bounds.right > innerWidth) win.style.left = Math.max(0, innerWidth - bounds.width - 8) + 'px';
      if (bounds.bottom > innerHeight - 48) win.style.top = Math.max(0, innerHeight - 48 - bounds.height - 8) + 'px';
    }
    if (keyboard) win.focus({ preventScroll: true });
    syncTasks();
    if (updateUrl) navigate(win.id);
  }
  function open(id, updateUrl = true) {
    const win = document.getElementById(id);
    if (!win) return;
    focusWindow(win, updateUrl, true);
    closeMenu();
    announce(`${win.getAttribute('aria-label')} opened`);
  }
  function dismiss(win, closed) {
    win.hidden = true;
    win.classList.remove('is-focused');
    if (closed) win.dataset.open = 'false';
    const next = windows.filter(w => !w.hidden).sort((a,b) => Number(b.style.zIndex) - Number(a.style.zIndex))[0];
    if (next) focusWindow(next, true, true);
    else { syncTasks(); document.querySelector(`[data-task="${win.id}"]`).focus(); }
    announce(`${win.getAttribute('aria-label')} ${closed ? 'closed' : 'minimized'}`);
  }
  function maximize(win) {
    win.classList.toggle('maximized');
    win.querySelector('[data-action="maximize"]').setAttribute('aria-label', `${win.classList.contains('maximized') ? 'Restore' : 'Maximize'} ${win.getAttribute('aria-label')}`);
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-open], a[data-doc]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    if (link.dataset.doc) { setDocument(link.dataset.doc === 'article'); open('word'); }
    else { if (link.dataset.open === 'word' && !link.dataset.task) setDocument(false); open(link.dataset.open); }
  });
  windows.forEach(win => {
    win.addEventListener('pointerdown', () => focusWindow(win));
    win.addEventListener('focusin', () => { if (!win.classList.contains('is-focused')) focusWindow(win); });
    win.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => {
      if (button.dataset.action === 'maximize') maximize(win);
      else dismiss(win, button.dataset.action === 'close');
    }));
    const bar = win.querySelector('.window-titlebar');
    bar.addEventListener('dblclick', e => { if (!e.target.closest('button') && !mobile.matches) maximize(win); });
    bar.addEventListener('pointerdown', e => {
      if (mobile.matches || win.classList.contains('maximized') || e.target.closest('button') || e.button !== 0) return;
      const bounds = win.getBoundingClientRect();
      const offsetX = e.clientX - bounds.left, offsetY = e.clientY - bounds.top;
      bar.setPointerCapture(e.pointerId);
      const move = ev => {
        win.style.left = Math.max(0, Math.min(innerWidth - win.offsetWidth, ev.clientX - offsetX)) + 'px';
        win.style.top = Math.max(0, Math.min(innerHeight - 90, ev.clientY - offsetY)) + 'px';
      };
      const stop = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', stop); bar.removeEventListener('pointercancel', stop); };
      bar.addEventListener('pointermove', move);
      bar.addEventListener('pointerup', stop);
      bar.addEventListener('pointercancel', stop);
    });
  });
  start.addEventListener('click', () => { menu.hidden = !menu.hidden; start.setAttribute('aria-expanded', String(!menu.hidden)); if (!menu.hidden) menu.querySelector('a').focus(); });
  document.addEventListener('pointerdown', e => { if (!e.target.closest('.start-menu, .start-button')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { closeMenu(); start.focus(); } });
  let desktopWindows = [];
  document.querySelector('.show-desktop').addEventListener('click', () => {
    const visible = windows.filter(w => !w.hidden);
    if (visible.length) { desktopWindows = visible; visible.forEach(w => { w.hidden = true; w.classList.remove('is-focused'); }); syncTasks(); }
    else { desktopWindows.forEach(w => { w.hidden = false; }); if (desktopWindows.length) focusWindow(desktopWindows.find(w => w.id === current) || desktopWindows.at(-1), true, true); desktopWindows = []; }
  });
  window.addEventListener('popstate', () => {
    const path = location.pathname;
    setDocument(path === articlePath);
    open(path.startsWith('/blog/') ? 'word' : path.startsWith('/now') ? 'mail' : 'messenger', false);
  });
  window.addEventListener('resize', () => {
    if (mobile.matches) return;
    windows.forEach(win => {
      const rect = win.getBoundingClientRect();
      if (rect.right > innerWidth) win.style.left = Math.max(0, innerWidth - rect.width - 6) + 'px';
      if (rect.top > innerHeight - 100) win.style.top = '10px';
    });
  });
  const clock = document.getElementById('desktop-clock');
  function tick() { const now = new Date(); clock.textContent = now.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'}) + '\n' + now.toLocaleDateString([], {month:'numeric',day:'numeric',year:'numeric'}); clock.dateTime = now.toISOString(); }
  tick(); setInterval(tick, 30000);
  const nudge = document.getElementById('nudge-btn');
  if (nudge) nudge.addEventListener('click', () => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.getElementById('messenger').animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(0)'}],{duration:200,iterations:2}); });
  setDocument(isArticle);
  windows.forEach(w => w.dataset.open = String(!w.hidden));
  open(current, false);
})();
