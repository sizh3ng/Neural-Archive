(function () {
  const WORLD_META = {
    ouroboros: {
      title: 'Ouroboros',
      desc: 'Giải mã cốt truyện ẩn · Vòng lặp 30 ngày sinh tử',
      mood: '(ㅅ´˘`) loop-sync',
      tabs: ['core', 'timeline1', 'timeline2', 'timeline3', 'calendar', 'classified']
    },
    chronos: {
      title: 'Chronos',
      desc: 'Thế giới mở sandbox · Trục tuyến tính 1.200 năm',
      mood: 'ദ്ദിˉ͈̀꒳ˉ͈́ )✧ sandbox',
      tabs: ['core', 'timeline1', 'timeline2', 'timeline3', 'calendar']
    }
  };

  const TAB_DEFAULTS = {
    core: { icon: '❖', navTitle: 'I. Quy Tắc Cốt Lõi', theme: 'core', tag: '✧ SYSTEM CORE' },
    timeline1: { icon: '☽', navTitle: 'II. Tuyến 1 · Địa Đàng', theme: 'biopunk', tag: '☽ BIOPUNK ERA' },
    timeline2: { icon: '✦', navTitle: 'III. Tuyến 2 · Hải Đăng', theme: 'apocalypse', tag: '✦ APOCALYPSE ERA' },
    timeline3: { icon: '☼', navTitle: 'IV. Tuyến 3 · Rạng Đông', theme: 'solarpunk', tag: '☼ SOLARPUNK ERA' },
    calendar: { icon: '◷', navTitle: 'Hệ thống niên đại', theme: 'calendar', tag: '◷ CHRONOLOGY ARCHIVE' },
    classified: { icon: '◈', navTitle: 'V. Lưu Trữ Tối Cao', theme: 'classified', tag: '◈ CLASSIFIED ARCHIVE' }
  };

  const el = {
    body: document.body,
    btnMobileMenu: document.getElementById('btnMobileMenu'),
    btnMobileFab: document.getElementById('btnMobileFab'),
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    sidebarTitle: document.getElementById('sidebarWorldTitle'),
    sidebarDesc: document.getElementById('sidebarWorldDesc'),
    sidebarNav: document.getElementById('sidebarNav'),
    sidebarMood: document.getElementById('sidebarMood'),
    switchOuro: document.getElementById('switchOuroboros'),
    switchChro: document.getElementById('switchChronos'),
    frameBreadcrumb: document.getElementById('frameBreadcrumb'),
    frameThemeTag: document.getElementById('frameThemeTag'),
    viewport: document.getElementById('contentViewport'),
    searchBox: document.getElementById('searchBox'),
    searchInput: document.getElementById('searchInput'),
    btnClearSearch: document.getElementById('btnClearSearch'),
    searchResults: document.getElementById('searchResults'),
    btnScrollTop: document.getElementById('btnScrollTop'),
    canvas: document.getElementById('particleCanvas')
  };

  let currentWorld = 'ouroboros';
  let currentTab = 'core';
  let currentSubTabMap = {};
  let transitionTimer = null;

  function getInitialWorld() {
    const params = new URLSearchParams(window.location.search);
    const w = params.get('world');
    return w === 'chronos' ? 'chronos' : 'ouroboros';
  }

  function getWorldData(worldKey) {
    window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };
    return window.WORLDS[worldKey] || {};
  }

  function openMobileSidebar() {
    el.sidebar.classList.add('is-open');
    el.sidebarBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeMobileSidebar() {
    el.sidebar.classList.remove('is-open');
    el.sidebarBackdrop.hidden = true;
    const modalEl = document.getElementById('loreModal');
    if (!modalEl || modalEl.hidden) {
      document.body.style.overflow = '';
    }
  }

  function updateWorldUI() {
    const meta = WORLD_META[currentWorld];
    el.body.setAttribute('data-world', currentWorld);
    el.sidebarTitle.textContent = meta.title;
    el.sidebarDesc.textContent = meta.desc;
    el.sidebarMood.textContent = meta.mood;

    el.switchOuro.classList.toggle('is-active', currentWorld === 'ouroboros');
    el.switchChro.classList.toggle('is-active', currentWorld === 'chronos');

    document.title = meta.title + ' — Neural Archive';
  }

  function renderSidebar() {
    const meta = WORLD_META[currentWorld];
    const worldData = getWorldData(currentWorld);
    el.sidebarNav.innerHTML = '';

    meta.tabs.forEach(function (tabKey, idx) {
      const section = worldData[tabKey];
      const def = TAB_DEFAULTS[tabKey];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'nav-tab-btn' + (tabKey === currentTab ? ' is-active' : '');
      btn.style.setProperty('--nav-i', idx);
      btn.setAttribute('data-tab', tabKey);

      let badgeHtml = '';
      if (tabKey === 'classified') {
        const unlocked = window.LockSystem && window.LockSystem.isUnlocked();
        badgeHtml =
          '<span class="ntb-badge' + (unlocked ? ' is-unlocked' : '') + '">' +
          (unlocked ? 'OPEN' : 'LOCKED') +
          '</span>';
      }

      btn.innerHTML =
        '<span class="ntb-left">' +
        '<span class="ntb-icon">' + ((section && section.icon) || def.icon) + '</span>' +
        '<span class="ntb-label">' + ((section && section.navTitle) || def.navTitle) + '</span>' +
        '</span>' +
        badgeHtml;

      btn.addEventListener('click', function () {
        selectTab(tabKey);
      });

      el.sidebarNav.appendChild(btn);
    });
  }

  function applyThemeAndHeader(tabKey, isBoot) {
    const worldData = getWorldData(currentWorld);
    const section = worldData[tabKey];
    const def = TAB_DEFAULTS[tabKey];
    const theme = (section && section.theme) || def.theme;
    const label = (section && section.navTitle) || def.navTitle;
    const crumbText = WORLD_META[currentWorld].title.toUpperCase() + ' // ' + label.toUpperCase();

    el.body.setAttribute('data-theme', theme);
  if (window.ArchiveRender && window.ArchiveRender.scrambleDecode) {
      window.ArchiveRender.scrambleDecode(el.frameBreadcrumb, crumbText, isBoot ? 1550 : 950, isBoot ? 620 : 0);
      window.ArchiveRender.scrambleDecode(el.frameThemeTag, def.tag, isBoot ? 1350 : 800, isBoot ? 620 : 0);
    } else {
      el.frameBreadcrumb.textContent = crumbText;
      el.frameThemeTag.textContent = def.tag;
    }
  }

  function decodeActiveTitle(duration, delay) {
    const titleTextEl = el.viewport.querySelector('.section-title span:last-child');
    if (titleTextEl && window.ArchiveRender && window.ArchiveRender.scrambleDecode) {
      window.ArchiveRender.scrambleDecode(
        titleTextEl,
        titleTextEl.textContent,
        duration || 780,
        delay || 0,
        'title'
      );
    }
  }

  function renderCurrentTab(subTabId, openCardId) {
    const worldData = getWorldData(currentWorld);
    const section = worldData[currentTab];

    if (currentTab === 'classified' && window.LockSystem && !window.LockSystem.isUnlocked()) {
      window.LockSystem.renderGate(el.viewport, function () {
        renderSidebar();
        transitionViewport(function () {
          renderCurrentTab();
        });
      });
      return;
    }

    if (!window.ArchiveRender) return;

    let focusZoneId = null;
    let focusSpotId = null;
    let modalCardId = openCardId;
    if (typeof openCardId === 'string' && openCardId.indexOf('map:') === 0) {
      const parts = openCardId.split(':');
      focusZoneId = parts[1] || null;
      focusSpotId = parts[2] || null;
      modalCardId = null;
    }

    const activeSub = subTabId || currentSubTabMap[currentTab];
    window.ArchiveRender.renderSection(el.viewport, section, {
      worldId: currentWorld,
      activeSubTabId: activeSub,
      focusZoneId: focusZoneId,
      focusSpotId: focusSpotId,
      isClassifiedUnlocked: window.LockSystem ? window.LockSystem.isUnlocked() : false,
      onSubTabChange: function (nextSubId) {
        currentSubTabMap[currentTab] = nextSubId;
      },
      onRelock: function () {
        if (window.LockSystem) window.LockSystem.relock();
        renderSidebar();
        transitionViewport(function () {
          renderCurrentTab();
        });
      }
    });

    if (modalCardId && section) {
      const targetSub = activeSub || (section.subTabs && section.subTabs[0] && section.subTabs[0].id);
      setTimeout(function () {
        window.ArchiveRender.openCardById(section, targetSub, modalCardId);
      }, 120);
    }
  }

  function transitionViewport(renderCallback) {
    if (transitionTimer) clearTimeout(transitionTimer);
    el.viewport.classList.remove('is-entering', 'is-initial-enter');
    el.viewport.classList.add('is-leaving');

    transitionTimer = setTimeout(function () {
      renderCallback();
      el.viewport.classList.remove('is-leaving');
      void el.viewport.offsetWidth;
      el.viewport.classList.add('is-entering');
      decodeActiveTitle(1050, 0);
    }, 190);
  }

  function selectTab(tabKey, subTabId, openCardId) {
    closeMobileSidebar();
    const isSameTab = tabKey === currentTab && !subTabId && !openCardId;
    if (isSameTab) return;

    currentTab = tabKey;
    if (subTabId) currentSubTabMap[tabKey] = subTabId;

    renderSidebar();
    applyThemeAndHeader(tabKey);

    transitionViewport(function () {
      renderCurrentTab(subTabId, openCardId);
    });

    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function switchWorld(nextWorld) {
    if (nextWorld === currentWorld) return;
    const prevTab = currentTab;
    const prevSubTab = currentSubTabMap[prevTab];

    currentWorld = nextWorld;
    const allowedTabs = WORLD_META[currentWorld].tabs;
    currentTab = allowedTabs.indexOf(prevTab) >= 0 ? prevTab : 'core';

    currentSubTabMap = {};
    if (currentTab === prevTab && prevSubTab) {
      const targetSec = getWorldData(currentWorld)[currentTab];
      const hasSub = targetSec && Array.isArray(targetSec.subTabs) &&
        targetSec.subTabs.some(function (s) { return s.id === prevSubTab; });
      if (hasSub) {
        currentSubTabMap[currentTab] = prevSubTab;
      }
    }

    const url = new URL(window.location.href);
    url.searchParams.set('world', currentWorld);
    window.history.replaceState({}, '', url.toString());

    el.searchInput.value = '';
    el.btnClearSearch.hidden = true;
    el.searchResults.hidden = true;

    updateWorldUI();
    renderSidebar();
    applyThemeAndHeader(currentTab);

    transitionViewport(function () {
      renderCurrentTab(currentSubTabMap[currentTab]);
    });
  }

  function collectSearchEntries() {
    const meta = WORLD_META[currentWorld];
    const worldData = getWorldData(currentWorld);
    const entries = [];
    const unlocked = window.LockSystem && window.LockSystem.isUnlocked();

    meta.tabs.forEach(function (tabKey) {
      if (tabKey === 'classified' && !unlocked) return;
      const section = worldData[tabKey];
      if (!section) return;

      const tabLabel = section.navTitle || TAB_DEFAULTS[tabKey].navTitle;

      entries.push({
        title: section.title,
        meta: tabLabel,
        text: [section.title, section.subtitle, section.bannerQuote].join(' '),
        tabKey: tabKey,
        subTabId: section.subTabs && section.subTabs[0] ? section.subTabs[0].id : null,
        cardId: null
      });

      (section.subTabs || []).forEach(function (sub) {
        (sub.blocks || []).forEach(function (block) {
          if (block.type === 'cards') {
            (block.items || []).forEach(function (item) {
              const bag = [item.badge, item.title, item.summary];
              if (Array.isArray(item.bullets)) bag.push(item.bullets.join(' '));
              if (item.popup && Array.isArray(item.popup.sections)) {
                item.popup.sections.forEach(function (sec) {
                  bag.push(sec.title || '');
                  if (Array.isArray(sec.paragraphs)) bag.push(sec.paragraphs.join(' '));
                  if (Array.isArray(sec.bullets)) bag.push(sec.bullets.join(' '));
                  if (sec.thread) {
                    bag.push(sec.thread.network || '', sec.thread.channel || '', sec.thread.author || '', sec.thread.body || '');
                  }
                });
              }
              entries.push({
                title: item.title,
                meta: tabLabel + ' · ' + sub.label,
                text: bag.join(' '),
                tabKey: tabKey,
                subTabId: sub.id,
                cardId: item.popup ? item.id : null
              });
            });
          } else if (block.type === 'callout' || block.type === 'prose') {
            const textStr = Array.isArray(block.text)
              ? block.text.join(' ')
              : (block.text || '') + ' ' + (block.paragraphs || []).join(' ') + ' ' + (block.bullets || []).join(' ');
            entries.push({
              title: block.title || sub.label,
              meta: tabLabel + ' · ' + sub.label,
              text: (block.title || '') + ' ' + textStr,
              tabKey: tabKey,
              subTabId: sub.id,
              cardId: null
            });
            } else if (block.type === 'map-explorer') {
            (block.zones || []).forEach(function (z) {
              entries.push({
                title: z.title,
                meta: tabLabel + ' · ' + sub.label,
                text: [z.badge, z.title, z.subtitle, z.overview].join(' '),
                tabKey: tabKey,
                subTabId: sub.id,
                cardId: 'map:' + z.id
              });
              (z.spots || []).forEach(function (sp) {
                const spText = [sp.title, sp.tabLabel].concat(sp.paragraphs || [], sp.bullets || []).join(' ');
                entries.push({
                  title: sp.title + ' (' + z.title + ')',
                  meta: tabLabel + ' · ' + sub.label,
                  text: spText,
                  tabKey: tabKey,
                  subTabId: sub.id,
                  cardId: 'map:' + z.id + ':' + sp.id
                });
              });
            });
            } else if (block.type === 'calendar-almanac') {
            const erasText = (block.eras || []).map(function (er) {
              const safeMs = (er.milestones || []).filter(function (m) {
                return !m.requireUnlock || unlocked;
              });
              return JSON.stringify(er.navTitle) + ' ' + JSON.stringify(er.footerNote || '') + ' ' + JSON.stringify(safeMs);
            }).join(' ');
            entries.push({
              title: block.title || sub.label,
              meta: tabLabel + ' · ' + sub.label,
              text: (block.title || '') + ' ' + erasText,
              tabKey: tabKey,
              subTabId: sub.id,
              cardId: null
            });
            } else if (block.type === 'evolution' || block.type === 'ledger' || block.type === 'flashcards' || block.type === 'pill-inspector' || block.type === 'network-hub' || block.type === 'endings-showcase' || block.type === 'concentric-loops' || block.type === 'physics-lab' || block.type === 'species-codex' || block.type === 'symbiosis-dossier' || block.type === 'biome-layers' || block.type === 'branch-tree') {
            const itemsText = JSON.stringify(block.items || block.infraItems || block.nodes || '') + ' ' + JSON.stringify(block.thread || '') + ' ' + JSON.stringify(block.races || '') + ' ' + JSON.stringify(block.zombies || '') + ' ' + JSON.stringify(block.chapters || '') + ' ' + JSON.stringify(block.branches || '') + ' ' + JSON.stringify(block.layers || '');
            entries.push({
              title: block.title || sub.label,
              meta: tabLabel + ' · ' + sub.label,
              text: (block.title || '') + ' ' + itemsText,
              tabKey: tabKey,
              subTabId: sub.id,
              cardId: null
            });
          } else if (block.type === 'table') {
            const rowsText = (block.rows || []).map(function (r) { return r.join(' '); }).join(' ');
            entries.push({
              title: block.title || sub.label,
              meta: tabLabel + ' · Bảng tra cứu',
              text: (block.title || '') + ' ' + rowsText,
              tabKey: tabKey,
              subTabId: sub.id,
              cardId: null
            });
          }
        });
      });
    });

    return entries;
  }

  function handleSearch() {
    const query = el.searchInput.value.trim().toLowerCase().normalize('NFC');
    el.btnClearSearch.hidden = !query;

    if (query.length < 2) {
      el.searchResults.hidden = true;
      return;
    }

    const entries = collectSearchEntries();
    const matches = entries.filter(function (e) {
      return e.text.toLowerCase().normalize('NFC').includes(query);
    }).slice(0, 12);

    el.searchResults.innerHTML = '';

    if (!matches.length) {
      el.searchResults.innerHTML = '<div class="sr-empty">Không tìm thấy hồ sơ khớp từ khóa (｡•́︿•̀｡)</div>';
    } else {
      matches.forEach(function (m) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'search-result-item';
        btn.innerHTML =
          '<span class="sr-title">' + m.title.replace(/\*\*/g, '') + '</span>' +
          '<span class="sr-meta">' + m.meta + (m.cardId ? ' · Mở popup ↗' : '') + '</span>';
        btn.addEventListener('click', function () {
          el.searchResults.hidden = true;
          selectTab(m.tabKey, m.subTabId, m.cardId);
        });
        el.searchResults.appendChild(btn);
      });
    }

    el.searchResults.hidden = false;
  }

  function initParticles() {
    const canvas = el.canvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const dots = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    for (let i = 0; i < 30; i += 1) {
      dots.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + 0.4,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -Math.random() * 0.22 - 0.06,
        a: Math.random() * 0.4 + 0.1
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -10) { d.y = height + 10; d.x = Math.random() * width; }
        if (d.x < -10) d.x = width + 10;
        if (d.x > width + 10) d.x = -10;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        const isLight = window.NeuralTheme && window.NeuralTheme.isLight();
        ctx.fillStyle = (isLight ? 'rgba(62, 86, 126, ' : 'rgba(160, 226, 255, ') + d.a + ')';
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    draw();
  }

  if (el.btnMobileMenu) el.btnMobileMenu.addEventListener('click', openMobileSidebar);
  if (el.btnMobileFab) el.btnMobileFab.addEventListener('click', openMobileSidebar);
  if (el.sidebarBackdrop) el.sidebarBackdrop.addEventListener('click', closeMobileSidebar);
  el.switchOuro.addEventListener('click', function () { switchWorld('ouroboros'); });
  el.switchChro.addEventListener('click', function () { switchWorld('chronos'); });

  el.searchInput.addEventListener('input', handleSearch);
  el.searchInput.addEventListener('focus', function () {
    if (el.searchInput.value.trim().length >= 2) handleSearch();
  });
  el.btnClearSearch.addEventListener('click', function () {
    el.searchInput.value = '';
    el.btnClearSearch.hidden = true;
    el.searchResults.hidden = true;
  });

  document.addEventListener('click', function (event) {
    if (!el.searchBox.contains(event.target)) {
      el.searchResults.hidden = true;
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && el.sidebar.classList.contains('is-open')) {
      closeMobileSidebar();
    }
  });

  window.addEventListener('scroll', function () {
    el.btnScrollTop.hidden = window.scrollY < 280;
  });
  el.btnScrollTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('DOMContentLoaded', function () {
    let bootTriggered = false;

    function startBootSequence() {
      if (bootTriggered) return;
      bootTriggered = true;

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          el.body.classList.remove('is-preboot');
          el.body.classList.add('is-boot-anim');
          el.viewport.classList.add('is-initial-enter');
          applyThemeAndHeader(currentTab, true);
          decodeActiveTitle(1850, 760);
          setTimeout(function () {
            el.body.classList.remove('is-boot-anim');
          }, 2800);
        });
      });
    }

    try {
      initParticles();
      currentWorld = getInitialWorld();
      currentTab = 'core';
      updateWorldUI();
      renderSidebar();
      renderCurrentTab();

      const worldData = getWorldData(currentWorld);
      const section = worldData[currentTab];
      const def = TAB_DEFAULTS[currentTab];
      el.body.setAttribute('data-theme', (section && section.theme) || def.theme);
    } catch (err) {
      startBootSequence();
      return;
    }

    if (document.readyState === 'complete') {
      startBootSequence();
    } else {
      window.addEventListener('load', startBootSequence, { once: true });
      setTimeout(startBootSequence, 900);
    }
  });
})();