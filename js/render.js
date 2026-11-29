(function () {
  let modalItems = [];
  let modalIndex = 0;
  let modalFlipTimer = null;
  let modalOpenTimer = null;
  let modalCloseTimer = null;

  const modalEl = {
    overlay: document.getElementById('loreModal'),
    backdrop: document.getElementById('modalBackdrop'),
    panel: document.getElementById('modalPanel'),
    btnClose: document.getElementById('btnCloseModal'),
    btnDone: document.getElementById('btnModalDone'),
    btnPrev: document.getElementById('btnModalPrev'),
    btnNext: document.getElementById('btnModalNext'),
    navGroup: document.getElementById('modalNavGroup'),
    counter: document.getElementById('modalCounter'),
    badge: document.getElementById('modalBadge'),
    title: document.getElementById('modalTitle'),
    subtitle: document.getElementById('modalSubtitle'),
    body: document.getElementById('modalBody')
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatRichText(str) {
    let safe = escapeHtml(str);
    safe = safe.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    safe = safe.replace(/\*(.+?)\*/g, '<em>$1</em>');
    safe = safe.replace(/`(.+?)`/g, '<code>$1</code>');
    return safe;
  }

  function renderTableHtml(headers, rows) {
    let html = '<div class="table-wrap"><table class="vr-table"><thead><tr>';
    for (let i = 0; i < headers.length; i += 1) {
      html += '<th>' + formatRichText(headers[i]) + '</th>';
    }
    html += '</tr></thead><tbody>';
    for (let r = 0; r < rows.length; r += 1) {
      html += '<tr>';
      for (let c = 0; c < rows[r].length; c += 1) {
        html += '<td>' + formatRichText(rows[r][c]) + '</td>';
      }
      html += '</tr>';
    }
    html += '</tbody></table></div>';
    return html;
  }

  function renderCalloutHtml(block) {
    const tone = escapeHtml(block.tone || 'info');
    const lines = Array.isArray(block.text) ? block.text : [block.text];
    let bodyHtml = '';
    for (let i = 0; i < lines.length; i += 1) {
      bodyHtml += '<p class="callout-text">' + formatRichText(lines[i]) + '</p>';
    }
    return (
      '<div class="callout-box" data-tone="' + tone + '">' +
      (block.title ? '<p class="callout-title">' + formatRichText(block.title) + '</p>' : '') +
      bodyHtml +
      '</div>'
    );
  }

  function renderRepliesHtml(replies, isNested) {
    if (!Array.isArray(replies) || !replies.length) return '';
    let html = '';
    for (let i = 0; i < replies.length; i += 1) {
      const r = replies[i];
      html += '<div class="thread-reply"><div class="thread-reply-card">';
      html += '<div class="thread-author-row">';
      if (isNested) html += '<span class="thread-reply-arrow">↳</span>';
      html += '<span class="thread-author">' + formatRichText(r.author) + '</span>';
      if (r.badge) html += '<span class="thread-badge">' + formatRichText(r.badge) + '</span>';
      html += '</div>';
      html += '<p class="thread-body">' + formatRichText(r.body) + '</p>';
      html += '</div>';
      if (Array.isArray(r.children) && r.children.length) {
        html += '<div class="thread-reply-children">' + renderRepliesHtml(r.children, true) + '</div>';
      }
      html += '</div>';
    }
    return html;
  }

  function renderThreadHtml(thread) {
    let html = '<div class="thread-box">';
    html += '<div class="thread-topbar">';
    html += '<span class="thread-network">' + escapeHtml(thread.network || '') + '</span>';
    html += '<span class="thread-channel">◈ ' + escapeHtml(thread.channelLabel || 'Kênh:') + ' ' + escapeHtml(thread.channel || '') + '</span>';
    html += '</div>';
    html += '<div class="thread-root">';
    html += '<div class="thread-author-row">';
    html += '<span class="thread-author">' + formatRichText(thread.author) + '</span>';
    if (thread.badge) html += '<span class="thread-badge">' + formatRichText(thread.badge) + '</span>';
    if (thread.time) html += '<span class="thread-time">• ' + formatRichText(thread.time) + '</span>';
    html += '</div>';
    html += '<p class="thread-body">' + formatRichText(thread.body) + '</p>';
    if (thread.stats) html += '<p class="thread-stats">' + formatRichText(thread.stats) + '</p>';
    html += '</div>';
    if (Array.isArray(thread.replies) && thread.replies.length) {
      html += '<div class="thread-replies">' + renderRepliesHtml(thread.replies, false) + '</div>';
    }
    html += '</div>';
    return html;
  }

  function renderBlocksInto(target, blocks) {
    target.innerHTML = '';
    if (!Array.isArray(blocks) || !blocks.length) {
      target.innerHTML = '<p class="modal-p">Nội dung đang được cập nhật... (｡･ω･)ﾉﾞ</p>';
      return;
    }

    let cardOrder = 0;

    blocks.forEach(function (block, blockIdx) {
      const wrapper = document.createElement('section');
      wrapper.className = 'block-section';
      wrapper.style.setProperty('--block-i', blockIdx);

      if (block.type === 'callout') {
        wrapper.innerHTML = renderCalloutHtml(block);
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'prose') {
        let html = '';
        if (block.title) {
          html += '<div class="block-header"><h3 class="block-title">' + formatRichText(block.title) + '</h3></div>';
        }
        html += '<div class="prose-box">';
        if (Array.isArray(block.paragraphs)) {
          block.paragraphs.forEach(function (p) {
            html += '<p>' + formatRichText(p) + '</p>';
          });
        }
        if (Array.isArray(block.bullets)) {
          html += '<ul class="modal-list">';
          block.bullets.forEach(function (b) {
            html += '<li>' + formatRichText(b) + '</li>';
          });
          html += '</ul>';
        }
        html += '</div>';
        wrapper.innerHTML = html;
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'table') {
        let html = '';
        if (block.title) {
          html +=
            '<div class="block-header">' +
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '') +
            '</div>';
        }
        html += renderTableHtml(block.headers || [], block.rows || []);
        wrapper.innerHTML = html;
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'evolution') {
        let html = '';
        if (block.title) {
          html +=
            '<div class="block-header">' +
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '') +
            '</div>';
        }
        html += '<div class="evo-list">';
        (block.items || []).forEach(function (row) {
          html += '<div class="evo-strip">';
          html +=
            '<div class="evo-head">' +
            '<span class="evo-coord">' + formatRichText(row.coord) + '</span>' +
            '<span class="evo-pos">' + escapeHtml(row.position || '') + '</span>' +
            '</div>';
          html += '<div class="evo-stages">';
          (row.stages || []).forEach(function (st, sIdx) {
            if (sIdx > 0) html += '<span class="evo-arrow" aria-hidden="true">▸</span>';
            html +=
              '<div class="evo-stage" data-era="' + escapeHtml(st.era || '') + '">' +
              '<span class="evo-stage-label">' + escapeHtml(st.label || '') + '</span>' +
              '<p class="evo-stage-text">' + formatRichText(st.text) + '</p>' +
              '</div>';
          });
          html += '</div></div>';
        });
        html += '</div>';
        wrapper.innerHTML = html;
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'ledger') {
        let html = '';
        if (block.title) {
          html +=
            '<div class="block-header">' +
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '') +
            '</div>';
        }
        html += '<div class="ledger-grid">';
        (block.items || []).forEach(function (entry) {
          html +=
            '<div class="ledger-card" data-tier="' + escapeHtml(entry.tier || 'bottom') + '">' +
            '<div class="ledger-top">' +
            '<span class="ledger-badge">' + escapeHtml(entry.badge || '') + '</span>' +
            '<span class="ledger-price">' + escapeHtml(entry.price || '') + '</span>' +
            '</div>' +
            '<p class="ledger-name">' + formatRichText(entry.item) + '</p>' +
            (entry.note ? '<p class="ledger-note">' + formatRichText(entry.note) + '</p>' : '') +
            '</div>';
        });
        html += '</div>';
        wrapper.innerHTML = html;
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'flashcards') {
        const header = document.createElement('div');
        header.className = 'block-header';
        header.innerHTML =
          '<h3 class="block-title">' + formatRichText(block.title || '') + '</h3>' +
          '<div class="fc-toolbar">' +
          (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '') +
          '<button type="button" class="fc-flip-all-btn">↻ Lật tất cả</button>' +
          '</div>';
        wrapper.appendChild(header);

        const grid = document.createElement('div');
        grid.className = 'flashcards-grid';
        const cardBtns = [];

        (block.items || []).forEach(function (fc) {
          const card = document.createElement('button');
          card.type = 'button';
          card.className = 'flashcard';
          card.setAttribute('data-tone', fc.tone || 'tier1');
          card.setAttribute('aria-pressed', 'false');
          card.innerHTML =
            '<div class="flashcard-inner">' +
            '<div class="flashcard-front">' +
            '<span class="fc-level">' + escapeHtml(fc.level || '') + '</span>' +
            '<div class="fc-core-orb" aria-hidden="true">' + escapeHtml(fc.symbol || '◇') + '</div>' +
            '<div><h4 class="fc-name">' + formatRichText(fc.name) + '</h4>' +
            '<p class="fc-tagline">' + formatRichText(fc.tagline || '') + '</p></div>' +
            '<span class="fc-flip-hint">↻ Chạm để lật thẻ</span>' +
            '</div>' +
            '<div class="flashcard-back">' +
            '<div class="fc-back-head">' +
            '<span class="fc-back-title">' + escapeHtml(fc.level) + ' · ' + formatRichText(fc.name) + '</span>' +
            '<span class="fc-flip-hint">↺ Lật lại</span>' +
            '</div>' +
            '<div class="fc-back-block"><span class="fc-back-label">HÌNH THÁI VẬT LÝ</span>' +
            '<p class="fc-back-text">' + formatRichText(fc.morphology) + '</p></div>' +
            '<div class="fc-back-block"><span class="fc-back-label">THANG GIÁ TRỊ & QUY ĐỔI</span>' +
            '<p class="fc-back-text">' + formatRichText(fc.value) + '</p></div>' +
            '</div>' +
            '</div>';

          card.addEventListener('click', function () {
            const flipped = card.classList.toggle('is-flipped');
            card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
          });

          cardBtns.push(card);
          grid.appendChild(card);
        });

        const flipAllBtn = header.querySelector('.fc-flip-all-btn');
        let allFlipped = false;
        flipAllBtn.addEventListener('click', function () {
          allFlipped = !allFlipped;
          cardBtns.forEach(function (c) {
            c.classList.toggle('is-flipped', allFlipped);
            c.setAttribute('aria-pressed', allFlipped ? 'true' : 'false');
          });
          flipAllBtn.textContent = allFlipped ? '↺ Úp tất cả' : '↻ Lật tất cả';
        });

        wrapper.appendChild(grid);
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'cards') {
        const items = block.items || [];
        const hasPopups = items.some(function (it) { return Boolean(it.popup); });
        const header = document.createElement('div');
        header.className = 'block-header';
        header.innerHTML =
          (block.title ? '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' : '') +
          '<span class="block-hint">' +
          escapeHtml(block.hint || (hasPopups ? 'Nhấn vào thẻ để mở hồ sơ chi tiết ↗' : '')) +
          '</span>';
        if (block.title || hasPopups) wrapper.appendChild(header);

        const grid = document.createElement('div');
        grid.className = 'cards-grid';

        const popupGroup = items.filter(function (it) { return Boolean(it.popup); });

        items.forEach(function (item) {
          const isInteractive = Boolean(item.popup);
          const card = document.createElement(isInteractive ? 'button' : 'article');
          if (isInteractive) card.type = 'button';
          card.className = 'lore-card' + (isInteractive ? ' is-clickable' : '');
          card.style.setProperty('--card-i', cardOrder);
          cardOrder += 1;

          let cardHtml =
            '<div class="lc-top">' +
            (item.badge ? '<span class="lc-badge">' + escapeHtml(item.badge) + '</span>' : '') +
            '<h4 class="lc-title">' + formatRichText(item.title) + '</h4>' +
            (item.summary ? '<p class="lc-summary">' + formatRichText(item.summary) + '</p>' : '');

          if (!isInteractive && Array.isArray(item.bullets)) {
            cardHtml += '<ul class="modal-list" style="margin-top:0.45rem">';
            item.bullets.forEach(function (b) {
              cardHtml += '<li>' + formatRichText(b) + '</li>';
            });
            cardHtml += '</ul>';
          }

          cardHtml += '</div>';

          if (isInteractive || item.kaomoji) {
            cardHtml +=
              '<div class="lc-footer">' +
              '<span>' + escapeHtml(item.kaomoji || '') + '</span>' +
              (isInteractive ? '<span class="lc-action">Mở hồ sơ ✦</span>' : '') +
              '</div>';
          }

          card.innerHTML = cardHtml;

          if (isInteractive) {
            card.addEventListener('click', function () {
              const idx = popupGroup.indexOf(item);
              openCardModal(popupGroup, idx >= 0 ? idx : 0);
            });
          }

          grid.appendChild(card);
        });

        wrapper.appendChild(grid);
        target.appendChild(wrapper);
      }
    });
  }

  function clearModalFlipClasses() {
    if (!modalEl.panel) return;
    modalEl.panel.classList.remove(
      'is-opening',
      'is-flip-out-next',
      'is-flip-out-prev',
      'is-flip-in-next',
      'is-flip-in-prev'
    );
  }

  function renderModalContent() {
    const item = modalItems[modalIndex];
    if (!item || !item.popup) return;

    modalEl.badge.textContent = item.badge || 'HỒ SƠ CHI TIẾT';
    modalEl.title.innerHTML = formatRichText(item.title);
    modalEl.subtitle.innerHTML = item.popup.subtitle ? formatRichText(item.popup.subtitle) : '';
    modalEl.subtitle.hidden = !item.popup.subtitle;

    let bodyHtml = '';
    const sections = item.popup.sections || [];
    sections.forEach(function (sec, idx) {
      bodyHtml += '<div class="modal-section" style="--msec-i:' + idx + '">';
      if (sec.title) {
        bodyHtml += '<h4 class="modal-section-title">' + formatRichText(sec.title) + '</h4>';
      }
      if (Array.isArray(sec.paragraphs)) {
        sec.paragraphs.forEach(function (p) {
          bodyHtml += '<p class="modal-p">' + formatRichText(p) + '</p>';
        });
      }
      if (Array.isArray(sec.bullets)) {
        bodyHtml += '<ul class="modal-list">';
        sec.bullets.forEach(function (b) {
          bodyHtml += '<li>' + formatRichText(b) + '</li>';
        });
        bodyHtml += '</ul>';
      }
      if (sec.callout) {
        bodyHtml += renderCalloutHtml(sec.callout);
      }
      if (sec.table) {
        bodyHtml += renderTableHtml(sec.table.headers || [], sec.table.rows || []);
      }
      if (sec.thread) {
        bodyHtml += renderThreadHtml(sec.thread);
      }
      bodyHtml += '</div>';
    });

    modalEl.body.innerHTML = bodyHtml;
    modalEl.body.scrollTop = 0;

    if (modalItems.length > 1) {
      modalEl.navGroup.hidden = false;
      modalEl.counter.textContent = (modalIndex + 1) + ' / ' + modalItems.length;
      modalEl.btnPrev.disabled = modalIndex === 0;
      modalEl.btnNext.disabled = modalIndex === modalItems.length - 1;
    } else {
      modalEl.navGroup.hidden = true;
    }
  }

  function openCardModal(items, index) {
    clearTimeout(modalFlipTimer);
    clearTimeout(modalOpenTimer);
    clearTimeout(modalCloseTimer);

    modalItems = items;
    modalIndex = index || 0;
    modalEl.overlay.classList.remove('is-closing');
    clearModalFlipClasses();

    renderModalContent();
    modalEl.overlay.hidden = false;
    document.body.style.overflow = 'hidden';

    void modalEl.panel.offsetWidth;
    modalEl.panel.classList.add('is-opening');
    modalOpenTimer = setTimeout(function () {
      modalEl.panel.classList.remove('is-opening');
    }, 650);
  }

  function flipModal(delta) {
    const nextIndex = modalIndex + delta;
    if (nextIndex < 0 || nextIndex >= modalItems.length) return;

    const dir = delta > 0 ? 'next' : 'prev';
    modalIndex = nextIndex;

    clearTimeout(modalFlipTimer);
    clearTimeout(modalOpenTimer);
    clearModalFlipClasses();

    void modalEl.panel.offsetWidth;
    modalEl.panel.classList.add('is-flip-out-' + dir);

    modalFlipTimer = setTimeout(function () {
      renderModalContent();
      modalEl.panel.classList.remove('is-flip-out-' + dir);
      void modalEl.panel.offsetWidth;
      modalEl.panel.classList.add('is-flip-in-' + dir);

      modalFlipTimer = setTimeout(function () {
        modalEl.panel.classList.remove('is-flip-in-' + dir);
      }, 450);
    }, 160);
  }

  function closeModal() {
    if (modalEl.overlay.hidden || modalEl.overlay.classList.contains('is-closing')) return;

    clearTimeout(modalFlipTimer);
    clearTimeout(modalOpenTimer);
    clearTimeout(modalCloseTimer);
    clearModalFlipClasses();

    modalEl.overlay.classList.add('is-closing');
    modalCloseTimer = setTimeout(function () {
      modalEl.overlay.hidden = true;
      modalEl.overlay.classList.remove('is-closing');
      document.body.style.overflow = '';
    }, 240);
  }

  function renderSection(container, sectionData, options) {
    container.innerHTML = '';

    if (!sectionData) {
      container.innerHTML =
        '<div class="lock-gate">' +
        '<p class="lock-status">DATA NOT FOUND</p>' +
        '<p class="lock-hint">Chưa nạp tệp dữ liệu cho mục này. (｡･ω･)ﾉﾞ</p>' +
        '</div>';
      return;
    }

    let topHtml = '';

    if (sectionData.id === 'classified' && options.isClassifiedUnlocked) {
      topHtml +=
        '<div class="unlock-bar">' +
        '<span class="frame-theme-tag">◈ ĐÃ GIẢI MÃ GIAO THỨC NHÂN QUẢ (✧ω✧)</span>' +
        '<button type="button" class="relock-btn" id="btnRelockArchive">🔒 Khóa lại hồ sơ</button>' +
        '</div>';
    }

    topHtml += '<header class="section-head">';
    topHtml +=
      '<div class="section-title-row">' +
      '<h1 class="section-title"><span class="section-icon">' + escapeHtml(sectionData.icon || '❖') + '</span>' +
      '<span>' + formatRichText(sectionData.title) + '</span></h1>' +
      '</div>';

    if (sectionData.subtitle) {
      topHtml += '<p class="section-subtitle">' + formatRichText(sectionData.subtitle) + '</p>';
    }

    if (Array.isArray(sectionData.metaChips) && sectionData.metaChips.length) {
      topHtml += '<div class="meta-chips">';
      sectionData.metaChips.forEach(function (chip) {
        topHtml +=
          '<span class="meta-chip"><span class="mc-label">' + escapeHtml(chip.label) + ':</span>' +
          '<span class="mc-val">' + formatRichText(chip.value) + '</span></span>';
      });
      topHtml += '</div>';
    }

    if (sectionData.bannerQuote) {
      topHtml += '<div class="banner-quote">' + formatRichText(sectionData.bannerQuote) + '</div>';
    }
    topHtml += '</header>';

    const subTabs = sectionData.subTabs || [];
    let activeSub = subTabs.find(function (s) { return s.id === options.activeSubTabId; }) || subTabs[0];

    if (subTabs.length > 1) {
      topHtml += '<div class="subtabs-bar" role="tablist">';
      subTabs.forEach(function (st) {
        const activeClass = st.id === activeSub.id ? ' is-active' : '';
        topHtml +=
          '<button type="button" class="subtab-btn' + activeClass + '" data-subtab="' + escapeHtml(st.id) + '">' +
          escapeHtml(st.label) +
          '</button>';
      });
      topHtml += '</div>';
    }

    topHtml += '<div class="subtab-panel" id="subtabPanel"></div>';
    container.innerHTML = topHtml;

    const btnRelock = document.getElementById('btnRelockArchive');
    if (btnRelock && typeof options.onRelock === 'function') {
      btnRelock.addEventListener('click', options.onRelock);
    }

    const panel = document.getElementById('subtabPanel');
    if (activeSub) {
      renderBlocksInto(panel, activeSub.blocks || []);
    }

    const tabBtns = container.querySelectorAll('.subtab-btn');
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const nextId = btn.getAttribute('data-subtab');
        if (activeSub && nextId === activeSub.id) return;
        const nextSub = subTabs.find(function (s) { return s.id === nextId; });
        if (!nextSub) return;

        activeSub = nextSub;
        tabBtns.forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-subtab') === nextId);
        });

        panel.classList.remove('is-entering');
        panel.classList.add('is-leaving');
        setTimeout(function () {
          renderBlocksInto(panel, nextSub.blocks || []);
          panel.classList.remove('is-leaving');
          void panel.offsetWidth;
          panel.classList.add('is-entering');
          if (typeof options.onSubTabChange === 'function') {
            options.onSubTabChange(nextId);
          }
        }, 180);
      });
    });
  }

  function openCardById(sectionData, subTabId, cardId) {
    if (!sectionData || !Array.isArray(sectionData.subTabs)) return;
    const sub = sectionData.subTabs.find(function (s) { return s.id === subTabId; });
    if (!sub || !Array.isArray(sub.blocks)) return;

    for (let i = 0; i < sub.blocks.length; i += 1) {
      const block = sub.blocks[i];
      if (block.type === 'cards' && Array.isArray(block.items)) {
        const popupGroup = block.items.filter(function (it) { return Boolean(it.popup); });
        const idx = popupGroup.findIndex(function (it) { return it.id === cardId; });
        if (idx >= 0) {
          openCardModal(popupGroup, idx);
          return;
        }
      }
    }
  }

  const DECODE_GLYPHS = '◈✦❖·01·01';
  const decodeTasks = new WeakMap();

  function scrambleDecode(node, finalText, duration, delay) {
    if (!node) return;
    const prev = decodeTasks.get(node);
    if (prev) {
      if (prev.timer) clearTimeout(prev.timer);
      if (prev.raf) cancelAnimationFrame(prev.raf);
    }

    const text = String(finalText || '');
    const chars = Array.from(text);
    if (!chars.length) return;

    const task = { timer: null, raf: null };
    decodeTasks.set(node, task);

    const dur = duration || 650;
    const waitMs = delay || 0;
    const lockTarget = node.closest ? (node.closest('h1') || node) : node;

    function begin() {
      node.textContent = text;
      const lockedHeight = lockTarget.getBoundingClientRect().height;
      if (lockedHeight > 0) {
        lockTarget.style.minHeight = lockedHeight + 'px';
      }

      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / dur, 1);
        const revealed = Math.floor(progress * chars.length);
        let out = '';

        for (let i = 0; i < chars.length; i += 1) {
          const ch = chars[i];
          if (i < revealed || ch === ' ' || ch === '—' || ch === ':') {
            out += ch;
          } else {
            out += DECODE_GLYPHS[(i + Math.floor(now / 50)) % DECODE_GLYPHS.length];
          }
        }

        node.textContent = out;
        if (progress < 1) {
          task.raf = requestAnimationFrame(tick);
        } else {
          node.textContent = text;
          lockTarget.style.minHeight = '';
          decodeTasks.delete(node);
        }
      }

      task.raf = requestAnimationFrame(tick);
    }

    if (waitMs > 0) {
      task.timer = setTimeout(begin, waitMs);
    } else {
      begin();
    }
  }

  modalEl.btnClose.addEventListener('click', closeModal);
  modalEl.btnDone.addEventListener('click', closeModal);
  modalEl.backdrop.addEventListener('click', closeModal);
  modalEl.btnPrev.addEventListener('click', function () { flipModal(-1); });
  modalEl.btnNext.addEventListener('click', function () { flipModal(1); });

  document.addEventListener('keydown', function (event) {
    if (modalEl.overlay.hidden) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') flipModal(-1);
    if (event.key === 'ArrowRight') flipModal(1);
  });

  window.ArchiveRender = {
    renderSection: renderSection,
    openCardModal: openCardModal,
    openCardById: openCardById,
    closeModal: closeModal,
    scrambleDecode: scrambleDecode
  };
})();