(function () {
  const TEXT = {
    status: 'ᶻ 𝗓 𐰁 Đang kết nối vào Hệ thống Lưu trữ Hồ sơ Kỷ nguyên...',
    welcome: 'Chào mừng người kết nối đã bước vào kho lưu trữ thực tế ảo. ٩(ˊᗜˋ )و',
    lead: 'Hệ thống hiện lưu hành 2 giao thức trải nghiệm riêng biệt trên cùng một bản đồ:',
    ouroName: 'Ouroboros',
    ouroDesc: ' - Hành trình tìm kiếm manh mối giải mã cốt truyện ẩn trong 30 ngày sinh tử.',
    chroName: 'Chronos',
    chroDesc: ' - Thế giới mở sandbox thuần túy, tự do sinh tồn và khám phá.'
  };

  const LOADING_MESSAGES = {
    ouroboros: {
      title: 'Ouroboros',
      symbol: '◈',
      steps: [
        { at: 0, text: 'Đang khởi chạy giao thức vòng lặp... ᶻ 𝗓 𐰁' },
        { at: 32, text: 'Đồng bộ lưu vực 25km & đồng hồ 30 ngày... ( •̀ ω •́ )✧' },
        { at: 68, text: 'Kiểm tra niêm phong Cổng Lưu Trữ Tối Cao... ◈' },
        { at: 95, text: 'Kết nối hoàn tất. Chúc sống sót qua Ngày Số 0. (✧ω✧)' }
      ]
    },
    chronos: {
      title: 'Chronos',
      symbol: '❖',
      steps: [
        { at: 0, text: 'Đang kết nối Khoang Thần Kinh Toàn Phần... (｡･ω･)ﾉﾞ' },
        { at: 32, text: 'Kết xuất lưu vực địa lý 25km ở mật độ tối đa... ❖' },
        { at: 68, text: 'Mở khóa trục thời gian tuyến tính 1.200 năm... (ﾉ´ヮ`)ﾉ*: ･ﾟ' },
        { at: 95, text: 'Đồng bộ hoàn tất. Tự do khám phá nhé! ٩(ˊᗜˋ )و' }
      ]
    }
  };

  const el = {
    coverHero: document.getElementById('coverHero'),
    coverFooter: document.getElementById('coverFooter'),
    vrPanel: document.getElementById('vrPanel'),
    vrStage: document.getElementById('vrStage'),
    panelMood: document.getElementById('panelMood'),
    btnSkip: document.getElementById('btnSkip'),
    lineStatus: document.getElementById('lineStatus'),
    lineWelcome: document.getElementById('lineWelcome'),
    lineLead: document.getElementById('lineLead'),
    itemOuro: document.getElementById('itemOuroboros'),
    itemChro: document.getElementById('itemChronos'),
    btnOuro: document.getElementById('btnOuroboros'),
    btnChro: document.getElementById('btnChronos'),
    prefixOuro: document.getElementById('prefixOuroboros'),
    prefixChro: document.getElementById('prefixChronos'),
    nameOuro: document.getElementById('nameOuroboros'),
    nameChro: document.getElementById('nameChronos'),
    descOuro: document.getElementById('descOuroboros'),
    descChro: document.getElementById('descChronos'),
    btnChoose: document.getElementById('btnChooseMode'),
    btnReplay: document.getElementById('btnReplay'),
    loadingStage: document.getElementById('loadingStage'),
    loadingSymbol: document.getElementById('loadingSymbol'),
    loadingTitle: document.getElementById('loadingTitle'),
    loadingStatus: document.getElementById('loadingStatus'),
    loadingBarFill: document.getElementById('loadingBarFill'),
    loadingPercent: document.getElementById('loadingPercent'),
    loadingFallback: document.getElementById('loadingFallback'),
    fallbackNote: document.getElementById('fallbackNote'),
    btnBack: document.getElementById('btnBackFromLoading'),
    canvas: document.getElementById('particleCanvas')
  };

  let runId = 0;
  let state = 'intro';

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function typeText(targetEl, text, speed, token, floating) {
    return new Promise((resolve) => {
      const chars = Array.from(text);
      let index = 0;
      let wordWrap = null;

      function step() {
        if (token !== runId) {
          resolve(false);
          return;
        }
        if (index >= chars.length) {
          resolve(true);
          return;
        }

        const ch = chars[index];
        if (ch === ' ') {
          wordWrap = null;
          targetEl.appendChild(document.createTextNode(' '));
        } else {
          if (!wordWrap) {
            wordWrap = document.createElement('span');
            wordWrap.className = 'word-nowrap';
            targetEl.appendChild(wordWrap);
          }
          const outer = document.createElement('span');
          outer.className = 'char-in';
          if (floating) {
            const floatSpan = document.createElement('span');
            floatSpan.className = 'char-float';
            floatSpan.style.setProperty('--i', index);
            floatSpan.textContent = ch;
            outer.appendChild(floatSpan);
          } else {
            outer.textContent = ch;
          }
          wordWrap.appendChild(outer);
        }

        index += 1;
        const delay = ch === ' ' ? speed * 0.65 : speed;
        setTimeout(step, delay);
      }

      step();
    });
  }

  function fillFloatingText(targetEl, text) {
    targetEl.textContent = '';
    const chars = Array.from(text);
    let wordWrap = null;
    for (let i = 0; i < chars.length; i += 1) {
      const ch = chars[i];
      if (ch === ' ') {
        wordWrap = null;
        targetEl.appendChild(document.createTextNode(' '));
      } else {
        if (!wordWrap) {
          wordWrap = document.createElement('span');
          wordWrap.className = 'word-nowrap';
          targetEl.appendChild(wordWrap);
        }
        const floatSpan = document.createElement('span');
        floatSpan.className = 'char-float';
        floatSpan.style.setProperty('--i', i);
        floatSpan.textContent = ch;
        wordWrap.appendChild(floatSpan);
      }
    }
  }

  function resetAllContent() {
    el.vrStage.style.minHeight = '';
    el.coverHero.classList.remove('is-exiting');
    if (el.coverFooter) el.coverFooter.classList.remove('is-exiting');
    el.vrPanel.classList.remove(
      'is-dissolving',
      'is-choosing',
      'is-settled',
      'is-loading',
      'is-exiting'
    );
    el.vrPanel.removeAttribute('data-selected');
    el.panelMood.textContent = '(ㅅ´˘`) connecting';

    [el.lineStatus, el.lineWelcome, el.lineLead].forEach((line) => {
      line.classList.remove('is-typing');
      line.querySelector('.typed-target').textContent = '';
    });

    [el.itemOuro, el.itemChro].forEach((item) => item.classList.remove('is-typing'));
    [el.prefixOuro, el.prefixChro].forEach((p) => p.classList.remove('is-visible'));

    [el.nameOuro, el.nameChro, el.descOuro, el.descChro].forEach((node) => {
      node.textContent = '';
      node.classList.remove('has-gradient');
      node.style.transition = '';
      node.style.transform = '';
      node.style.transformOrigin = '';
    });

    el.btnOuro.tabIndex = -1;
    el.btnChro.tabIndex = -1;
    el.btnChoose.hidden = false;
    el.btnChoose.classList.remove('is-visible');
    el.btnReplay.hidden = true;
    el.btnSkip.classList.remove('is-hidden');
    el.loadingFallback.hidden = true;
    el.loadingStage.setAttribute('aria-hidden', 'true');
  }

  async function playIntro() {
    runId += 1;
    const token = runId;
    state = 'intro';
    resetAllContent();

    await wait(550);
    if (token !== runId) return;

    el.lineStatus.classList.add('is-typing');
    if (!(await typeText(el.lineStatus.querySelector('.typed-target'), TEXT.status, 28, token, true))) return;
    el.lineStatus.classList.remove('is-typing');
    await wait(380);
    if (token !== runId) return;

    el.lineWelcome.classList.add('is-typing');
    if (!(await typeText(el.lineWelcome.querySelector('.typed-target'), TEXT.welcome, 26, token, false))) return;
    el.lineWelcome.classList.remove('is-typing');
    await wait(280);
    if (token !== runId) return;

    el.lineLead.classList.add('is-typing');
    if (!(await typeText(el.lineLead.querySelector('.typed-target'), TEXT.lead, 24, token, false))) return;
    el.lineLead.classList.remove('is-typing');
    await wait(260);
    if (token !== runId) return;

    el.itemOuro.classList.add('is-typing');
    el.prefixOuro.classList.add('is-visible');
    if (!(await typeText(el.nameOuro, TEXT.ouroName, 34, token, false))) return;
    el.nameOuro.textContent = TEXT.ouroName;
    el.nameOuro.classList.add('has-gradient');
    if (!(await typeText(el.descOuro, TEXT.ouroDesc, 21, token, false))) return;
    el.itemOuro.classList.remove('is-typing');
    await wait(240);
    if (token !== runId) return;

    el.itemChro.classList.add('is-typing');
    el.prefixChro.classList.add('is-visible');
    if (!(await typeText(el.nameChro, TEXT.chroName, 34, token, false))) return;
    el.nameChro.textContent = TEXT.chroName;
    el.nameChro.classList.add('has-gradient');
    if (!(await typeText(el.descChro, TEXT.chroDesc, 21, token, false))) return;
    el.itemChro.classList.remove('is-typing');

    finishIntro();
  }

  function finishIntro() {
    state = 'ready';
    el.panelMood.textContent = 'ദ്ദിˉ͈̀꒳ˉ͈́ )✧ ready';
    el.btnSkip.classList.add('is-hidden');
    el.btnChoose.classList.add('is-visible');
  }

  function skipIntro() {
    if (state !== 'intro') return;
    runId += 1;

    [el.lineStatus, el.lineWelcome, el.lineLead, el.itemOuro, el.itemChro].forEach((n) =>
      n.classList.remove('is-typing')
    );

    fillFloatingText(el.lineStatus.querySelector('.typed-target'), TEXT.status);
    el.lineWelcome.querySelector('.typed-target').textContent = TEXT.welcome;
    el.lineLead.querySelector('.typed-target').textContent = TEXT.lead;

    el.prefixOuro.classList.add('is-visible');
    el.nameOuro.textContent = TEXT.ouroName;
    el.nameOuro.classList.add('has-gradient');
    el.descOuro.textContent = TEXT.ouroDesc;

    el.prefixChro.classList.add('is-visible');
    el.nameChro.textContent = TEXT.chroName;
    el.nameChro.classList.add('has-gradient');
    el.descChro.textContent = TEXT.chroDesc;

    finishIntro();
  }

  async function enterChooseMode() {
    if (state !== 'ready') return;
    state = 'choosing';
    const token = ++runId;

    el.vrStage.style.minHeight = el.vrStage.offsetHeight + 'px';
    el.btnChoose.classList.remove('is-visible');
    el.vrPanel.classList.add('is-dissolving');
    el.panelMood.textContent = '( •̀ ω •́ )✧ select';

    await wait(440);
    if (token !== runId) return;

    const firstOuro = el.nameOuro.getBoundingClientRect();
    const firstChro = el.nameChro.getBoundingClientRect();

    el.btnChoose.hidden = true;
    el.vrPanel.classList.remove('is-dissolving');
    el.vrPanel.classList.add('is-choosing');

    const lastOuro = el.nameOuro.getBoundingClientRect();
    const lastChro = el.nameChro.getBoundingClientRect();

    applyInvert(el.nameOuro, firstOuro, lastOuro);
    applyInvert(el.nameChro, firstChro, lastChro);

    el.vrPanel.getBoundingClientRect();

    requestAnimationFrame(() => {
      playFlip(el.nameOuro);
      playFlip(el.nameChro);
    });

    await wait(420);
    if (token !== runId) return;

    el.vrPanel.classList.add('is-settled');
    el.btnOuro.tabIndex = 0;
    el.btnChro.tabIndex = 0;
    el.btnReplay.hidden = false;
    await wait(480);
    if (token === runId && state === 'choosing') {
      el.vrStage.style.minHeight = '';
    }
  }

  function applyInvert(node, firstRect, lastRect) {
    const dx = firstRect.left - lastRect.left;
    const dy = firstRect.top - lastRect.top;
    const scale = firstRect.height / Math.max(lastRect.height, 1);

    node.style.transition = 'none';
    node.style.transformOrigin = 'top left';
    node.style.transform = 'translate(' + dx + 'px, ' + dy + 'px) scale(' + scale + ')';
  }

  function playFlip(node) {
    node.style.transition = 'transform 0.85s var(--ease-lyric), filter 0.35s ease';
    node.style.transform = 'translate(0px, 0px) scale(1)';
  }

  async function selectProtocol(mode) {
    if (state !== 'choosing') return;
    state = 'loading';
    const token = ++runId;
    const config = LOADING_MESSAGES[mode];

    el.btnReplay.hidden = true;
    el.panelMood.textContent = '✧ syncing...';
    el.vrPanel.setAttribute('data-selected', mode);
    el.vrPanel.classList.add('is-loading');
    el.loadingStage.setAttribute('aria-hidden', 'false');

    el.loadingTitle.textContent = config.title;
    el.loadingSymbol.textContent = config.symbol;
    el.loadingBarFill.style.width = '0%';
    el.loadingPercent.textContent = '0%';
    el.loadingStatus.textContent = config.steps[0].text;
    el.loadingFallback.hidden = true;

    const duration = 2200;
    const startTime = performance.now();

    function animateProgress(now) {
      if (token !== runId) return;
      const raw = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - raw, 2.2);
      const pct = Math.round(eased * 100);

      el.loadingBarFill.style.width = pct + '%';
      el.loadingPercent.textContent = pct + '%';

      for (let i = config.steps.length - 1; i >= 0; i -= 1) {
        if (pct >= config.steps[i].at) {
          if (el.loadingStatus.textContent !== config.steps[i].text) {
            el.loadingStatus.textContent = config.steps[i].text;
          }
          break;
        }
      }

      if (raw < 1) {
        requestAnimationFrame(animateProgress);
      } else {
        completeSync(mode, token);
      }
    }

    await wait(300);
    if (token !== runId) return;
    requestAnimationFrame(animateProgress);
  }

  async function completeSync(mode, token) {
    await wait(240);
    if (token !== runId) return;

    el.panelMood.textContent = '(✧ω✧) synced';
    el.coverHero.classList.add('is-exiting');
    if (el.coverFooter) el.coverFooter.classList.add('is-exiting');
    el.vrPanel.classList.add('is-exiting');

    await wait(340);
    if (token !== runId) return;
    window.location.href = 'main.html?world=' + encodeURIComponent(mode);
  }

  function backToChoose() {
    if (state !== 'loading') return;
    runId += 1;
    state = 'choosing';
    el.panelMood.textContent = '( •̀ ω •́ )✧ select';
    el.coverHero.classList.remove('is-exiting');
    if (el.coverFooter) el.coverFooter.classList.remove('is-exiting');
    el.vrPanel.classList.remove('is-loading', 'is-exiting');
    el.vrPanel.removeAttribute('data-selected');
    el.loadingStage.setAttribute('aria-hidden', 'true');
    el.loadingFallback.hidden = true;
    el.btnReplay.hidden = false;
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

    for (let i = 0; i < 34; i += 1) {
      dots.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.6 + 0.5,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -Math.random() * 0.25 - 0.08,
        a: Math.random() * 0.45 + 0.12
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.y < -10) {
          d.y = height + 10;
          d.x = Math.random() * width;
        }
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

  el.btnSkip.addEventListener('click', skipIntro);
  el.btnChoose.addEventListener('click', enterChooseMode);
  el.btnReplay.addEventListener('click', playIntro);
  el.itemOuro.addEventListener('click', () => selectProtocol('ouroboros'));
  el.itemChro.addEventListener('click', () => selectProtocol('chronos'));
  el.btnBack.addEventListener('click', backToChoose);

  window.addEventListener('DOMContentLoaded', () => {
    initParticles();
    requestAnimationFrame(() => {
      el.coverHero.classList.add('is-booted');
      el.vrPanel.classList.add('is-booted');
    });
    playIntro();
  });
})();