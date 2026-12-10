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

  function getBranchCoreSvg(branch) {
    if (branch === 'nurture') {
      return (
        '<svg class="sym-core-svg" viewBox="0 0 56 56" fill="none" aria-hidden="true">' +
        '<defs><radialGradient id="symGradN" cx="40%" cy="32%" r="65%">' +
        '<stop offset="0%" stop-color="#fde68a" stop-opacity="0.6"/><stop offset="55%" stop-color="#34d399" stop-opacity="0.35"/><stop offset="100%" stop-color="#f9a8d4" stop-opacity="0.22"/>' +
        '</radialGradient></defs>' +
        '<path d="M28 7 C38 15, 44 25, 42 36 C40 44, 34 49, 28 49 C22 49, 16 44, 14 36 C12 25, 18 15, 28 7 Z" fill="url(#symGradN)" stroke="#5eead4" stroke-width="1.4"/>' +
        '<path d="M28 13 V44 M28 24 L20 19 M28 29 L36 23 M28 35 L20 31 M28 39 L35 35" stroke="#d1fae5" stroke-width="1.25" stroke-linecap="round"/>' +
        '<circle cx="28" cy="28" r="2.2" fill="#fef08a"/>' +
        '</svg>'
      );
    }
    if (branch === 'memory') {
      return (
        '<svg class="sym-core-svg" viewBox="0 0 56 56" fill="none" aria-hidden="true">' +
        '<defs><radialGradient id="symGradM" cx="42%" cy="35%" r="65%">' +
        '<stop offset="0%" stop-color="#f8fafc" stop-opacity="0.65"/><stop offset="55%" stop-color="#60a5fa" stop-opacity="0.32"/><stop offset="100%" stop-color="#c084fc" stop-opacity="0.32"/>' +
        '</radialGradient></defs>' +
        '<polygon points="28,7 44,18 44,38 28,49 12,38 12,18" fill="url(#symGradM)" stroke="#c7d2fe" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<circle cx="28" cy="28" r="10" stroke="rgba(224,231,255,0.45)" stroke-width="1" stroke-dasharray="2 3"/>' +
        '<circle cx="23" cy="23" r="1.5" fill="#ffffff"/><circle cx="33" cy="25" r="1.1" fill="#e0e7ff"/>' +
        '<circle cx="27" cy="34" r="1.3" fill="#ddd6fe"/><circle cx="32" cy="32" r="0.9" fill="#ffffff"/>' +
        '</svg>'
      );
    }
    return (
      '<svg class="sym-core-svg" viewBox="0 0 56 56" fill="none" aria-hidden="true">' +
      '<defs><linearGradient id="symGradR" x1="10" y1="8" x2="46" y2="48" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0%" stop-color="#67e8f9"/><stop offset="50%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#a5f3fc"/>' +
      '</linearGradient></defs>' +
      '<polygon points="28,6 47,28 28,50 9,28" fill="rgba(103,232,249,0.14)" stroke="url(#symGradR)" stroke-width="1.45" stroke-linejoin="round"/>' +
      '<path d="M28 14 V42 M16 28 H40 M20 20 L36 36 M36 20 L20 36" stroke="#cffafe" stroke-width="1.15" stroke-linecap="round"/>' +
      '<polygon points="28,22 34,28 28,34 22,28" fill="rgba(255,255,255,0.35)" stroke="#ffffff" stroke-width="1"/>' +
      '</svg>'
    );
  }

  function getCoreIconSvg(tone, fallbackSymbol) {
    if (tone === 'tier1') {
      return (
        '<svg class="fc-core-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<defs>' +
        '<linearGradient id="fc1Top" x1="14" y1="8" x2="48" y2="38" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#cbd5e1" stop-opacity="0.48"/><stop offset="100%" stop-color="#475569" stop-opacity="0.28"/>' +
        '</linearGradient>' +
        '<linearGradient id="fc1Side" x1="34" y1="16" x2="50" y2="56" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#64748b" stop-opacity="0.42"/><stop offset="100%" stop-color="#1e293b" stop-opacity="0.65"/>' +
        '</linearGradient>' +
        '</defs>' +
        '<polygon points="32,7 48,17 51,36 39,54 27,57 15,47 13,27 21,13" fill="url(#fc1Side)" stroke="#94a3b8" stroke-width="1.35" stroke-linejoin="round"/>' +
        '<polygon points="32,7 48,17 33,31 13,27 21,13" fill="url(#fc1Top)"/>' +
        '<path d="M32 7 L33 31 L27 57 M13 27 L33 31 L51 36" stroke="rgba(226,232,240,0.32)" stroke-width="1"/>' +
        '<path d="M31 16 C30 25, 34 34, 30 47 M31 24 L21 19 M32 29 L43 24 M32 37 L22 41 M31 41 L39 46" stroke="#e2e8f0" stroke-width="1.2" stroke-linecap="round" opacity="0.72"/>' +
        '<circle cx="32" cy="29" r="2.2" fill="#f1f5f9" opacity="0.9"/>' +
        '<circle cx="21" cy="19" r="1.2" fill="#cbd5e1"/><circle cx="43" cy="24" r="1.2" fill="#cbd5e1"/>' +
        '<path d="M22 14 L30 9" stroke="rgba(255,255,255,0.55)" stroke-width="1.2" stroke-linecap="round"/>' +
        '</svg>'
      );
    }
    if (tone === 'tier2') {
      return (
        '<svg class="fc-core-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<defs>' +
        '<radialGradient id="fc2Glass" cx="38%" cy="30%" r="65%">' +
        '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.34"/>' +
        '<stop offset="55%" stop-color="#bae6fd" stop-opacity="0.14"/>' +
        '<stop offset="100%" stop-color="#0f172a" stop-opacity="0.45"/>' +
        '</radialGradient>' +
        '</defs>' +
        '<path d="M32 7 C43 16, 49 27, 48 40 C47 51, 40 57, 32 57 C24 57, 17 51, 16 40 C15 27, 21 16, 32 7 Z" fill="url(#fc2Glass)" stroke="rgba(226,244,255,0.75)" stroke-width="1.45"/>' +
        '<path d="M39 17 C39 23, 25 26, 25 33 C25 40, 39 43, 39 49" stroke="rgba(186,230,253,0.45)" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M27 21 H37 M26 33 H38 M27 45 H37" stroke="rgba(255,255,255,0.5)" stroke-width="1.2" stroke-linecap="round"/>' +
        '<path d="M25 17 C25 23, 39 26, 39 33 C39 40, 25 43, 25 49" stroke="#ffffff" stroke-width="2.3" stroke-linecap="round"/>' +
        '<path d="M22 23 C19.5 31, 19.5 39, 22.5 47" stroke="rgba(255,255,255,0.58)" stroke-width="1.4" stroke-linecap="round"/>' +
        '<circle cx="29" cy="14" r="1.4" fill="#ffffff" opacity="0.8"/>' +
        '</svg>'
      );
    }
    if (tone === 'tier3') {
      return (
        '<svg class="fc-core-svg fc-core-svg--beat" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<defs>' +
        '<linearGradient id="fc3Left" x1="12" y1="12" x2="34" y2="54" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#bae6fd" stop-opacity="0.72"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0.42"/>' +
        '</linearGradient>' +
        '<linearGradient id="fc3Right" x1="32" y1="14" x2="54" y2="52" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#38bdf8" stop-opacity="0.45"/><stop offset="100%" stop-color="#0c4a6e" stop-opacity="0.7"/>' +
        '</linearGradient>' +
        '<radialGradient id="fc3Core" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#7dd3fc"/><stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>' +
        '</radialGradient>' +
        '</defs>' +
        '<path d="M32 54 L12 34 C7 28, 7 18, 15 13 C21 9, 28 12, 32 19 Z" fill="url(#fc3Left)"/>' +
        '<path d="M32 54 L52 34 C57 28, 57 18, 49 13 C43 9, 36 12, 32 19 Z" fill="url(#fc3Right)"/>' +
        '<path d="M32 54 L12 34 C7 28, 7 18, 15 13 C21 9, 28 12, 32 19 C36 12, 43 9, 49 13 C57 18, 57 28, 52 34 Z" stroke="#7dd3fc" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<path d="M32 19 L32 54 M12 28 L32 33 L52 28 M17 13.5 L32 33 L47 13.5" stroke="rgba(224,242,254,0.42)" stroke-width="1"/>' +
        '<path d="M32 31 L22 24 L17 26 M32 31 L42 25 L47 22" stroke="#e0f2fe" stroke-width="1.1" stroke-linecap="round" opacity="0.75"/>' +
        '<circle cx="32" cy="31" r="7" fill="url(#fc3Core)"/>' +
        '<circle cx="32" cy="31" r="2.2" fill="#ffffff"/>' +
        '</svg>'
      );
    }
    if (tone === 'tier4') {
      return (
        '<svg class="fc-core-svg" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<defs>' +
        '<linearGradient id="fc4AmberTop" x1="12" y1="6" x2="48" y2="48" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#ff8a95" stop-opacity="0.45"/><stop offset="100%" stop-color="#881337" stop-opacity="0.62"/>' +
        '</linearGradient>' +
        '<radialGradient id="fc4EyeBg" cx="50%" cy="50%" r="55%">' +
        '<stop offset="0%" stop-color="#7f1d1d"/><stop offset="70%" stop-color="#3b0712"/><stop offset="100%" stop-color="#140207"/>' +
        '</radialGradient>' +
        '</defs>' +
        '<polygon points="32,4 54,17 59,32 54,47 32,60 10,47 5,32 10,17" fill="url(#fc4AmberTop)" stroke="#ff6b78" stroke-width="1.4" stroke-linejoin="round"/>' +
        '<path d="M32 4 L32 19 M10 17 L19 24 M54 17 L45 24 M10 47 L19 40 M54 47 L45 40 M32 60 L32 45" stroke="rgba(255,180,160,0.34)" stroke-width="1"/>' +
        '<path d="M9 32 C18 17.5, 46 17.5, 55 32 C46 46.5, 18 46.5, 9 32 Z" fill="url(#fc4EyeBg)" stroke="#ff7a85" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<path d="M32 20.5 A11.5 11.5 0 1 1 24.4 23.4" stroke="#ffb38a" stroke-width="2.1" stroke-linecap="round"/>' +
        '<path d="M36.5 21.5 A11.5 11.5 0 0 1 32 43.5 A11.5 11.5 0 0 1 20.5 32" stroke="#ff455e" stroke-width="1.35" stroke-dasharray="2.5 2.5"/>' +
        '<path d="M23.2 24.6 L30.2 18.6 L28.6 24.2 Z" fill="#ffd8b8"/>' +
        '<circle cx="27.8" cy="21.5" r="0.8" fill="#7f1d1d"/>' +
        '<path d="M32 23.2 C35.2 28, 35.2 36, 32 40.8 C28.8 36, 28.8 28, 32 23.2 Z" fill="#0d0104" stroke="#ff9478" stroke-width="1.15"/>' +
        '<circle cx="28.6" cy="27.5" r="1.7" fill="#fff5ee"/>' +
        '<circle cx="34.2" cy="36.2" r="0.8" fill="#ffd8c2" opacity="0.8"/>' +
        '</svg>'
      );
    }
    if (tone === 'tier5') {
      return (
        '<svg class="fc-core-svg fc-core-svg--float" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
        '<defs>' +
        '<linearGradient id="fc5Rim" x1="14" y1="6" x2="50" y2="58" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0%" stop-color="#ffe29a"/><stop offset="50%" stop-color="#f6a9cf"/><stop offset="100%" stop-color="#c79eff"/>' +
        '</linearGradient>' +
        '<radialGradient id="fc5Drop" cx="38%" cy="32%" r="68%">' +
        '<stop offset="0%" stop-color="#ffe29a" stop-opacity="0.22"/><stop offset="55%" stop-color="#c79eff" stop-opacity="0.16"/><stop offset="100%" stop-color="#0e1026" stop-opacity="0.5"/>' +
        '</radialGradient>' +
        '<mask id="fc5Mask" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">' +
        '<rect x="0" y="0" width="64" height="64" fill="#ffffff"/>' +
        '<path d="M34 36.1 L30 41.9" stroke="#000000" stroke-width="4.6" stroke-linecap="round"/>' +
        '</mask>' +
        '</defs>' +
        '<path d="M32 5 C32 5, 51 25, 51 39 A19 19 0 1 1 13 39 C13 25, 32 5, 32 5 Z" fill="url(#fc5Drop)" stroke="url(#fc5Rim)" stroke-width="1.55" stroke-linejoin="round"/>' +
        '<path d="M32 5 L23 26 L32 21 L41 26 Z" fill="rgba(255,245,214,0.16)"/>' +
        '<path d="M21 27 C17.5 34, 17.5 42, 21.5 49" stroke="rgba(255,255,255,0.45)" stroke-width="1.35" stroke-linecap="round"/>' +
        '<path mask="url(#fc5Mask)" d="M19.5 39 C19.5 33.2, 28 33.2, 32 39 C36 44.8, 44.5 44.8, 44.5 39" stroke="#ffe29a" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M44.5 39 C44.5 33.2, 36 33.2, 32 39 C28 44.8, 19.5 44.8, 19.5 39" stroke="#c79eff" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M32 13 V18 M29.5 15.5 H34.5" stroke="#ffe29a" stroke-width="1.25" stroke-linecap="round"/>' +
        '<circle cx="48" cy="18" r="1.2" fill="#c79eff" opacity="0.85"/><circle cx="15" cy="21" r="1" fill="#ffe29a" opacity="0.85"/>' +
        '</svg>'
      );
    }
    return escapeHtml(fallbackSymbol || '◇');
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
      if (r.dotColor) {
        html += '<span class="thread-empathy-dot" style="--empathy-color:' + escapeHtml(r.dotColor) + '" aria-hidden="true"></span>';
      }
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

  function renderThreadHtml(thread, isCollapsible) {
    const eraAttr = thread.eraFeed ? ' data-era-feed="' + escapeHtml(thread.eraFeed) + '"' : '';
    const hasReplies = Array.isArray(thread.replies) && thread.replies.length > 0;

    let html = '<div class="thread-box"' + eraAttr + '>';
    html += '<div class="thread-topbar">';
    html += '<span class="thread-network">' + escapeHtml(thread.network || '') + '</span>';
    html += '<span class="thread-channel">◈ ' + escapeHtml(thread.channelLabel || 'Kênh:') + ' ' + escapeHtml(thread.channel || '') + '</span>';
    html += '</div>';
    html += '<div class="thread-root">';
    html += '<div class="thread-author-row">';
    if (thread.dotColor) {
      html += '<span class="thread-empathy-dot" style="--empathy-color:' + escapeHtml(thread.dotColor) + '" aria-hidden="true"></span>';
    }
    html += '<span class="thread-author">' + formatRichText(thread.author) + '</span>';
    if (thread.badge) html += '<span class="thread-badge">' + formatRichText(thread.badge) + '</span>';
    if (thread.time) html += '<span class="thread-time">• ' + formatRichText(thread.time) + '</span>';
    html += '</div>';
    html += '<p class="thread-body">' + formatRichText(thread.body) + '</p>';

    if (isCollapsible && hasReplies) {
      const btnText = thread.toggleLabel || '💬 Xem bình luận';
      html += '<div class="thread-actions-bar">';
      html += thread.stats ? '<p class="thread-stats">' + formatRichText(thread.stats) + '</p>' : '<span></span>';
      html +=
        '<button type="button" class="thread-toggle-btn" data-open-label="' + escapeHtml(btnText) + '">' +
        '<span class="tgb-label">' + escapeHtml(btnText) + '</span>' +
        '<span class="thread-toggle-arrow" aria-hidden="true">▾</span>' +
        '</button>';
      html += '</div>';
    } else if (thread.stats) {
      html += '<p class="thread-stats">' + formatRichText(thread.stats) + '</p>';
    }

    html += '</div>';

    if (hasReplies) {
      if (isCollapsible) {
        html +=
          '<div class="thread-replies-collapse">' +
          '<div class="thread-replies-inner">' +
          '<div class="thread-replies">' + renderRepliesHtml(thread.replies, false) + '</div>' +
          '</div></div>';
      } else {
        html += '<div class="thread-replies">' + renderRepliesHtml(thread.replies, false) + '</div>';
      }
    }

    html += '</div>';
    return html;
  }

  function attachSwipeTrack(barEl) {
    if (!barEl || !barEl.parentNode) return;
    const track = document.createElement('div');
    track.className = 'swipe-track';
    track.hidden = true;
    const thumb = document.createElement('div');
    thumb.className = 'swipe-thumb';
    track.appendChild(thumb);
    barEl.insertAdjacentElement('afterend', track);

    function syncTrack() {
      const cw = barEl.clientWidth;
      const sw = barEl.scrollWidth;
      if (cw <= 0 || sw <= cw + 4) {
        track.hidden = true;
        barEl.classList.remove('has-swipe-track');
        return;
      }
      track.hidden = false;
      barEl.classList.add('has-swipe-track');
      const ratio = cw / sw;
      const thumbPct = Math.max(ratio * 100, 18);
      const maxScroll = sw - cw;
      const progress = maxScroll > 0 ? barEl.scrollLeft / maxScroll : 0;
      thumb.style.width = thumbPct + '%';
      thumb.style.left = (progress * (100 - thumbPct)) + '%';
    }

    barEl.addEventListener('scroll', syncTrack, { passive: true });
    window.addEventListener('resize', syncTrack);
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(syncTrack);
      ro.observe(barEl);
    }
    requestAnimationFrame(syncTrack);
  }

  function mountPillInspector(targetNode, items) {
    const pillsBar = document.createElement('div');
    pillsBar.className = 'pi-pills-bar';

    const panel = document.createElement('div');
    panel.className = 'pi-panel';

    let activeIdx = 0;

    function fillPanel(item) {
      if (item.accentColor) {
        panel.style.setProperty('--pi-accent', item.accentColor);
      } else {
        panel.style.removeProperty('--pi-accent');
      }

      let pHtml = '<div class="pi-head">';
      if (item.badge || item.tag) {
        pHtml += '<div class="pi-badges">';
        if (item.badge) pHtml += '<span class="pi-badge">' + escapeHtml(item.badge) + '</span>';
        if (item.tag) pHtml += '<span class="pi-tag">' + escapeHtml(item.tag) + '</span>';
        pHtml += '</div>';
      }
      pHtml += '<h4 class="pi-title">' + formatRichText(item.title) + '</h4>';
      pHtml += '</div>';

      if (Array.isArray(item.rows) && item.rows.length) {
        pHtml += '<div class="pi-rows">';
        item.rows.forEach(function (r) {
          pHtml += '<div class="pi-row">';
          if (r.label) pHtml += '<span class="pi-row-label">' + escapeHtml(r.label) + '</span>';
          if (r.text) pHtml += '<p class="pi-row-text">' + formatRichText(r.text) + '</p>';
          if (Array.isArray(r.bullets)) {
            pHtml += '<ul class="modal-list"' + (r.text ? ' style="margin-top:0.45rem"' : '') + '>';
            r.bullets.forEach(function (b) {
              pHtml += '<li>' + formatRichText(b) + '</li>';
            });
            pHtml += '</ul>';
          }
          pHtml += '</div>';
        });
        pHtml += '</div>';
      }

      if (Array.isArray(item.compare) && item.compare.length) {
        pHtml += '<div class="pi-compare">';
        item.compare.forEach(function (c) {
          pHtml +=
            '<div class="pi-compare-card" data-tone="' + escapeHtml(c.tone || 'safe') + '">' +
            (c.badge ? '<span class="pi-cmp-badge">' + escapeHtml(c.badge) + '</span>' : '') +
            '<h5 class="pi-cmp-title">' + formatRichText(c.title) + '</h5>' +
            '<p class="pi-cmp-text">' + formatRichText(c.text) + '</p>' +
            '</div>';
        });
        pHtml += '</div>';
      }

      if (item.callout) {
        pHtml += renderCalloutHtml(item.callout);
      }

      panel.innerHTML = pHtml;
    }

    const pillBtns = [];
    items.forEach(function (item, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pi-pill' + (idx === 0 ? ' is-active' : '');
      if (item.accentColor) {
        btn.style.setProperty('--pi-accent', item.accentColor);
      }
      btn.innerHTML =
        (item.dotColor ? '<span class="pi-dot" aria-hidden="true"></span>' : '') +
        '<span>' + escapeHtml(item.pillLabel || item.title) + '</span>';

      btn.addEventListener('click', function () {
        if (idx === activeIdx) return;
        activeIdx = idx;
        pillBtns.forEach(function (b, i) {
          b.classList.toggle('is-active', i === activeIdx);
        });
        panel.classList.remove('is-entering');
        panel.classList.add('is-leaving');
        setTimeout(function () {
          fillPanel(items[activeIdx]);
          panel.classList.remove('is-leaving');
          void panel.offsetWidth;
          panel.classList.add('is-entering');
        }, 140);
      });

      pillBtns.push(btn);
      pillsBar.appendChild(btn);
    });

    fillPanel(items[0]);
    targetNode.appendChild(pillsBar);
    attachSwipeTrack(pillsBar);
    targetNode.appendChild(panel);
  }

  function renderBlocksInto(target, blocks, options) {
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
        const items = block.items || [];
        if (!items.length) return;

        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        const container = document.createElement('div');
        container.className = 'pw-section-wrap';
        container.innerHTML =
          '<div class="pw3d-stage">' +
          '<canvas class="pw3d-canvas" id="pw3dCanvas" aria-label="Đồng hồ quả quýt 3D cánh bướm"></canvas>' +
          '<p class="pw3d-fallback" id="pw3dFallback" hidden>Không tải được thư viện 3D (Three.js). Vui lòng kiểm tra kết nối mạng.</p>' +
          '</div>' +
          '<p class="pw-lid-prompt" id="pwLidPrompt">✦ Chạm vào đồng hồ để mở nắp</p>' +
          '<div class="pw-below-deck" id="pwBelowDeck" hidden>' +
          '<nav class="pw-index-bar" id="pwIndexBar" role="tablist" aria-label="Bốn tọa độ trọng yếu"></nav>' +
          '<div class="pw-loc-plaque" id="pwLocPanel"></div>' +
          '</div>' +
          '<div class="pw3d-controls">' +
          '<button type="button" class="pw3d-btn" id="btnPwZoom">🔍 Ngắm 360°</button>' +
          '<button type="button" class="pw3d-btn" id="btnPwLid" hidden>✕ Đóng nắp</button>' +
          '<button type="button" class="pw3d-btn" id="btnPwPause" hidden>⏸ Dừng kim</button>' +
          '</div>';

        wrapper.appendChild(container);
        target.appendChild(wrapper);

        const canvasEl = container.querySelector('#pw3dCanvas');
        const fallbackEl = container.querySelector('#pw3dFallback');
        const lidPromptEl = container.querySelector('#pwLidPrompt');
        const belowDeckEl = container.querySelector('#pwBelowDeck');
        const indexBar = container.querySelector('#pwIndexBar');
        const locPanel = container.querySelector('#pwLocPanel');
        const btnZoom = container.querySelector('#btnPwZoom');
        const btnLid = container.querySelector('#btnPwLid');
        const btnPause = container.querySelector('#btnPwPause');

        const ROMAN_IDX = ['I', 'II', 'III', 'IV'];
        const CENTER_HEIGHTS = ['Độ cao 1.200 mét', 'Độ cao 600 mét', 'Độ cao 650 mét'];

        const indexBtns = [];
        items.forEach(function (row, idx) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'pw-index-item' + (idx === 0 ? ' is-active' : '');
          btn.setAttribute('data-coord-idx', String(idx));
          btn.innerHTML =
            '<span class="pwi-roman">' + (ROMAN_IDX[idx] || (idx + 1)) + '.</span>' +
            '<span class="pwi-name">' + escapeHtml(row.coord) + '</span>' +
            '<span class="pwi-line" aria-hidden="true"><span class="pwi-seg"></span><span class="pwi-gem">◈</span><span class="pwi-seg"></span></span>';
          indexBar.appendChild(btn);
          indexBtns.push(btn);
        });

        let selectedCoordIdx = 0;
        let activeEraIdx = 0;

        function renderLocationDetail(coordIdx, eraIdx, animate) {
          const row = items[coordIdx];
          if (!row) return;
          const eraKeys = ['t1', 't2', 't3'];
          const eraLabels = [
            '☽ TUYẾN 1 · 2147',
            '✦ TUYẾN 2 · 2157',
            '☼ TUYẾN 3 · NĂM 1.200'
          ];
          const key = eraKeys[eraIdx] || 't1';
          const st = (row.stages || []).find(function (s) { return s.era === key; }) || (row.stages || [])[eraIdx] || {};
          const posText = coordIdx === 0 ? (CENTER_HEIGHTS[eraIdx] || row.position || '') : (row.position || '');

          belowDeckEl.setAttribute('data-pw-era', key);
          locPanel.setAttribute('data-pw-era', key);
          locPanel.innerHTML =
            '<span class="pw-plaque-rule" aria-hidden="true"></span>' +
            '<div class="plp-inner' + (animate ? ' is-switching' : '') + '">' +
            '<p class="plp-meta">' +
            '<span class="plp-era-txt">' + eraLabels[eraIdx] + '</span>' +
            '<span class="plp-sep" aria-hidden="true">—</span>' +
            '<span class="plp-pos">' + escapeHtml(posText) + '</span>' +
            '</p>' +
            '<p class="plp-text">' + formatRichText(st.text || '') + '</p>' +
            '</div>' +
            '<span class="pw-plaque-rule" aria-hidden="true"></span>';
        }

        indexBtns.forEach(function (btn) {
          btn.addEventListener('click', function () {
            const idx = Number(btn.getAttribute('data-coord-idx'));
            if (idx === selectedCoordIdx) return;
            selectedCoordIdx = idx;
            indexBtns.forEach(function (b, i) {
              b.classList.toggle('is-active', i === selectedCoordIdx);
            });
            renderLocationDetail(selectedCoordIdx, activeEraIdx, true);
          });
        });

        renderLocationDetail(0, 0, false);

        if (typeof window.THREE === 'undefined' || !canvasEl) {
          if (canvasEl) canvasEl.hidden = true;
          if (fallbackEl) fallbackEl.hidden = false;
          return;
        }

        const THREE = window.THREE;
        const isChronos = options && options.worldId === 'chronos';
        const isLightInit = Boolean(window.NeuralTheme && window.NeuralTheme.isLight());

        const renderer = new THREE.WebGLRenderer({
          canvas: canvasEl,
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance'
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputEncoding = THREE.sRGBEncoding;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.08;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, 1.18, 0.1, 35);
        camera.position.set(0, 0.25, 7.6);
        camera.lookAt(0, 0.2, 0);

        function createStudioEnv() {
          const c = document.createElement('canvas');
          c.width = 256;
          c.height = 128;
          const ctx = c.getContext('2d');
          const bg = ctx.createLinearGradient(0, 0, 0, 128);
          bg.addColorStop(0, '#516284');
          bg.addColorStop(0.5, '#1d263b');
          bg.addColorStop(1, '#090d17');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, 256, 128);

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(24, 10, 62, 26);
          ctx.fillStyle = '#fff0d6';
          ctx.fillRect(148, 20, 72, 34);
          ctx.fillStyle = '#d6edff';
          ctx.fillRect(76, 78, 56, 22);

          const tex = new THREE.CanvasTexture(c);
          tex.mapping = THREE.EquirectangularReflectionMapping;
          tex.encoding = THREE.sRGBEncoding;
          const pmrem = new THREE.PMREMGenerator(renderer);
          const envRT = pmrem.fromEquirectangular(tex);
          tex.dispose();
          pmrem.dispose();
          return envRT;
        }

        const envRT = createStudioEnv();
        scene.environment = envRT.texture;

        const ambientLight = new THREE.AmbientLight(0xffffff, isLightInit ? 0.42 : 0.58);
        scene.add(ambientLight);

        const keyLight = new THREE.DirectionalLight(0xfff5e6, isLightInit ? 1.28 : 1.85);
        keyLight.position.set(2.8, 3.6, 5.2);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.width = 1024;
        keyLight.shadow.mapSize.height = 1024;
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 14;
        keyLight.shadow.camera.left = -2.4;
        keyLight.shadow.camera.right = 2.4;
        keyLight.shadow.camera.top = 2.4;
        keyLight.shadow.camera.bottom = -2.4;
        keyLight.shadow.bias = -0.0005;
        scene.add(keyLight);

        const rimLight = new THREE.DirectionalLight(isChronos ? 0x74e8ff : 0xf6a9cf, 1.25);
        rimLight.position.set(-3.4, -2.2, 2.5);
        scene.add(rimLight);

        function createCurvedCapGeometry(sphereR, rimR, flipOutward) {
          const theta = Math.asin(rimR / sphereR);
          const geo = new THREE.SphereGeometry(sphereR, 64, 24, 0, Math.PI * 2, 0, theta);
          const pos = geo.attributes.position;
          const uvs = geo.attributes.uv;
          for (let i = 0; i < pos.count; i += 1) {
            const x = pos.getX(i);
            const z = pos.getZ(i);
            const u = flipOutward ? (0.5 - x / (2 * rimR)) : (0.5 + x / (2 * rimR));
            const v = flipOutward ? (0.5 + z / (2 * rimR)) : (0.5 - z / (2 * rimR));
            uvs.setXY(i, u, v);
          }
          return { geo: geo, rimOffset: sphereR * Math.cos(theta) };
        }

        function createFloralEngravingTextures(isLightMode) {
          const colorC = document.createElement('canvas');
          const bumpC = document.createElement('canvas');
          colorC.width = bumpC.width = 1024;
          colorC.height = bumpC.height = 1024;
          const cCtx = colorC.getContext('2d');
          const bCtx = bumpC.getContext('2d');
          const cx = 512;
          const cy = 512;

          const baseGrad = cCtx.createRadialGradient(cx, cy - 60, 40, cx, cy, 512);
          if (isChronos) {
            baseGrad.addColorStop(0, isLightMode ? '#eef4fb' : '#dce8f6');
            baseGrad.addColorStop(0.7, isLightMode ? '#bdcbe0' : '#9fb3ce');
            baseGrad.addColorStop(1, isLightMode ? '#8a9db8' : '#5f7391');
          } else {
            baseGrad.addColorStop(0, isLightMode ? '#f7e4be' : '#f4d9ab');
            baseGrad.addColorStop(0.7, isLightMode ? '#cda063' : '#c69354');
            baseGrad.addColorStop(1, isLightMode ? '#8c6130' : '#784f22');
          }
          cCtx.fillStyle = baseGrad;
          cCtx.fillRect(0, 0, 1024, 1024);

          bCtx.fillStyle = '#686868';
          bCtx.fillRect(0, 0, 1024, 1024);

          const accentLine = isChronos ? 'rgba(180, 238, 255, 0.72)' : 'rgba(255, 242, 204, 0.72)';
          const darkLine = isChronos ? 'rgba(26, 44, 72, 0.44)' : 'rgba(78, 44, 16, 0.46)';

          [474, 442, 340, 224].forEach(function (rad, idx) {
            [cCtx, bCtx].forEach(function (ctx, isBump) {
              ctx.beginPath();
              ctx.arc(cx, cy, rad, 0, Math.PI * 2);
              ctx.strokeStyle = isBump ? '#d4d4d4' : (idx % 2 === 0 ? accentLine : darkLine);
              ctx.lineWidth = idx === 1 ? 6 : 4;
              ctx.stroke();
            });
          });

          for (let i = 0; i < 12; i += 1) {
            const ang = (i * Math.PI * 2) / 12;
            [cCtx, bCtx].forEach(function (ctx, isBump) {
              ctx.save();
              ctx.translate(cx, cy);
              ctx.rotate(ang);

              ctx.beginPath();
              ctx.moveTo(0, -236);
              ctx.bezierCurveTo(-48, -310, -34, -395, 0, -424);
              ctx.bezierCurveTo(34, -395, 48, -310, 0, -236);
              ctx.strokeStyle = isBump ? '#ebebeb' : darkLine;
              ctx.lineWidth = 4.5;
              ctx.stroke();
              ctx.fillStyle = isBump ? 'rgba(220,220,220,0.35)' : 'rgba(255,255,255,0.12)';
              ctx.fill();

              ctx.rotate(Math.PI / 12);
              ctx.beginPath();
              ctx.moveTo(0, -352);
              ctx.quadraticCurveTo(18, -390, 0, -430);
              ctx.quadraticCurveTo(-18, -390, 0, -352);
              ctx.fillStyle = isBump ? '#d8d8d8' : accentLine;
              ctx.fill();

              ctx.restore();
            });
          }

          for (let j = 0; j < 24; j += 1) {
            const a = (j * Math.PI * 2) / 24;
            [cCtx, bCtx].forEach(function (ctx, isBump) {
              ctx.beginPath();
              ctx.moveTo(cx + 120 * Math.cos(a), cy + 120 * Math.sin(a));
              ctx.quadraticCurveTo(
                cx + 175 * Math.cos(a + 0.18),
                cy + 175 * Math.sin(a + 0.18),
                cx + 216 * Math.cos(a),
                cy + 216 * Math.sin(a)
              );
              ctx.strokeStyle = isBump ? '#cfcfcf' : darkLine;
              ctx.lineWidth = 3;
              ctx.stroke();
            });
          }

          const cTex = new THREE.CanvasTexture(colorC);
          cTex.encoding = THREE.sRGBEncoding;
          cTex.anisotropy = renderer.capabilities.getMaxAnisotropy();

          const bTex = new THREE.CanvasTexture(bumpC);
          bTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
          return { map: cTex, bumpMap: bTex };
        }

        function createDialTexture(isLightMode) {
          const c = document.createElement('canvas');
          c.width = 1024;
          c.height = 1024;
          const ctx = c.getContext('2d');
          const cx = 512;
          const cy = 512;

          const grad = ctx.createRadialGradient(cx, cy - 30, 40, cx, cy, 512);
          if (isLightMode) {
            grad.addColorStop(0, isChronos ? '#e2ebf5' : '#eadec9');
            grad.addColorStop(0.78, isChronos ? '#cad8e8' : '#d5c2a4');
            grad.addColorStop(1, isChronos ? '#b0c2d8' : '#bdab8a');
          } else {
            grad.addColorStop(0, isChronos ? '#132036' : '#1b1428');
            grad.addColorStop(0.75, isChronos ? '#09101d' : '#0e0b16');
            grad.addColorStop(1, '#04060c');
          }
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 1024, 1024);

          const ink = isLightMode ? '#070b12' : (isChronos ? '#8ce4ff' : '#ffe29a');
          const subInk = isLightMode
            ? 'rgba(7, 11, 18, 0.72)'
            : (isChronos ? 'rgba(140, 228, 255, 0.38)' : 'rgba(255, 226, 154, 0.38)');
          const floralInk = isLightMode
            ? 'rgba(7, 11, 18, 0.16)'
            : (isChronos ? 'rgba(140, 228, 255, 0.2)' : 'rgba(255, 226, 154, 0.2)');

          ctx.save();
          ctx.translate(cx, cy);
          for (let i = 0; i < 12; i += 1) {
            ctx.rotate(Math.PI / 6);
            ctx.beginPath();
            ctx.moveTo(0, -110);
            ctx.bezierCurveTo(-28, -160, -20, -210, 0, -230);
            ctx.bezierCurveTo(20, -210, 28, -160, 0, -110);
            ctx.strokeStyle = floralInk;
            ctx.lineWidth = 2;
            ctx.stroke();
          }
          ctx.restore();

          [468, 412, 212].forEach(function (rad, idx) {
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.strokeStyle = subInk;
            ctx.lineWidth = idx === 0 ? 4 : 2.2;
            ctx.stroke();
          });

          for (let k = 0; k < 60; k += 1) {
            const a = ((k * 6 - 90) * Math.PI) / 180;
            const isHour = k % 5 === 0;
            const r1 = isHour ? 422 : 444;
            const r2 = 466;
            ctx.beginPath();
            ctx.moveTo(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a));
            ctx.lineTo(cx + r2 * Math.cos(a), cy + r2 * Math.sin(a));
            ctx.strokeStyle = isHour ? ink : subInk;
            ctx.lineWidth = isHour ? 6 : 2.6;
            ctx.lineCap = 'round';
            ctx.stroke();
          }

          ctx.fillStyle = ink;
          ctx.font = '600 50px Cinzel, Georgia, serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('XII', cx, 142);
          ctx.fillText('III', 882, cy + 4);
          ctx.fillText('VI', cx, 886);
          ctx.fillText('IX', 142, cy + 4);

          const eraSectors = [
            { mid: -Math.PI / 2, color: isLightMode ? '#522699' : 'rgba(203, 168, 255, 0.68)', lbl: '2147' },
            { mid: (5 * Math.PI) / 6, color: isLightMode ? '#9c1c31' : 'rgba(255, 142, 153, 0.68)', lbl: '2157' },
            { mid: Math.PI / 6, color: isLightMode ? '#055e42' : 'rgba(110, 243, 197, 0.68)', lbl: '1.200' }
          ];
          eraSectors.forEach(function (sec) {
            ctx.beginPath();
            ctx.arc(cx, cy, 318, sec.mid - Math.PI / 3 + 0.1, sec.mid + Math.PI / 3 - 0.1);
            ctx.strokeStyle = sec.color;
            ctx.lineWidth = isLightMode ? 11 : 10;
            ctx.lineCap = 'round';
            ctx.stroke();

            ctx.fillStyle = ink;
            ctx.font = '700 30px "JetBrains Mono", monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(sec.lbl, cx + 258 * Math.cos(sec.mid), cy + 258 * Math.sin(sec.mid));
          });

          const tex = new THREE.CanvasTexture(c);
          tex.encoding = THREE.sRGBEncoding;
          tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
          return tex;
        }

        function createButterflyTexture(isLightMode) {
          const c = document.createElement('canvas');
          c.width = 512;
          c.height = 512;
          const ctx = c.getContext('2d');

          function toPx(x, y) {
            return [(x / 0.58) * 512, (1 - (y + 0.46) / 0.94) * 512];
          }

          // Lòng cánh ánh kim rực rỡ
          const g = ctx.createLinearGradient(0, 60, 480, 460);
          if (isLightMode) {
            if (isChronos) {
              g.addColorStop(0, '#0ea5e9');
              g.addColorStop(0.55, '#0b7285');
              g.addColorStop(1, '#1d4ed8');
            } else {
              g.addColorStop(0, '#d97706');
              g.addColorStop(0.55, '#be185d');
              g.addColorStop(1, '#6d28d9');
            }
          } else if (isChronos) {
            g.addColorStop(0, '#38bdf8');
            g.addColorStop(0.5, '#2dd4bf');
            g.addColorStop(1, '#6366f1');
          } else {
            g.addColorStop(0, '#fcd34d');
            g.addColorStop(0.5, '#f472b6');
            g.addColorStop(1, '#a78bfa');
          }
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 512, 512);

          // Các tia gân tối mảnh tỏa từ gốc cánh ra mép ngoài (giống bướm Morpho)
          const root = toPx(0.03, 0.02);
          ctx.strokeStyle = isLightMode ? 'rgba(10, 16, 28, 0.48)' : 'rgba(8, 12, 24, 0.55)';
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          const veinTargets = [
            [0.44, 0.39], [0.53, 0.34], [0.51, 0.22], [0.48, 0.10], [0.41, 0.0],
            [0.39, -0.13], [0.36, -0.24], [0.27, -0.34], [0.16, -0.37]
          ];
          veinTargets.forEach(function (pt) {
            const p = toPx(pt[0], pt[1]);
            ctx.beginPath();
            ctx.moveTo(root[0], root[1]);
            ctx.quadraticCurveTo(
              root[0] + (p[0] - root[0]) * 0.52,
              root[1] + (p[1] - root[1]) * 0.38,
              p[0],
              p[1]
            );
            ctx.stroke();
          });

          // Đường viền đen nhung ôm sát mép ngoài cánh trên & cánh dưới
          const borderCol = isLightMode ? '#18141c' : '#0b0e18';
          ctx.save();
          ctx.strokeStyle = borderCol;
          ctx.lineWidth = 54;
          ctx.lineJoin = 'round';
          ctx.lineCap = 'round';
          ctx.shadowColor = borderCol;
          ctx.shadowBlur = 20;

          const upperRim = [[0.24, 0.32], [0.53, 0.43], [0.56, 0.35], [0.52, 0.22], [0.47, 0.04], [0.32, -0.04]];
          ctx.beginPath();
          upperRim.forEach(function (pt, idx) {
            const p = toPx(pt[0], pt[1]);
            if (idx === 0) ctx.moveTo(p[0], p[1]);
            else ctx.lineTo(p[0], p[1]);
          });
          ctx.stroke();

          const lowerRim = [[0.38, -0.07], [0.42, -0.15], [0.39, -0.27], [0.26, -0.39], [0.14, -0.4]];
          ctx.beginPath();
          lowerRim.forEach(function (pt, idx) {
            const p = toPx(pt[0], pt[1]);
            if (idx === 0) ctx.moveTo(p[0], p[1]);
            else ctx.lineTo(p[0], p[1]);
          });
          ctx.stroke();
          ctx.restore();

          // Các chấm trắng ngọc điểm dọc viền cánh & đỉnh cánh trên
          const dots = [
            [0.45, 0.38, 6.5], [0.49, 0.34, 5.5], [0.51, 0.28, 4.5],
            [0.49, 0.20, 4], [0.46, 0.12, 4], [0.43, 0.05, 3.8],
            [0.37, -0.13, 4.5], [0.35, -0.22, 4.5], [0.30, -0.30, 4.5], [0.21, -0.36, 4.5]
          ];
          ctx.fillStyle = 'rgba(255, 252, 245, 0.92)';
          dots.forEach(function (d) {
            const p = toPx(d[0], d[1]);
            ctx.beginPath();
            ctx.arc(p[0], p[1], d[2], 0, Math.PI * 2);
            ctx.fill();
          });

          const tex = new THREE.CanvasTexture(c);
          tex.encoding = THREE.sRGBEncoding;
          return tex;
        }

        function createGlassGlintTexture() {
          const c = document.createElement('canvas');
          c.width = 512;
          c.height = 512;
          const ctx = c.getContext('2d');
          const g = ctx.createRadialGradient(145, 135, 10, 175, 165, 220);
          g.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
          g.addColorStop(0.5, 'rgba(255, 255, 255, 0.08)');
          g.addColorStop(1, 'rgba(255, 255, 255, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(256, 256, 250, 0, Math.PI * 2);
          ctx.fill();
          const tex = new THREE.CanvasTexture(c);
          tex.encoding = THREE.sRGBEncoding;
          return tex;
        }

        const watchGroup = new THREE.Group();
        scene.add(watchGroup);

        let engTex = createFloralEngravingTextures(isLightInit);
        let dialTex = createDialTexture(isLightInit);
        let bfTex = createButterflyTexture(isLightInit);
        const glassTex = createGlassGlintTexture();

        const metalMat = new THREE.MeshStandardMaterial({
          color: isChronos ? 0xd2deec : 0xdfb780,
          metalness: 0.9,
          roughness: 0.22
        });

        const accentMetalMat = new THREE.MeshStandardMaterial({
          color: isChronos ? 0x8ce4ff : 0xffe29a,
          metalness: 0.86,
          roughness: 0.18
        });

        const handMat = new THREE.MeshStandardMaterial({
          color: isLightInit ? (isChronos ? 0x0c1b2e : 0x291608) : (isChronos ? 0x8ce4ff : 0xffe29a),
          metalness: isLightInit ? 0.12 : 0.78,
          roughness: isLightInit ? 0.42 : 0.2,
          envMapIntensity: isLightInit ? 0.12 : 1.0
        });

        const lidSurfaceMat = new THREE.MeshStandardMaterial({
          map: engTex.map,
          bumpMap: engTex.bumpMap,
          bumpScale: 0.038,
          metalness: 0.82,
          roughness: 0.28
        });

        const lidInnerMat = new THREE.MeshStandardMaterial({
          map: engTex.map,
          bumpMap: engTex.bumpMap,
          bumpScale: 0.032,
          metalness: 0.82,
          roughness: 0.3,
          side: THREE.BackSide
        });

        const gemMat = new THREE.MeshPhysicalMaterial({
          color: isChronos ? 0x74e8ff : 0xf6a9cf,
          emissive: isChronos ? 0x165e7a : 0x6b1d45,
          emissiveIntensity: 0.45,
          metalness: 0.1,
          roughness: 0.05,
          clearcoat: 1.0
        });

        const lathePts = [
          new THREE.Vector2(1.32, -0.18),
          new THREE.Vector2(1.48, -0.1),
          new THREE.Vector2(1.56, 0.04),
          new THREE.Vector2(1.5, 0.19),
          new THREE.Vector2(1.38, 0.23),
          new THREE.Vector2(1.28, 0.19),
          new THREE.Vector2(1.25, 0.04),
          new THREE.Vector2(0.0, 0.04)
        ];
        const caseGeo = new THREE.LatheGeometry(lathePts, 72);
        const caseMesh = new THREE.Mesh(caseGeo, metalMat);
        caseMesh.rotation.x = Math.PI / 2;
        caseMesh.castShadow = true;
        caseMesh.receiveShadow = true;
        watchGroup.add(caseMesh);

        const backCap = createCurvedCapGeometry(4.4, 1.33, true);
        const backDomeMesh = new THREE.Mesh(backCap.geo, lidSurfaceMat);
        backDomeMesh.rotation.x = -Math.PI / 2;
        backDomeMesh.position.z = -0.18 + backCap.rimOffset;
        backDomeMesh.castShadow = true;
        backDomeMesh.receiveShadow = true;
        watchGroup.add(backDomeMesh);

        const beadGeo = new THREE.SphereGeometry(0.025, 10, 10);
        for (let b = 0; b < 56; b += 1) {
          const ang = (b * Math.PI * 2) / 56;
          if (b % 14 === 0) {
            const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.05, 0), gemMat);
            gem.position.set(Math.sin(ang) * 1.38, Math.cos(ang) * 1.38, 0.23);
            watchGroup.add(gem);
          } else {
            const bead = new THREE.Mesh(beadGeo, accentMetalMat);
            bead.position.set(Math.sin(ang) * 1.38, Math.cos(ang) * 1.38, 0.225);
            watchGroup.add(bead);
          }
        }

        const crownGroup = new THREE.Group();
        crownGroup.position.set(0, 1.54, 0.02);

        const stemMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.22, 24), metalMat);
        stemMesh.position.y = 0.05;
        crownGroup.add(stemMesh);

        const crownBody = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.23, 0.16, 28), metalMat);
        crownBody.position.y = 0.21;
        crownGroup.add(crownBody);

        const ribGeo = new THREE.BoxGeometry(0.03, 0.15, 0.045);
        for (let r = 0; r < 16; r += 1) {
          const a = (r * Math.PI * 2) / 16;
          const rib = new THREE.Mesh(ribGeo, accentMetalMat);
          rib.position.set(Math.sin(a) * 0.24, 0.21, Math.cos(a) * 0.24);
          rib.rotation.y = a;
          crownGroup.add(rib);
        }

        const bowMesh = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.048, 16, 48), metalMat);
        bowMesh.position.y = 0.38;
        bowMesh.scale.set(1.06, 0.9, 1);
        crownGroup.add(bowMesh);
        watchGroup.add(crownGroup);

        const dialMat = new THREE.MeshStandardMaterial({
          map: dialTex,
          roughness: 0.94,
          metalness: 0.0,
          envMapIntensity: 0.0
        });
        const dialMesh = new THREE.Mesh(new THREE.CircleGeometry(1.26, 72), dialMat);
        dialMesh.position.z = 0.042;
        dialMesh.receiveShadow = true;
        watchGroup.add(dialMesh);

        const handAssembly = new THREE.Group();
        watchGroup.add(handAssembly);

        const handShape = new THREE.Shape();
        handShape.moveTo(0, 1.14);
        handShape.lineTo(-0.026, 0.32);
        handShape.lineTo(-0.042, 0.04);
        handShape.lineTo(-0.032, -0.26);
        handShape.lineTo(0, -0.44);
        handShape.lineTo(0.032, -0.34);
        handShape.lineTo(0.042, 0.04);
        handShape.lineTo(0.026, 0.32);
        handShape.closePath();

        const handGeo = new THREE.ExtrudeGeometry(handShape, {
          depth: 0.016,
          bevelEnabled: true,
          bevelThickness: 0.004,
          bevelSize: 0.004,
          bevelSegments: 2
        });
        const handMesh = new THREE.Mesh(handGeo, handMat);
        handMesh.position.z = 0.072;
        handMesh.castShadow = true;
        handAssembly.add(handMesh);

        const wingsGroup = new THREE.Group();
        wingsGroup.position.z = 0.09;

        const wingMat = new THREE.MeshStandardMaterial({
          map: bfTex,
          emissiveMap: bfTex,
          emissive: 0xffffff,
          emissiveIntensity: isLightInit ? 0.08 : 0.24,
          metalness: 0.55,
          roughness: 0.22,
          side: THREE.DoubleSide
        });

        function buildSideWing(sign) {
          const wg = new THREE.Group();

          // Cánh trên vươn chéo lên góc đỉnh vuông vức như bướm Morpho
          const upper = new THREE.Shape();
          upper.moveTo(0.024 * sign, 0.08);
          upper.lineTo(0.16 * sign, 0.24);
          upper.quadraticCurveTo(0.36 * sign, 0.43, 0.53 * sign, 0.43);
          upper.lineTo(0.56 * sign, 0.35);
          upper.lineTo(0.52 * sign, 0.25);
          upper.lineTo(0.53 * sign, 0.19);
          upper.lineTo(0.49 * sign, 0.11);
          upper.lineTo(0.47 * sign, 0.04);
          upper.quadraticCurveTo(0.38 * sign, -0.04, 0.24 * sign, -0.04);
          upper.lineTo(0.026 * sign, 0.0);
          upper.closePath();

          // Cánh dưới góc cạnh, mép gợn sóng nhẹ
          const lower = new THREE.Shape();
          lower.moveTo(0.026 * sign, 0.0);
          lower.lineTo(0.28 * sign, -0.03);
          lower.lineTo(0.4 * sign, -0.08);
          lower.lineTo(0.42 * sign, -0.15);
          lower.lineTo(0.38 * sign, -0.21);
          lower.lineTo(0.39 * sign, -0.27);
          lower.lineTo(0.32 * sign, -0.33);
          lower.lineTo(0.26 * sign, -0.39);
          lower.lineTo(0.16 * sign, -0.4);
          lower.lineTo(0.09 * sign, -0.34);
          lower.quadraticCurveTo(0.04 * sign, -0.22, 0.022 * sign, -0.11);
          lower.closePath();

          [upper, lower].forEach(function (shp) {
            const g = new THREE.ShapeGeometry(shp, 18);
            const pos = g.attributes.position;
            const uvs = g.attributes.uv;
            for (let i = 0; i < pos.count; i += 1) {
              const x = pos.getX(i);
              const y = pos.getY(i);
              const u = Math.min(Math.max(Math.abs(x) / 0.58, 0), 1);
              const v = Math.min(Math.max((y + 0.46) / 0.94, 0), 1);
              uvs.setXY(i, u, v);
            }
            const m = new THREE.Mesh(g, wingMat);
            m.castShadow = true;
            wg.add(m);
          });

          wg.rotation.y = sign > 0 ? -0.1 : 0.1;
          return wg;
        }

        const leftWing = buildSideWing(-1);
        const rightWing = buildSideWing(1);
        wingsGroup.add(leftWing);
        wingsGroup.add(rightWing);
        handAssembly.add(wingsGroup);

        const jewelPin = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 16), gemMat);
        jewelPin.position.z = 0.098;
        handAssembly.add(jewelPin);

        const domeCap = createCurvedCapGeometry(6.8, 1.26, false);
        const domeMat = new THREE.MeshBasicMaterial({
          map: glassTex,
          transparent: true,
          opacity: 0.75,
          depthWrite: false
        });
        const domeMesh = new THREE.Mesh(domeCap.geo, domeMat);
        domeMesh.rotation.x = Math.PI / 2;
        domeMesh.position.z = 0.14 - domeCap.rimOffset;
        watchGroup.add(domeMesh);

        const lidPivot = new THREE.Group();
        lidPivot.position.set(-1.38, 0, 0.26);
        watchGroup.add(lidPivot);

        const hingePin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.46, 16), accentMetalMat);
        lidPivot.add(hingePin);

        const lidGroup = new THREE.Group();
        lidGroup.position.set(1.38, 0, 0);
        lidPivot.add(lidGroup);

        const lidRimMesh = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.058, 16, 72), metalMat);
        lidRimMesh.position.z = 0.02;
        lidRimMesh.castShadow = true;
        lidGroup.add(lidRimMesh);

        const lidOuterCap = createCurvedCapGeometry(4.1, 1.35, false);
        const lidOuterMesh = new THREE.Mesh(lidOuterCap.geo, lidSurfaceMat);
        lidOuterMesh.rotation.x = Math.PI / 2;
        lidOuterMesh.position.z = 0.02 - lidOuterCap.rimOffset;
        lidOuterMesh.castShadow = true;
        lidOuterMesh.receiveShadow = true;
        lidGroup.add(lidOuterMesh);

        const lidInnerCap = createCurvedCapGeometry(4.1, 1.33, false);
        const lidInnerMesh = new THREE.Mesh(lidInnerCap.geo, lidInnerMat);
        lidInnerMesh.rotation.x = Math.PI / 2;
        lidInnerMesh.position.z = 0.002 - lidInnerCap.rimOffset;
        lidGroup.add(lidInnerMesh);

        const lidApexZ = 0.02 + (4.1 - lidOuterCap.rimOffset);
        const lidFlower = new THREE.Group();
        lidFlower.position.set(0, 0, lidApexZ + 0.015);
        for (let fl = 0; fl < 8; fl += 1) {
          const fa = (fl * Math.PI * 2) / 8;
          const petal = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), accentMetalMat);
          petal.scale.set(0.55, 1.55, 0.26);
          petal.position.set(Math.sin(fa) * 0.21, Math.cos(fa) * 0.21, -0.006);
          petal.rotation.z = -fa;
          lidFlower.add(petal);
        }
        const lidCenterGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), gemMat);
        lidCenterGem.position.z = 0.036;
        lidFlower.add(lidCenterGem);
        lidGroup.add(lidFlower);

        function resizeRenderer() {
          const rect = canvasEl.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          renderer.setSize(rect.width, rect.height, false);
          camera.aspect = rect.width / rect.height;
          camera.updateProjectionMatrix();
        }
        resizeRenderer();
        if (typeof ResizeObserver !== 'undefined') {
          const ro = new ResizeObserver(resizeRenderer);
          ro.observe(canvasEl);
        }

        let isOpen = false;
        let deckRevealed = false;
        let lidAngle = 0;
        let targetLidAngle = 0;
        let watchPosX = 0;
        let targetWatchPosX = 0;
        let camZ = 7.6;
        let targetCamZ = 7.6;

        let handAngleRad = 0;
        let isPaused = false;
        let isHandDragging = false;
        let lastHandAngle = null;
        let handDragDist = 0;

        let isZoomed = false;
        let rotX = 0.06;
        let rotY = 0;
        let targetRotX = 0.06;
        let targetRotY = 0;
        let zoomCamZ = 7.6;
        let isOrbitDragging = false;
        let lastOrbX = 0;
        let lastOrbY = 0;
        let zoomModalEl = null;

        function hexToRgb(hex) {
          const clean = hex.replace('#', '');
          return [
            parseInt(clean.slice(0, 2), 16),
            parseInt(clean.slice(2, 4), 16),
            parseInt(clean.slice(4, 6), 16)
          ];
        }

        function lerpRgb(cA, cB, t) {
          return [
            Math.round(cA[0] + (cB[0] - cA[0]) * t),
            Math.round(cA[1] + (cB[1] - cA[1]) * t),
            Math.round(cA[2] + (cB[2] - cA[2]) * t)
          ];
        }

        function getHandEraRgb(normAngle) {
          const isLightNow = window.NeuralTheme && window.NeuralTheme.isLight();
          const c1 = hexToRgb(isLightNow ? '#6036a6' : '#cba8ff');
          const c2 = hexToRgb(isLightNow ? '#a62a3d' : '#ff8e99');
          const c3 = hexToRgb(isLightNow ? '#087051' : '#6ef3c5');
          const step = (Math.PI * 2) / 3;

          if (normAngle < step) {
            return lerpRgb(c1, c2, normAngle / step);
          }
          if (normAngle < step * 2) {
            return lerpRgb(c2, c3, (normAngle - step) / step);
          }
          return lerpRgb(c3, c1, (normAngle - step * 2) / step);
        }

        function setLidOpen(openState) {
          isOpen = openState;
          targetLidAngle = isOpen ? -2.28 : 0;
          targetWatchPosX = isOpen ? 0.68 : 0;
          targetCamZ = isOpen ? 8.35 : 7.6;

          if (lidPromptEl) lidPromptEl.hidden = isOpen;
          if (btnLid) {
            btnLid.hidden = isZoomed ? true : !isOpen;
            btnLid.textContent = isOpen ? '✕ Đóng nắp' : '🔓 Mở nắp';
          }
          if (btnPause) btnPause.hidden = isZoomed ? true : !isOpen;

          if (!isOpen) {
            deckRevealed = false;
            belowDeckEl.classList.remove('is-revealed');
            belowDeckEl.hidden = true;
          }
        }

        if (btnLid) {
          btnLid.addEventListener('click', function () {
            setLidOpen(!isOpen);
          });
        }

        if (btnPause) {
          btnPause.addEventListener('click', function () {
            isPaused = !isPaused;
            btnPause.textContent = isPaused ? '▶ Chạy kim' : '⏸ Dừng kim';
          });
        }

        function openZoomModal() {
          if (isZoomed) return;
          isZoomed = true;
          zoomCamZ = isOpen ? 9.0 : 7.6;

          zoomModalEl = document.createElement('div');
          zoomModalEl.className = 'pw3d-zoom-modal';
          zoomModalEl.innerHTML =
            '<div class="pzm-topbar">' +
            '<span class="pzm-title">◈ CHIÊM NGƯỠNG ĐỒNG HỒ QUẢ QUÝT 360°</span>' +
            '<button type="button" class="pzm-close" id="btnPzmClose">✕ Thoát ngắm</button>' +
            '</div>' +
            '<div class="pzm-canvas-host" id="pzmHost"></div>' +
            '<div class="pzm-bar">' +
            '<span class="pzm-hint">↻ Kéo tự do xoay 360° mọi góc · Cuộn hoặc bấm + / − để zoom</span>' +
            '<div class="pzm-actions">' +
            '<button type="button" class="pw3d-btn" id="btnPzmLid">' + (isOpen ? '✕ Đóng nắp' : '🔓 Mở nắp') + '</button>' +
            '<button type="button" class="pw3d-btn" id="btnPzmIn">🔍 +</button>' +
            '<button type="button" class="pw3d-btn" id="btnPzmOut">🔍 −</button>' +
            '<button type="button" class="pw3d-btn" id="btnPzmReset">↺ Mặt trước</button>' +
            '</div></div>';

          document.body.appendChild(zoomModalEl);
          document.body.style.overflow = 'hidden';

          const host = zoomModalEl.querySelector('#pzmHost');
          host.appendChild(canvasEl);
          canvasEl.classList.add('is-in-zoom');
          resizeRenderer();

          const btnZClose = zoomModalEl.querySelector('#btnPzmClose');
          const btnZLid = zoomModalEl.querySelector('#btnPzmLid');
          const btnZIn = zoomModalEl.querySelector('#btnPzmIn');
          const btnZOut = zoomModalEl.querySelector('#btnPzmOut');
          const btnZReset = zoomModalEl.querySelector('#btnPzmReset');

          btnZClose.addEventListener('click', closeZoomModal);
          btnZLid.addEventListener('click', function () {
            setLidOpen(!isOpen);
            btnZLid.textContent = isOpen ? '✕ Đóng nắp' : '🔓 Mở nắp';
            if (isOpen && zoomCamZ < 8.8) zoomCamZ = 9.0;
          });
          btnZIn.addEventListener('click', function () {
            zoomCamZ = Math.max(zoomCamZ - 0.85, 4.6);
          });
          btnZOut.addEventListener('click', function () {
            zoomCamZ = Math.min(zoomCamZ + 0.85, 11.8);
          });
          btnZReset.addEventListener('click', function () {
            targetRotX = 0.06;
            targetRotY = 0;
            zoomCamZ = isOpen ? 9.0 : 7.6;
          });

          zoomModalEl.addEventListener('wheel', function (e) {
            e.preventDefault();
            zoomCamZ = Math.min(Math.max(zoomCamZ + e.deltaY * 0.005, 4.6), 11.8);
          }, { passive: false });
        }

        function closeZoomModal() {
          if (!isZoomed) return;
          isZoomed = false;
          isOrbitDragging = false;
          canvasEl.classList.remove('is-in-zoom', 'is-dragging');

          const stageEl = container.querySelector('.pw3d-stage');
          if (stageEl) stageEl.appendChild(canvasEl);
          if (zoomModalEl) {
            zoomModalEl.remove();
            zoomModalEl = null;
          }
          document.body.style.overflow = '';
          targetRotX = 0.06;
          targetRotY = 0;
          if (btnLid) btnLid.hidden = !isOpen;
          if (btnPause) btnPause.hidden = !isOpen;
          resizeRenderer();
        }

        if (btnZoom) btnZoom.addEventListener('click', openZoomModal);
        document.addEventListener('keydown', function (e) {
          if (e.key === 'Escape' && isZoomed) closeZoomModal();
        });

        canvasEl.addEventListener('pointerdown', function (e) {
          if (e.pointerType === 'mouse' && e.button !== 0) return;

          if (isZoomed) {
            isOrbitDragging = true;
            canvasEl.classList.add('is-dragging');
            lastOrbX = e.clientX;
            lastOrbY = e.clientY;
            try { canvasEl.setPointerCapture(e.pointerId); } catch (_) {}
            return;
          }

          if (!isOpen) {
            isHandDragging = true;
            handDragDist = 0;
            lastOrbX = e.clientX;
            lastOrbY = e.clientY;
            try { canvasEl.setPointerCapture(e.pointerId); } catch (_) {}
            return;
          }

          isHandDragging = true;
          handDragDist = 0;
          lastOrbX = e.clientX;
          lastOrbY = e.clientY;
          canvasEl.classList.add('is-dragging');
          const rect = canvasEl.getBoundingClientRect();
          const watchCenterPctX = 0.5 + (watchPosX / 6.2);
          const dx = e.clientX - (rect.left + rect.width * watchCenterPctX);
          const dy = e.clientY - (rect.top + rect.height * 0.52);
          lastHandAngle = Math.hypot(dx, dy) >= 8 ? Math.atan2(dy, dx) : null;
          try { canvasEl.setPointerCapture(e.pointerId); } catch (_) {}
        });

        canvasEl.addEventListener('pointermove', function (e) {
          if (isZoomed && isOrbitDragging) {
            const dx = e.clientX - lastOrbX;
            const dy = e.clientY - lastOrbY;
            lastOrbX = e.clientX;
            lastOrbY = e.clientY;
            targetRotY += dx * 0.012;
            targetRotX = Math.max(Math.min(targetRotX + dy * 0.012, 1.45), -1.45);
            return;
          }

          if (isHandDragging) {
            handDragDist += Math.hypot(e.clientX - lastOrbX, e.clientY - lastOrbY);
            lastOrbX = e.clientX;
            lastOrbY = e.clientY;
            if (isOpen && handDragDist >= 4) {
              const rect = canvasEl.getBoundingClientRect();
              const watchCenterPctX = 0.5 + (watchPosX / 6.2);
              const dx = e.clientX - (rect.left + rect.width * watchCenterPctX);
              const dy = e.clientY - (rect.top + rect.height * 0.52);
              if (Math.hypot(dx, dy) >= 8) {
                const currAngle = Math.atan2(dy, dx);
                if (lastHandAngle !== null) {
                  const deltaRad = Math.atan2(Math.sin(currAngle - lastHandAngle), Math.cos(currAngle - lastHandAngle));
                  handAngleRad -= deltaRad;
                }
                lastHandAngle = currAngle;
              }
            }
          }
        });

        function endCanvasPointer() {
          if (isZoomed) {
            isOrbitDragging = false;
            canvasEl.classList.remove('is-dragging');
            return;
          }
          if (isHandDragging) {
            if (!isOpen && handDragDist < 10) {
              setLidOpen(true);
            }
            isHandDragging = false;
            lastHandAngle = null;
            canvasEl.classList.remove('is-dragging');
          }
        }
        canvasEl.addEventListener('pointerup', endCanvasPointer);
        canvasEl.addEventListener('pointercancel', endCanvasPointer);

        const themeObs = new MutationObserver(function () {
          if (!canvasEl.isConnected) {
            themeObs.disconnect();
            return;
          }
          const isLightNow = window.NeuralTheme && window.NeuralTheme.isLight();
          const newEng = createFloralEngravingTextures(isLightNow);
          const newDial = createDialTexture(isLightNow);
          const newBf = createButterflyTexture(isLightNow);

          ambientLight.intensity = isLightNow ? 0.42 : 0.58;
          keyLight.intensity = isLightNow ? 1.28 : 1.85;

          lidSurfaceMat.map = newEng.map;
          lidSurfaceMat.bumpMap = newEng.bumpMap;
          lidSurfaceMat.needsUpdate = true;
          engTex.map.dispose();
          engTex.bumpMap.dispose();
          engTex = newEng;

          dialMat.map = newDial;
          dialMat.envMapIntensity = 0.0;
          dialMat.needsUpdate = true;
          dialTex.dispose();
          dialTex = newDial;

          wingMat.map = newBf;
          wingMat.emissiveMap = newBf;
          wingMat.emissiveIntensity = isLightNow ? 0.08 : 0.24;
          wingMat.needsUpdate = true;
          bfTex.dispose();
          bfTex = newBf;

          handMat.color.setHex(
            isLightNow ? (isChronos ? 0x0c1b2e : 0x291608) : (isChronos ? 0x8ce4ff : 0xffe29a)
          );
          handMat.metalness = isLightNow ? 0.12 : 0.78;
          handMat.roughness = isLightNow ? 0.42 : 0.2;
          handMat.envMapIntensity = isLightNow ? 0.12 : 1.0;

          metalMat.color.setHex(
            isLightNow ? (isChronos ? 0xc2d0e0 : 0xc6985e) : (isChronos ? 0xd2deec : 0xdfb780)
          );
        });
        themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-color-mode'] });

        let lastTime = performance.now();

        function animate3D(now) {
          if (!canvasEl.isConnected) {
            themeObs.disconnect();
            if (zoomModalEl) {
              zoomModalEl.remove();
              document.body.style.overflow = '';
            }
            envRT.dispose();
            engTex.map.dispose();
            engTex.bumpMap.dispose();
            dialTex.dispose();
            bfTex.dispose();
            glassTex.dispose();
            caseGeo.dispose();
            backCap.geo.dispose();
            lidOuterCap.geo.dispose();
            lidInnerCap.geo.dispose();
            beadGeo.dispose();
            handGeo.dispose();
            domeCap.geo.dispose();
            metalMat.dispose();
            accentMetalMat.dispose();
            handMat.dispose();
            lidSurfaceMat.dispose();
            lidInnerMat.dispose();
            gemMat.dispose();
            dialMat.dispose();
            wingMat.dispose();
            domeMat.dispose();
            renderer.dispose();
            try { renderer.forceContextLoss(); } catch (_) {}
            return;
          }

          const dt = Math.min((now - lastTime) / 1000, 0.1);
          lastTime = now;

          if (!isPaused && !isHandDragging) {
            handAngleRad += 0.28 * dt;
            if (handAngleRad > Math.PI * 20) handAngleRad -= Math.PI * 20;
          }
          handAssembly.rotation.z = handAngleRad;

          const norm = ((handAngleRad % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
          const eraRgb = getHandEraRgb(norm);
          const isLightNow = window.NeuralTheme && window.NeuralTheme.isLight();
          const baseTextRgb = isLightNow ? [23, 33, 51] : [238, 244, 252];
          const tintTextRgb = lerpRgb(baseTextRgb, eraRgb, isLightNow ? 0.18 : 0.24);

          belowDeckEl.style.setProperty('--loc-accent', 'rgb(' + eraRgb[0] + ',' + eraRgb[1] + ',' + eraRgb[2] + ')');
          belowDeckEl.style.setProperty('--loc-line', 'rgba(' + eraRgb[0] + ',' + eraRgb[1] + ',' + eraRgb[2] + ',0.45)');
          belowDeckEl.style.setProperty('--loc-text', 'rgb(' + tintTextRgb[0] + ',' + tintTextRgb[1] + ',' + tintTextRgb[2] + ')');

          let nextEra = 0;
          if (norm >= Math.PI / 3 && norm < Math.PI) nextEra = 1;
          else if (norm >= Math.PI && norm < (Math.PI * 5) / 3) nextEra = 2;

          if (nextEra !== activeEraIdx) {
            activeEraIdx = nextEra;
            if (deckRevealed) {
              renderLocationDetail(selectedCoordIdx, activeEraIdx, true);
            }
          }

          lidAngle += (targetLidAngle - lidAngle) * Math.min(dt * 6.5, 1);
          lidPivot.rotation.y = lidAngle;

          if (isOpen && !deckRevealed && lidAngle < -1.53) {
            deckRevealed = true;
            belowDeckEl.hidden = false;
            void belowDeckEl.offsetWidth;
            belowDeckEl.classList.add('is-revealed');
            renderLocationDetail(selectedCoordIdx, activeEraIdx, false);
          }

          if (!isZoomed) {
            targetRotX = 0.06;
            targetRotY = 0;
            watchPosX += (targetWatchPosX - watchPosX) * Math.min(dt * 6.5, 1);
            camZ += (targetCamZ - camZ) * Math.min(dt * 6.5, 1);
            watchGroup.position.x = watchPosX;
            camera.position.z = camZ;
          } else {
            const zoomCenterX = isOpen ? 0.62 : 0;
            watchGroup.position.x += (zoomCenterX - watchGroup.position.x) * Math.min(dt * 8, 1);
            camera.position.z += (zoomCamZ - camera.position.z) * Math.min(dt * 8, 1);
          }

          rotX += (targetRotX - rotX) * Math.min(dt * 8, 1);
          rotY += (targetRotY - rotY) * Math.min(dt * 8, 1);
          watchGroup.rotation.x = rotX;
          watchGroup.rotation.y = rotY;

          const flap = 0.08 + Math.sin(now * 0.0026) * 0.02;
          leftWing.rotation.y = flap;
          rightWing.rotation.y = -flap;

          renderer.render(scene, camera);
          requestAnimationFrame(animate3D);
        }

        requestAnimationFrame(animate3D);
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
            '<div class="fc-core-orb" aria-hidden="true">' + getCoreIconSvg(fc.tone, fc.symbol) + '</div>' +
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

      if (block.type === 'map-explorer') {
        const zones = block.zones || [];
        if (!zones.length) return;

        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        const explorer = document.createElement('div');
        explorer.className = 'map-explorer';

        const axis = document.createElement('div');
        axis.className = 'map-axis';

        const inspector = document.createElement('div');
        inspector.className = 'map-inspector';

        let activeZoneIdx = 0;
        let activeSpotIdx = 0;

        if (options && options.focusZoneId) {
          const foundZone = zones.findIndex(function (z) { return z.id === options.focusZoneId; });
          if (foundZone >= 0) {
            activeZoneIdx = foundZone;
            if (options.focusSpotId && Array.isArray(zones[foundZone].spots)) {
              const foundSpot = zones[foundZone].spots.findIndex(function (sp) { return sp.id === options.focusSpotId; });
              if (foundSpot >= 0) activeSpotIdx = foundSpot;
            }
          }
        }

        function buildSpotContent(spot) {
          if (!spot) return '';
          let sHtml = '<h4 class="mi-spot-title">' + formatRichText(spot.title) + '</h4>';
          if (Array.isArray(spot.paragraphs)) {
            spot.paragraphs.forEach(function (p) {
              sHtml += '<p class="mi-spot-p">' + formatRichText(p) + '</p>';
            });
          }
          if (Array.isArray(spot.bullets)) {
            sHtml += '<ul class="modal-list">';
            spot.bullets.forEach(function (b) {
              sHtml += '<li>' + formatRichText(b) + '</li>';
            });
            sHtml += '</ul>';
          }
          if (spot.callout) {
            sHtml += renderCalloutHtml(spot.callout);
          }
          return sHtml;
        }

        function renderZoneInspector(zone, spotIndex) {
          const spots = zone.spots || [];
          const activeSpot = spots[spotIndex] || spots[0];

          let html = '<div class="mi-zone-wrap" id="miZoneWrap">';
          html += '<div class="mi-head">';
          if (zone.badge) html += '<span class="mi-badge">' + escapeHtml(zone.badge) + '</span>';
          html += '<h4 class="mi-title">' + formatRichText(zone.title) + '</h4>';
          if (zone.subtitle) html += '<p class="mi-subtitle">' + formatRichText(zone.subtitle) + '</p>';
          if (zone.overview) html += '<p class="mi-overview">' + formatRichText(zone.overview) + '</p>';
          html += '</div>';

          if (spots.length) {
            html += '<p class="mi-spots-label">ĐỊA DANH &amp; PHÂN KHU BÊN TRONG</p>';
            html += '<div class="mi-spots-bar">';
            spots.forEach(function (sp, idx) {
              const activeCls = idx === spotIndex ? ' is-active' : '';
              html +=
                '<button type="button" class="mi-spot-btn' + activeCls + '" data-spot-idx="' + idx + '">' +
                escapeHtml(sp.tabLabel || sp.title) +
                '</button>';
            });
            html += '</div>';
            html += '<div class="mi-spot-panel" id="miSpotPanel">' + buildSpotContent(activeSpot) + '</div>';
          }

          html += '</div>';
          inspector.innerHTML = html;

          const spotBtns = inspector.querySelectorAll('.mi-spot-btn');
          attachSwipeTrack(inspector.querySelector('.mi-spots-bar'));
          const spotPanel = inspector.querySelector('#miSpotPanel');
          spotBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
              const nextSpotIdx = Number(btn.getAttribute('data-spot-idx'));
              if (nextSpotIdx === activeSpotIdx || !spotPanel) return;
              activeSpotIdx = nextSpotIdx;
              spotBtns.forEach(function (b) {
                b.classList.toggle('is-active', Number(b.getAttribute('data-spot-idx')) === activeSpotIdx);
              });
              spotPanel.classList.remove('is-entering');
              spotPanel.classList.add('is-leaving');
              setTimeout(function () {
                spotPanel.innerHTML = buildSpotContent(spots[activeSpotIdx]);
                spotPanel.classList.remove('is-leaving');
                void spotPanel.offsetWidth;
                spotPanel.classList.add('is-entering');
              }, 150);
            });
          });
        }

        const zoneBtns = [];

        function switchZone(nextIdx, forcedDir) {
          if (nextIdx === activeZoneIdx) return;
          const dir = forcedDir || (nextIdx > activeZoneIdx ? 'next' : 'prev');
          activeZoneIdx = nextIdx;
          activeSpotIdx = 0;

          zoneBtns.forEach(function (b, i) {
            b.classList.toggle('is-active', i === activeZoneIdx);
          });

          const activeBtn = zoneBtns[activeZoneIdx];
          if (activeBtn && window.innerWidth <= 880 && activeBtn.scrollIntoView) {
            activeBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          }

          const wrap = inspector.querySelector('#miZoneWrap');
          const isMobileRail = window.innerWidth <= 880;
          const outClass = isMobileRail ? 'is-swing-out-' + dir : 'is-leaving';
          const inClass = isMobileRail ? 'is-swing-in-' + dir : 'is-entering';

          if (wrap) {
            wrap.classList.remove('is-entering', 'is-swing-in-next', 'is-swing-in-prev');
            wrap.classList.add(outClass);
            setTimeout(function () {
              renderZoneInspector(zones[activeZoneIdx], 0);
              const newWrap = inspector.querySelector('#miZoneWrap');
              if (newWrap) {
                void newWrap.offsetWidth;
                newWrap.classList.add(inClass);
              }
            }, 160);
          } else {
            renderZoneInspector(zones[activeZoneIdx], 0);
          }
        }

        zones.forEach(function (z, zIdx) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'map-zone-btn' + (zIdx === activeZoneIdx ? ' is-active' : '');
          btn.innerHTML =
            '<span class="mz-dot" aria-hidden="true"></span>' +
            '<span class="mz-badge">' + escapeHtml(z.badge || '') + '</span>' +
            '<span class="mz-title">' + formatRichText(z.title) + '</span>' +
            (z.brief ? '<span class="mz-brief">' + formatRichText(z.brief) + '</span>' : '');

          btn.addEventListener('click', function () {
            switchZone(zIdx);
          });

          zoneBtns.push(btn);
          axis.appendChild(btn);
        });

        renderZoneInspector(zones[activeZoneIdx], activeSpotIdx);
        explorer.appendChild(axis);
        explorer.appendChild(inspector);
        wrapper.appendChild(explorer);
        target.appendChild(wrapper);
        return;
      }
      if (block.type === 'pill-inspector') {
        const items = block.items || [];
        if (!items.length) return;

        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        mountPillInspector(wrapper, items);
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'network-hub') {
        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        const modeBar = document.createElement('div');
        modeBar.className = 'net-mode-bar';
        modeBar.innerHTML =
          '<button type="button" class="net-mode-btn is-active" data-net-mode="infra">◈ Hạ tầng &amp; Phân quyền</button>' +
          '<button type="button" class="net-mode-btn" data-net-mode="feed">🌐 Bảng tin Trực tiếp</button>';
        wrapper.appendChild(modeBar);

        const stage = document.createElement('div');
        stage.className = 'net-stage';
        wrapper.appendChild(stage);

        let activeMode = 'infra';
        if (options && options.focusNetMode === 'feed') {
          activeMode = 'feed';
        }

        function renderNetStage(mode) {
          stage.innerHTML = '';
          if (mode === 'infra') {
            mountPillInspector(stage, block.infraItems || []);
          } else if (block.thread) {
            stage.innerHTML = renderThreadHtml(block.thread, true);
            const toggleBtn = stage.querySelector('.thread-toggle-btn');
            const collapseBox = stage.querySelector('.thread-replies-collapse');
            if (toggleBtn && collapseBox) {
              const openLabel = toggleBtn.getAttribute('data-open-label') || '💬 Xem bình luận';
              const labelSpan = toggleBtn.querySelector('.tgb-label');
              toggleBtn.addEventListener('click', function () {
                const isOpen = collapseBox.classList.toggle('is-open');
                toggleBtn.classList.toggle('is-open', isOpen);
                if (labelSpan) {
                  labelSpan.textContent = isOpen ? 'Ẩn bình luận' : openLabel;
                }
              });
            }
          }
        }

        const modeBtns = modeBar.querySelectorAll('.net-mode-btn');
        modeBtns.forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-net-mode') === activeMode);
          b.addEventListener('click', function () {
            const nextMode = b.getAttribute('data-net-mode');
            if (nextMode === activeMode) return;
            activeMode = nextMode;
            modeBtns.forEach(function (btn) {
              btn.classList.toggle('is-active', btn.getAttribute('data-net-mode') === activeMode);
            });
            stage.classList.remove('is-entering');
            stage.classList.add('is-leaving');
            setTimeout(function () {
              renderNetStage(activeMode);
              stage.classList.remove('is-leaving');
              void stage.offsetWidth;
              stage.classList.add('is-entering');
            }, 150);
          });
        });

        renderNetStage(activeMode);
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'endings-showcase') {
        const items = block.items || [];
        if (!items.length) return;

        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        const stepper = document.createElement('div');
        stepper.className = 'end-stepper';

        const stage = document.createElement('div');
        stage.className = 'end-stage';

        let activeIdx = 0;

        function renderEndingStage(item) {
          stage.setAttribute('data-end-tone', item.tone || 'bad');

          let html = '<div class="end-head">';
          html += '<div class="end-badges">';
          if (item.badge) html += '<span class="end-badge">' + escapeHtml(item.badge) + '</span>';
          if (item.subtitle) html += '<span class="end-subtag">' + formatRichText(item.subtitle) + '</span>';
          html += '</div>';
          html += '<h4 class="end-title">' + formatRichText(item.title) + '</h4>';
          html += '</div>';

          if (Array.isArray(item.branches) && item.branches.length) {
            if (item.condition) {
              html +=
                '<div class="end-box end-box--full">' +
                '<span class="end-box-label">✦ ĐIỀU KIỆN MỞ KHÓA</span>' +
                '<p class="end-box-text">' + formatRichText(item.condition) + '</p>' +
                '</div>';
            }
            html += '<div class="end-branches-wrap">';
            html += '<div class="end-branches-bar">';
            item.branches.forEach(function (br, bIdx) {
              const act = bIdx === 0 ? ' is-active' : '';
              html +=
                '<button type="button" class="end-branch-btn' + act + '" data-br-idx="' + bIdx + '">' +
                escapeHtml(br.tabLabel) +
                '</button>';
            });
            html += '</div>';
            const firstBr = item.branches[0];
            html +=
              '<div class="end-branch-panel" id="endBranchPanel">' +
              '<h5 class="end-branch-title">' + formatRichText(firstBr.title) + '</h5>' +
              '<p class="end-branch-text">' + formatRichText(firstBr.text) + '</p>' +
              '</div>';
            html += '</div>';
          } else {
            html += '<div class="end-split">';
            if (item.condition) {
              html +=
                '<div class="end-box">' +
                '<span class="end-box-label">✦ ĐIỀU KIỆN KÍCH HOẠT</span>' +
                '<p class="end-box-text">' + formatRichText(item.condition) + '</p>' +
                '</div>';
            }
            if (item.consequence) {
              html +=
                '<div class="end-box">' +
                '<span class="end-box-label">◈ HỆ QUẢ LỊCH SỬ</span>' +
                '<p class="end-box-text">' + formatRichText(item.consequence) + '</p>' +
                '</div>';
            }
            html += '</div>';
          }

          stage.innerHTML = html;

          if (Array.isArray(item.branches) && item.branches.length) {
            attachSwipeTrack(stage.querySelector('.end-branches-bar'));
            const brBtns = stage.querySelectorAll('.end-branch-btn');
            const brPanel = stage.querySelector('#endBranchPanel');
            let activeBrIdx = 0;
            brBtns.forEach(function (btn) {
              btn.addEventListener('click', function () {
                const nextBr = Number(btn.getAttribute('data-br-idx'));
                if (nextBr === activeBrIdx || !brPanel) return;
                activeBrIdx = nextBr;
                brBtns.forEach(function (b, i) {
                  b.classList.toggle('is-active', i === activeBrIdx);
                });
                brPanel.classList.remove('is-entering');
                brPanel.classList.add('is-leaving');
                setTimeout(function () {
                  const targetBr = item.branches[activeBrIdx];
                  brPanel.innerHTML =
                    '<h5 class="end-branch-title">' + formatRichText(targetBr.title) + '</h5>' +
                    '<p class="end-branch-text">' + formatRichText(targetBr.text) + '</p>';
                  brPanel.classList.remove('is-leaving');
                  void brPanel.offsetWidth;
                  brPanel.classList.add('is-entering');
                }, 140);
              });
            });
          }
        }

        const stepBtns = [];
        items.forEach(function (it, idx) {
          if (idx > 0) {
            const arr = document.createElement('span');
            arr.className = 'end-step-arrow';
            arr.setAttribute('aria-hidden', 'true');
            arr.textContent = '▸';
            stepper.appendChild(arr);
          }

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'end-step-btn' + (idx === 0 ? ' is-active' : '');
          btn.setAttribute('data-end-tone', it.tone || 'bad');
          btn.innerHTML =
            '<span class="end-step-num">' + escapeHtml(it.stepNum || '') + '</span>' +
            '<span class="end-step-label">' + escapeHtml(it.stepLabel || it.title) + '</span>';

          btn.addEventListener('click', function () {
            if (idx === activeIdx) return;
            activeIdx = idx;
            stepBtns.forEach(function (b, i) {
              b.classList.toggle('is-active', i === activeIdx);
            });
            stage.classList.remove('is-entering');
            stage.classList.add('is-leaving');
            setTimeout(function () {
              renderEndingStage(items[activeIdx]);
              stage.classList.remove('is-leaving');
              void stage.offsetWidth;
              stage.classList.add('is-entering');
            }, 150);
          });

          stepBtns.push(btn);
          stepper.appendChild(btn);
        });

        renderEndingStage(items[0]);
        wrapper.appendChild(stepper);
        wrapper.appendChild(stage);
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'concentric-loops') {
        const nodes = block.nodes || [];
        if (!nodes.length) return;

        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
        const maxIdx = nodes.length - 1;
        const cx = 180;
        const cy = 180;
        const r0 = 44;
        const rMaxNode = 134;
        const growth = maxIdx > 0 ? Math.pow(rMaxNode / r0, 1 / maxIdx) : 1.17;
        const stepDeg = 60;

        function spiralRadius(t) {
          return r0 * Math.pow(growth, t);
        }

        function buildLogSpiralPath(tStart, tEnd, segments) {
          let d = '';
          for (let s = 0; s <= segments; s += 1) {
            const t = tStart + ((tEnd - tStart) * s) / segments;
            const rad = (t * stepDeg * Math.PI) / 180;
            const r = spiralRadius(t);
            const x = (cx + r * Math.cos(rad)).toFixed(2);
            const y = (cy + r * Math.sin(rad)).toFixed(2);
            d += (s === 0 ? 'M' : ' L') + x + ' ' + y;
          }
          return d;
        }

        function buildLogTicks(tStart, tEnd, stepUnit) {
          let ticks = '';
          const total = Math.round((tEnd - tStart) / stepUnit);
          for (let k = 0; k <= total; k += 1) {
            const t = tStart + k * stepUnit;
            const rad = (t * stepDeg * Math.PI) / 180;
            const rOut = spiralRadius(t);
            const isMajor = Math.abs(t - Math.round(t)) < 0.01;
            const isHalf = Math.abs(t * 2 - Math.round(t * 2)) < 0.01;
            const baseLen = rOut * 0.062;
            const len = isMajor ? baseLen * 1.45 : (isHalf ? baseLen * 1.08 : baseLen * 0.72);
            const rIn = rOut - len;
            const x1 = (cx + rIn * Math.cos(rad)).toFixed(2);
            const y1 = (cy + rIn * Math.sin(rad)).toFixed(2);
            const x2 = (cx + rOut * Math.cos(rad)).toFixed(2);
            const y2 = (cy + rOut * Math.sin(rad)).toFixed(2);

            let op = 0.34;
            if (rOut < 32) op = Math.max(0.08, (rOut - 18) / 40);
            else if (rOut > 152) op = Math.max(0.12, (166 - rOut) / 36);
            else if (isMajor) op = 0.62;

            ticks +=
              '<line class="ls-tick' + (isMajor ? ' is-major' : '') +
              '" style="opacity:' + op.toFixed(2) +
              '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
          }
          return ticks;
        }

        function buildBezelTicks() {
          let out = '';
          for (let k = 0; k < 72; k += 1) {
            const rad = (k * 5 * Math.PI) / 180;
            const isMajor = k % 6 === 0;
            const rIn = isMajor ? 162 : 166;
            const rOut = isMajor ? 172 : 170.5;
            const x1 = (cx + rIn * Math.cos(rad)).toFixed(2);
            const y1 = (cy + rIn * Math.sin(rad)).toFixed(2);
            const x2 = (cx + rOut * Math.cos(rad)).toFixed(2);
            const y2 = (cy + rOut * Math.sin(rad)).toFixed(2);
            out +=
              '<line class="lb-tick' + (isMajor ? ' is-major' : '') +
              '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
          }
          return out;
        }

        const layout = document.createElement('div');
        layout.className = 'loop-layout';

        const stageBox = document.createElement('div');
        stageBox.className = 'loop-stage-box';

        const tOuterMerge = maxIdx + 1.35;
        const astrolabe = document.createElement('div');
        astrolabe.className = 'loop-astrolabe';
        astrolabe.innerHTML =
          '<svg class="loop-spiral-svg" viewBox="0 0 360 360" fill="none" aria-hidden="true">' +
          '<g id="loopBezelGroup">' +
          '<circle class="lb-ring-outer" cx="180" cy="180" r="171"/>' +
          '<circle class="lb-ring-inner" cx="180" cy="180" r="166"/>' +
          buildBezelTicks() +
          '</g>' +
          '<g id="loopSpiralGroup">' +
          '<path class="ls-seg-core-3" d="' + buildLogSpiralPath(-5.8, -3.6, 26) + '"/>' +
          '<path class="ls-seg-core-2" d="' + buildLogSpiralPath(-3.6, -1.5, 26) + '"/>' +
          '<path class="ls-seg-core-1" d="' + buildLogSpiralPath(-1.5, 0.0, 22) + '"/>' +
          '<path class="ls-seg-inner" d="' + buildLogSpiralPath(0.0, 2.0, 34) + '"/>' +
          '<path class="ls-seg-m1" d="' + buildLogSpiralPath(2.0, 2.25, 8) + '"/>' +
          '<path class="ls-seg-m2" d="' + buildLogSpiralPath(2.25, 2.5, 8) + '"/>' +
          '<path class="ls-seg-m3" d="' + buildLogSpiralPath(2.5, 2.75, 8) + '"/>' +
          '<path class="ls-seg-m4" d="' + buildLogSpiralPath(2.75, 3.0, 8) + '"/>' +
          '<path class="ls-seg-outer" d="' + buildLogSpiralPath(3.0, maxIdx, 62) + '"/>' +
          '<path class="ls-seg-merge" d="' + buildLogSpiralPath(maxIdx, tOuterMerge, 22) + '"/>' +
          buildLogTicks(-4.0, tOuterMerge - 0.15, 0.125) +
          '</g>' +
          '</svg>' +
          '<div class="loop-beam" id="loopBeam" aria-hidden="true">' +
          '<span class="lb-notch">▼</span>' +
          '</div>' +
          '<span class="loop-reticle" id="loopReticle" aria-hidden="true"></span>' +
          '<div class="loop-spiral-nodes" id="loopSpiralNodes"></div>' +
          '<div class="loop-center-core" aria-hidden="true">' +
          '<span class="lcc-inf">∞</span>' +
          '<span class="lcc-sub">G.A.I.A</span>' +
          '</div>';

        const inspector = document.createElement('div');
        inspector.className = 'loop-inspector';

        const bezelGroupEl = astrolabe.querySelector('#loopBezelGroup');
        const spiralGroupEl = astrolabe.querySelector('#loopSpiralGroup');
        const nodesLayerEl = astrolabe.querySelector('#loopSpiralNodes');
        const reticleEl = astrolabe.querySelector('#loopReticle');
        const beamEl = astrolabe.querySelector('#loopBeam');

        let virtualIdx = 0;
        let activeIdx = 0;
        let displayedIdx = 0;
        let animRaf = null;
        let fadeDebounceTimer = null;
        let fadeSwapTimer = null;

        const nodeBtns = [];
        nodes.forEach(function (n, idx) {
          const romanText = ROMAN[idx] || n.code || String(idx + 1);
          const scaleRatio = maxIdx > 0 ? idx / maxIdx : 1;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'loop-spiral-node' + (idx === 0 ? ' is-active' : '');
          btn.setAttribute('data-idx', String(idx));
          btn.setAttribute('data-ring', n.ring || 'inner');
          btn.style.setProperty('--roman-scale', scaleRatio.toFixed(3));
          btn.setAttribute('aria-label', romanText + ' — ' + (n.shortLabel || n.title || ''));
          btn.innerHTML =
            '<span class="lsn-dot" aria-hidden="true"></span>' +
            '<span class="lsn-roman">' + escapeHtml(romanText) + '</span>';
          nodesLayerEl.appendChild(btn);
          nodeBtns.push(btn);
        });

        const activePill = document.createElement('div');
        activePill.className = 'loop-active-pill';

        function buildLoopSubContent(sub) {
          if (!sub) return '';
          let sHtml = '';
          if (sub.title) sHtml += '<h5 class="modal-section-title">' + formatRichText(sub.title) + '</h5>';
          if (Array.isArray(sub.paragraphs)) {
            sub.paragraphs.forEach(function (p) {
              sHtml += '<p class="modal-p">' + formatRichText(p) + '</p>';
            });
          }
          if (Array.isArray(sub.bullets)) {
            sHtml += '<ul class="modal-list">';
            sub.bullets.forEach(function (b) {
              sHtml += '<li>' + formatRichText(b) + '</li>';
            });
            sHtml += '</ul>';
          }
          return sHtml;
        }

        function buildLoopBody(node, idx) {
          const romanText = ROMAN[idx] || node.code || '';
          let html = '<div class="loop-inspector-inner" id="loopInspectorInner">';
          html += '<div class="li-head">';
          html += '<div class="li-badges">';
          html += '<span class="li-ring-tag">' + escapeHtml(node.ringLabel || '') + '</span>';
          html += '</div>';
          html += '<h4 class="li-title">' + formatRichText(node.title) + '</h4>';
          if (node.subtitle) html += '<p class="li-subtitle">' + formatRichText(node.subtitle) + '</p>';
          html += '</div>';

          if (Array.isArray(node.subTabs) && node.subTabs.length) {
            html += '<div class="li-subtabs-bar" role="tablist">';
            node.subTabs.forEach(function (st, sIdx) {
              html +=
                '<button type="button" class="li-subtab-btn' + (sIdx === 0 ? ' is-active' : '') + '" data-li-sub="' + sIdx + '">' +
                escapeHtml(st.tabLabel || st.title || ('Mục ' + (sIdx + 1))) +
                '</button>';
            });
            html += '</div>';
            html += '<div class="li-subtab-panel" id="liSubtabPanel">' + buildLoopSubContent(node.subTabs[0]) + '</div>';
          } else {
            html += '<div class="li-body">';
            (node.sections || []).forEach(function (sec) {
              if (sec.title) html += '<h5 class="modal-section-title">' + formatRichText(sec.title) + '</h5>';
              if (Array.isArray(sec.paragraphs)) {
                sec.paragraphs.forEach(function (p) {
                  html += '<p class="modal-p">' + formatRichText(p) + '</p>';
                });
              }
              if (Array.isArray(sec.bullets)) {
                html += '<ul class="modal-list">';
                sec.bullets.forEach(function (b) {
                  html += '<li>' + formatRichText(b) + '</li>';
                });
                html += '</ul>';
              }
            });
            html += '</div>';
          }

          html +=
            '<div class="li-nav">' +
            '<button type="button" class="li-nav-btn" id="btnLoopPrev">◂ Điểm trước</button>' +
            '<button type="button" class="li-nav-btn" id="btnLoopNext">Đi tiếp vòng lặp ▸</button>' +
            '</div>';
          html += '</div>';
          return html;
        }

        function bindInspectorNav(node) {
          const prevBtn = inspector.querySelector('#btnLoopPrev');
          const nextBtn = inspector.querySelector('#btnLoopNext');
          if (prevBtn) {
            prevBtn.addEventListener('click', function () {
              const target = (activeIdx - 1 + nodes.length) % nodes.length;
              animateToIndex(target, true);
            });
          }
          if (nextBtn) {
            nextBtn.addEventListener('click', function () {
              const target = (activeIdx + 1) % nodes.length;
              animateToIndex(target, true);
            });
          }

          const subBar = inspector.querySelector('.li-subtabs-bar');
          const subPanel = inspector.querySelector('#liSubtabPanel');
          if (subBar && subPanel && node && Array.isArray(node.subTabs)) {
            attachSwipeTrack(subBar);
            const subBtns = subBar.querySelectorAll('.li-subtab-btn');
            let activeSubIdx = 0;
            let subTimer = null;

            subBtns.forEach(function (btn) {
              btn.addEventListener('click', function () {
                const nextSubIdx = Number(btn.getAttribute('data-li-sub'));
                if (nextSubIdx === activeSubIdx) return;
                activeSubIdx = nextSubIdx;
                subBtns.forEach(function (b, i) {
                  b.classList.toggle('is-active', i === activeSubIdx);
                });

                clearTimeout(subTimer);
                subPanel.classList.remove('is-entering');
                void subPanel.offsetWidth;
                subPanel.classList.add('is-leaving');
                subTimer = setTimeout(function () {
                  subPanel.innerHTML = buildLoopSubContent(node.subTabs[activeSubIdx]);
                  subPanel.classList.remove('is-leaving');
                  void subPanel.offsetWidth;
                  subPanel.classList.add('is-entering');
                }, 150);
              });
            });
          }
        }

        function updateLoopInspector(idx, animateIn) {
          const node = nodes[idx];
          inspector.setAttribute('data-ring', node.ring || 'inner');
          inspector.innerHTML = buildLoopBody(node, idx);
          bindInspectorNav(node);
          if (animateIn) {
            const inner = inspector.querySelector('#loopInspectorInner');
            if (inner) inner.classList.add('is-fading-in');
          }
        }

        function scheduleContentTransition(targetIdx, delayMs) {
          clearTimeout(fadeDebounceTimer);
          clearTimeout(fadeSwapTimer);

          if (targetIdx === displayedIdx) {
            const inner = inspector.querySelector('#loopInspectorInner');
            if (inner) inner.classList.remove('is-fading-out');
            return;
          }

          fadeDebounceTimer = setTimeout(function () {
            if (!inspector.isConnected) return;
            const inner = inspector.querySelector('#loopInspectorInner');
            if (inner) {
              inner.classList.remove('is-fading-in');
              inner.classList.add('is-fading-out');
            }
            fadeSwapTimer = setTimeout(function () {
              if (!inspector.isConnected) return;
              displayedIdx = targetIdx;
              updateLoopInspector(targetIdx, true);
            }, 350);
          }, delayMs);
        }

        function updateSpiralVisuals() {
          const wheelDeg = -90 - virtualIdx * stepDeg;
          const bezelDeg = -wheelDeg * 0.25;
          const nearest = Math.min(Math.max(Math.round(virtualIdx), 0), maxIdx);
          const nearestNode = nodes[nearest];
          const activeRing = (nearestNode && nearestNode.ring) || 'inner';

          if (spiralGroupEl) {
            spiralGroupEl.setAttribute(
              'transform',
              'rotate(' + wheelDeg.toFixed(2) + ' ' + cx + ' ' + cy + ')'
            );
          }
          if (bezelGroupEl) {
            bezelGroupEl.setAttribute(
              'transform',
              'rotate(' + bezelDeg.toFixed(2) + ' ' + cx + ' ' + cy + ')'
            );
          }

          const clampedV = Math.min(Math.max(virtualIdx, 0), maxIdx);
          const reticleR = spiralRadius(clampedV);
          const reticleTopPct = ((cy - reticleR) / 360) * 100;
          if (reticleEl) {
            reticleEl.style.top = reticleTopPct.toFixed(2) + '%';
            reticleEl.setAttribute('data-ring', activeRing);
          }
          if (beamEl) {
            beamEl.setAttribute('data-ring', activeRing);
          }

          if (nearestNode) {
            const rLabel = ROMAN[nearest] || nearestNode.code || '';
            activePill.setAttribute('data-ring', activeRing);
            activePill.innerHTML =
              '<span class="lap-code">' + escapeHtml(rLabel) + '</span>' +
              '<span class="lap-sep">·</span>' +
              '<span class="lap-name">' + escapeHtml(nearestNode.shortLabel || nearestNode.title || '') + '</span>';
          }

          nodeBtns.forEach(function (btn, i) {
            const baseAngle = i * stepDeg;
            const screenRad = ((baseAngle + wheelDeg) * Math.PI) / 180;
            const r = spiralRadius(i);
            const dotX = ((cx + r * Math.cos(screenRad)) / 360) * 100;
            const dotY = ((cy + r * Math.sin(screenRad)) / 360) * 100;
            const outOff = 11 + i * 0.85;
            const offX = (Math.cos(screenRad) * outOff).toFixed(2);
            const offY = (Math.sin(screenRad) * outOff).toFixed(2);

            btn.style.left = dotX.toFixed(2) + '%';
            btn.style.top = dotY.toFixed(2) + '%';
            btn.classList.toggle('is-active', i === nearest);

            const romanEl = btn.querySelector('.lsn-roman');
            if (romanEl) {
              romanEl.style.transform = 'translate(calc(-50% + ' + offX + 'px), calc(-50% + ' + offY + 'px))';
            }
          });
        }

        function animateToIndex(targetIdx, immediateFade) {
          if (animRaf) cancelAnimationFrame(animRaf);
          const clampedTarget = Math.min(Math.max(targetIdx, 0), maxIdx);
          if (clampedTarget !== activeIdx) {
            activeIdx = clampedTarget;
          }
          scheduleContentTransition(clampedTarget, immediateFade ? 0 : 40);

          const startVal = virtualIdx;
          const delta = clampedTarget - startVal;
          if (Math.abs(delta) < 0.001) {
            virtualIdx = clampedTarget;
            updateSpiralVisuals();
            return;
          }

          const duration = Math.min(360 + Math.abs(delta) * 75, 780);
          const startTime = performance.now();

          function step(now) {
            if (!astrolabe.isConnected) return;
            const t = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            virtualIdx = startVal + delta * eased;
            updateSpiralVisuals();
            if (t < 1) {
              animRaf = requestAnimationFrame(step);
            } else {
              virtualIdx = clampedTarget;
              updateSpiralVisuals();
              animRaf = null;
            }
          }

          animRaf = requestAnimationFrame(step);
        }

        let isDragging = false;
        let lastAngle = null;
        let angleVel = 0;
        let lastTime = 0;
        let totalDist = 0;
        let lastPtrX = 0;
        let lastPtrY = 0;
        let pressedNode = null;

        astrolabe.addEventListener('pointerdown', function (e) {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          if (animRaf) {
            cancelAnimationFrame(animRaf);
            animRaf = null;
          }
          pressedNode = e.target && e.target.closest ? e.target.closest('.loop-spiral-node') : null;
          isDragging = true;
          astrolabe.classList.add('is-dragging');

          const rect = astrolabe.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);
          lastAngle = Math.hypot(dx, dy) >= 14 ? Math.atan2(dy, dx) : null;
          lastPtrX = e.clientX;
          lastPtrY = e.clientY;
          lastTime = performance.now();
          angleVel = 0;
          totalDist = 0;
          try { astrolabe.setPointerCapture(e.pointerId); } catch (_) {}
        });

        astrolabe.addEventListener('pointermove', function (e) {
          if (!isDragging) return;
          const now = performance.now();
          const dt = Math.max(now - lastTime, 1);
          totalDist += Math.hypot(e.clientX - lastPtrX, e.clientY - lastPtrY);
          lastPtrX = e.clientX;
          lastPtrY = e.clientY;

          const rect = astrolabe.getBoundingClientRect();
          const dx = e.clientX - (rect.left + rect.width / 2);
          const dy = e.clientY - (rect.top + rect.height / 2);

          if (Math.hypot(dx, dy) >= 14) {
            const currAngle = Math.atan2(dy, dx);
            if (lastAngle !== null) {
              const deltaRad = Math.atan2(Math.sin(currAngle - lastAngle), Math.cos(currAngle - lastAngle));
              const deltaDeg = (deltaRad * 180) / Math.PI;
              angleVel = deltaDeg / dt;

              const isBeyond = virtualIdx < 0 || virtualIdx > maxIdx;
              const factor = isBeyond ? 0.28 : 1;
              let nextV = virtualIdx - (deltaDeg / stepDeg) * factor;
              if (nextV < -0.35) nextV = -0.35;
              if (nextV > maxIdx + 0.35) nextV = maxIdx + 0.35;

              virtualIdx = nextV;
              updateSpiralVisuals();

              const nearest = Math.min(Math.max(Math.round(virtualIdx), 0), maxIdx);
              if (nearest !== activeIdx) {
                activeIdx = nearest;
                scheduleContentTransition(activeIdx, 80);
              }
            }
            lastAngle = currAngle;
          }
          lastTime = now;
        });

        function finishSpiralDrag() {
          if (!isDragging) return;
          isDragging = false;
          astrolabe.classList.remove('is-dragging');
          lastAngle = null;

          if (totalDist < 7 && pressedNode) {
            const target = Number(pressedNode.getAttribute('data-idx'));
            pressedNode = null;
            animateToIndex(target, true);
            return;
          }

          pressedNode = null;
          const projected = virtualIdx - (angleVel * 95) / stepDeg;
          const target = Math.min(Math.max(Math.round(projected), 0), maxIdx);
          animateToIndex(target, false);
        }

        astrolabe.addEventListener('pointerup', finishSpiralDrag);
        astrolabe.addEventListener('pointercancel', finishSpiralDrag);

        const legend = document.createElement('div');
        legend.className = 'loop-legend';
        legend.innerHTML =
          '<span class="ll-item"><span class="ll-dot ll-dot--inner"></span>Nội Hoàn (I–III)</span>' +
          '<span class="ll-item"><span class="ll-dot ll-dot--outer"></span>Ngoại Hoàn (IV–VIII)</span>';

        const dragHint = document.createElement('p');
        dragHint.className = 'loop-drag-hint';
        dragHint.textContent = '↻ Kéo xoay mặt đồng hồ hoặc chạm số La Mã';

        stageBox.appendChild(astrolabe);
        stageBox.appendChild(activePill);
        stageBox.appendChild(legend);
        stageBox.appendChild(dragHint);
        updateSpiralVisuals();
        updateLoopInspector(0, false);

        layout.appendChild(stageBox);
        layout.appendChild(inspector);
        wrapper.appendChild(layout);
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'physics-lab') {
        const items = block.items || [];
        if (!items.length) return;

        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        const nav = document.createElement('div');
        nav.className = 'phy-nav';

        const stage = document.createElement('div');
        stage.className = 'phy-stage';

        let activeIdx = 0;

        function renderTheoryStage(item) {
          let html = '<div class="phy-head">';
          html += '<div class="phy-head-top">';
          html += '<span class="phy-hero-formula">' + escapeHtml(item.formula || '') + '</span>';
          if (item.subtitle) html += '<span class="phy-subtitle">' + formatRichText(item.subtitle) + '</span>';
          html += '</div>';
          html += '<h4 class="phy-title">' + formatRichText(item.title) + '</h4>';
          html += '</div>';

          html += '<div class="phy-split">';

          html += '<div class="phy-card phy-card--theory">';
          html += '<span class="phy-card-label">⚛ ' + escapeHtml((item.theory && item.theory.label) || 'CƠ SỞ LÝ THUYẾT') + '</span>';
          if (item.theory && item.theory.heading) {
            html += '<h5 class="phy-card-heading">' + formatRichText(item.theory.heading) + '</h5>';
          }
          if (item.theory && Array.isArray(item.theory.paragraphs)) {
            item.theory.paragraphs.forEach(function (p) {
              html += '<p class="modal-p">' + formatRichText(p) + '</p>';
            });
          }
          if (item.theory && Array.isArray(item.theory.bullets)) {
            html += '<ul class="modal-list">';
            item.theory.bullets.forEach(function (b) {
              html += '<li>' + formatRichText(b) + '</li>';
            });
            html += '</ul>';
          }
          html += '</div>';

          html += '<div class="phy-app-card" id="phyAppCard">';
          html += '<button type="button" class="phy-app-trigger" id="btnPhyAppToggle" aria-expanded="false">';
          html += '<div class="phy-app-head">';
          html += '<span class="phy-card-label">◈ ' + escapeHtml((item.application && item.application.label) || 'ỨNG DỤNG VÀO OUROBOROS') + '</span>';
          if (item.application && item.application.heading) {
            html += '<h5 class="phy-card-heading">' + formatRichText(item.application.heading) + '</h5>';
          }
          html += '</div>';
          html += '<span class="phy-app-pill"><span class="pap-text">Xem phân tích</span><span class="phy-app-arrow" aria-hidden="true">▾</span></span>';
          html += '</button>';

          html += '<div class="phy-app-collapse"><div class="phy-app-inner"><div class="phy-app-body">';
          if (item.application && Array.isArray(item.application.paragraphs)) {
            item.application.paragraphs.forEach(function (p) {
              html += '<p class="modal-p">' + formatRichText(p) + '</p>';
            });
          }
          if (item.application && Array.isArray(item.application.bullets)) {
            html += '<ul class="modal-list">';
            item.application.bullets.forEach(function (b) {
              html += '<li>' + formatRichText(b) + '</li>';
            });
            html += '</ul>';
          }
          html += '</div></div></div>';
          html += '</div>';

          html += '</div>';

          if (Array.isArray(item.steps) && item.steps.length) {
            html += '<div class="phy-chain-wrap" id="phyChainWrap">';
            html += '<div class="phy-chain-top">';
            html += '<span class="phy-chain-title">' + escapeHtml(item.stepsTitle || 'CƠ CHẾ VẬN HÀNH') + '</span>';
            html += '<button type="button" class="phy-chain-toggle" id="btnPhyShowAll">☰ Hiện cả 5 bước</button>';
            html += '</div>';
            html += '<div class="phy-chain-bar" id="phyChainBar">';
            item.steps.forEach(function (st, sIdx) {
              if (sIdx > 0) html += '<span class="phy-step-arrow" aria-hidden="true">▸</span>';
              html +=
                '<button type="button" class="phy-step-pill' + (sIdx === 0 ? ' is-active' : '') + '" data-step-idx="' + sIdx + '">' +
                escapeHtml(st.pillLabel) +
                '</button>';
            });
            html += '</div>';
            html += '<div id="phyChainContent"></div>';
            html += '</div>';
          }

          stage.innerHTML = html;

          const appCard = stage.querySelector('#phyAppCard');
          const appToggleBtn = stage.querySelector('#btnPhyAppToggle');
          if (appCard && appToggleBtn) {
            const pillText = appToggleBtn.querySelector('.pap-text');
            appToggleBtn.addEventListener('click', function () {
              const isOpen = appCard.classList.toggle('is-open');
              appToggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
              if (pillText) {
                pillText.textContent = isOpen ? 'Thu gọn' : 'Xem phân tích';
              }
            });
          }

          if (Array.isArray(item.steps) && item.steps.length) {
            const chainBar = stage.querySelector('#phyChainBar');
            attachSwipeTrack(chainBar);
            const chainContent = stage.querySelector('#phyChainContent');
            const toggleAllBtn = stage.querySelector('#btnPhyShowAll');
            const stepBtns = stage.querySelectorAll('.phy-step-pill');
            let activeStep = 0;
            let showAll = false;

            function renderSingleStep(sIdx) {
              const st = item.steps[sIdx];
              chainContent.innerHTML =
                '<div class="phy-step-panel" id="phyStepPanel">' +
                '<h5 class="phy-step-name">' + formatRichText(st.title) + '</h5>' +
                '<p class="modal-p">' + formatRichText(st.text) + '</p>' +
                '</div>';
            }

            function renderAllSteps() {
              let allHtml = '<div class="phy-chain-all">';
              item.steps.forEach(function (st) {
                allHtml +=
                  '<div class="phy-step-panel">' +
                  '<h5 class="phy-step-name">' + formatRichText(st.title) + '</h5>' +
                  '<p class="modal-p">' + formatRichText(st.text) + '</p>' +
                  '</div>';
              });
              allHtml += '</div>';
              chainContent.innerHTML = allHtml;
            }

            renderSingleStep(0);

            stepBtns.forEach(function (btn) {
              btn.addEventListener('click', function () {
                const nextStep = Number(btn.getAttribute('data-step-idx'));
                if (nextStep === activeStep || showAll) return;
                activeStep = nextStep;
                stepBtns.forEach(function (b) {
                  b.classList.toggle('is-active', Number(b.getAttribute('data-step-idx')) === activeStep);
                });
                const panel = chainContent.querySelector('#phyStepPanel');
                if (panel) {
                  panel.classList.remove('is-entering');
                  panel.classList.add('is-leaving');
                  setTimeout(function () {
                    renderSingleStep(activeStep);
                    const nextP = chainContent.querySelector('#phyStepPanel');
                    if (nextP) {
                      void nextP.offsetWidth;
                      nextP.classList.add('is-entering');
                    }
                  }, 140);
                } else {
                  renderSingleStep(activeStep);
                }
              });
            });

            if (toggleAllBtn) {
              toggleAllBtn.addEventListener('click', function () {
                showAll = !showAll;
                chainBar.hidden = showAll;
                toggleAllBtn.textContent = showAll ? '◈ Thu gọn theo từng bước' : '☰ Hiện cả 5 bước';
                if (showAll) {
                  renderAllSteps();
                } else {
                  renderSingleStep(activeStep);
                }
              });
            }
          }
        }

        const navBtns = [];
        items.forEach(function (item, idx) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'phy-btn' + (idx === 0 ? ' is-active' : '');
          btn.innerHTML =
            '<span class="phy-formula">' + escapeHtml(item.formula || '') + '</span>' +
            '<span class="phy-btn-title">' + escapeHtml(item.navLabel || item.title) + '</span>';

          btn.addEventListener('click', function () {
            if (idx === activeIdx) return;
            activeIdx = idx;
            navBtns.forEach(function (b, i) {
              b.classList.toggle('is-active', i === activeIdx);
            });
            stage.classList.remove('is-entering');
            stage.classList.add('is-leaving');
            setTimeout(function () {
              renderTheoryStage(items[activeIdx]);
              stage.classList.remove('is-leaving');
              void stage.offsetWidth;
              stage.classList.add('is-entering');
            }, 150);
          });

          navBtns.push(btn);
          nav.appendChild(btn);
        });

        renderTheoryStage(items[0]);
        wrapper.appendChild(nav);
        wrapper.appendChild(stage);
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'species-codex') {
        const races = block.races || [];
        const zombies = block.zombies || [];

        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        const modeBar = document.createElement('div');
        modeBar.className = 'sc-mode-bar';
        modeBar.innerHTML =
          '<button type="button" class="sc-mode-btn is-active" data-sc-mode="races">✦ Bốn Nhóm Sinh Tồn</button>' +
          '<button type="button" class="sc-mode-btn" data-sc-mode="zombies">◈ Bầy Đàn Zombie</button>';
        wrapper.appendChild(modeBar);

        const stage = document.createElement('div');
        stage.className = 'sc-stage';
        wrapper.appendChild(stage);

        let activeMode = 'races';
        if (options && options.focusScMode === 'zombies') {
          activeMode = 'zombies';
        }

        function renderRacesAccordion() {
          let html = '';
          if (block.racesCallout) {
            html += renderCalloutHtml(block.racesCallout);
          }
          html += '<div class="sc-acc-list" style="margin-top:0.85rem">';
          races.forEach(function (r, idx) {
            html += '<article class="sc-acc-card" data-race-tone="' + escapeHtml(r.tone || 'esper') + '" data-race-idx="' + idx + '">';
            html += '<button type="button" class="sc-acc-trigger" aria-expanded="false">';
            html += '<div class="sc-acc-head">';
            if (r.badge) html += '<span class="sc-acc-badge">' + escapeHtml(r.badge) + '</span>';
            html += '<h4 class="sc-acc-title">' + formatRichText(r.title) + '</h4>';
            if (r.summary) html += '<p class="sc-acc-summary">' + formatRichText(r.summary) + '</p>';
            html += '</div>';
            html += '<span class="sc-acc-pill"><span class="sap-text">Xem chi tiết</span><span class="sc-acc-arrow" aria-hidden="true">▾</span></span>';
            html += '</button>';

            html += '<div class="sc-acc-collapse"><div class="sc-acc-inner"><div class="sc-acc-body">';
            (r.sections || []).forEach(function (sec) {
              html += '<div class="sc-acc-sec">';
              if (sec.title) html += '<h5 class="sc-acc-sec-title">' + formatRichText(sec.title) + '</h5>';
              if (Array.isArray(sec.paragraphs)) {
                sec.paragraphs.forEach(function (p) {
                  html += '<p class="modal-p">' + formatRichText(p) + '</p>';
                });
              }
              if (Array.isArray(sec.bullets)) {
                html += '<ul class="modal-list">';
                sec.bullets.forEach(function (b) {
                  html += '<li>' + formatRichText(b) + '</li>';
                });
                html += '</ul>';
              }
              html += '</div>';
            });
            html += '</div></div></div>';
            html += '</article>';
          });
          html += '</div>';
          stage.innerHTML = html;

          const cards = stage.querySelectorAll('.sc-acc-card');
          cards.forEach(function (card) {
            const trigger = card.querySelector('.sc-acc-trigger');
            const labelEl = card.querySelector('.sap-text');
            if (!trigger) return;
            trigger.addEventListener('click', function () {
              const isOpen = card.classList.toggle('is-open');
              trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
              if (labelEl) labelEl.textContent = isOpen ? 'Thu gọn' : 'Xem chi tiết';
            });
          });
        }

        function renderZombiesHierarchy() {
          let html = '';
          if (block.zombiesCallout) {
            html += renderCalloutHtml(block.zombiesCallout);
          }
          html += '<div class="sc-swarm-wrap" style="margin-top:0.9rem">';
          html += '<div class="sc-swarm-nav">';
          zombies.forEach(function (z, idx) {
            const act = idx === 0 ? ' is-active' : '';
            html +=
              '<button type="button" class="sc-swarm-btn' + act + '" data-z-idx="' + idx + '">' +
              '<span class="ssb-role">' + escapeHtml(z.stepRole || '') + '</span>' +
              '<span class="ssb-name">' + escapeHtml(z.shortName || z.title) + '</span>' +
              '</button>';
          });
          html += '</div>';
          html += '<div class="sc-swarm-stage" id="scSwarmStage"></div>';
          html += '</div>';
          stage.innerHTML = html;

          const swarmStage = stage.querySelector('#scSwarmStage');
          const zBtns = stage.querySelectorAll('.sc-swarm-btn');
          let activeZ = 0;

          function fillZombie(z) {
            if (!z || !swarmStage) return;
            let zHtml = '<div class="sc-swarm-head">';
            if (z.badge) zHtml += '<span class="lc-badge">' + escapeHtml(z.badge) + '</span>';
            zHtml += '<h4 class="sc-swarm-title">' + formatRichText(z.title) + '</h4>';
            if (z.subtitle) zHtml += '<p class="sc-swarm-sub">' + formatRichText(z.subtitle) + '</p>';
            zHtml += '</div>';

            zHtml += '<div class="sc-swarm-split">';
            zHtml += '<div class="sc-swarm-box sc-swarm-box--role">';
            zHtml += '<span class="sc-swarm-box-label">◈ CHỨC NĂNG TRONG BẦY</span>';
            zHtml += '<p class="modal-p">' + formatRichText(z.roleText || '') + '</p>';
            zHtml += '</div>';

            zHtml += '<div class="sc-swarm-box sc-swarm-box--anat">';
            zHtml += '<span class="sc-swarm-box-label">⚛ ĐẶC ĐIỂM GIẢI PHẪU</span>';
            if (Array.isArray(z.anatomyBullets)) {
              zHtml += '<ul class="modal-list">';
              z.anatomyBullets.forEach(function (b) {
                zHtml += '<li>' + formatRichText(b) + '</li>';
              });
              zHtml += '</ul>';
            } else if (z.anatomyText) {
              zHtml += '<p class="modal-p">' + formatRichText(z.anatomyText) + '</p>';
            }
            zHtml += '</div>';
            zHtml += '</div>';

            swarmStage.innerHTML = zHtml;
          }

          fillZombie(zombies[0]);

          zBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
              const nextZ = Number(btn.getAttribute('data-z-idx'));
              if (nextZ === activeZ || !swarmStage) return;
              activeZ = nextZ;
              zBtns.forEach(function (b, i) {
                b.classList.toggle('is-active', i === activeZ);
              });
              swarmStage.classList.remove('is-entering');
              swarmStage.classList.add('is-leaving');
              setTimeout(function () {
                fillZombie(zombies[activeZ]);
                swarmStage.classList.remove('is-leaving');
                void swarmStage.offsetWidth;
                swarmStage.classList.add('is-entering');
              }, 150);
            });
          });
        }

        function renderScStage(mode) {
          if (mode === 'races') {
            renderRacesAccordion();
          } else {
            renderZombiesHierarchy();
          }
        }

        const modeBtns = modeBar.querySelectorAll('.sc-mode-btn');
        modeBtns.forEach(function (b) {
          b.classList.toggle('is-active', b.getAttribute('data-sc-mode') === activeMode);
          b.addEventListener('click', function () {
            const nextMode = b.getAttribute('data-sc-mode');
            if (nextMode === activeMode) return;
            activeMode = nextMode;
            modeBtns.forEach(function (btn) {
              btn.classList.toggle('is-active', btn.getAttribute('data-sc-mode') === activeMode);
            });
            stage.classList.remove('is-entering');
            stage.classList.add('is-leaving');
            setTimeout(function () {
              renderScStage(activeMode);
              stage.classList.remove('is-leaving');
              void stage.offsetWidth;
              stage.classList.add('is-entering');
            }, 150);
          });
        });

        renderScStage(activeMode);
        target.appendChild(wrapper);
        return;
      }
      if (block.type === 'symbiosis-dossier') {
        const chapters = block.chapters || [];
        const branches = block.branches || [];
        const wrap = document.createElement('div');
        wrap.className = 'sym-dossier';

        if (chapters.length) {
          const storyBox = document.createElement('div');
          storyBox.className = 'sym-story-box';
          if (block.storyTitle) {
            storyBox.innerHTML =
              '<div class="block-header" style="margin-bottom:0">' +
              '<h3 class="block-title">' + formatRichText(block.storyTitle) + '</h3>' +
              '<span class="block-hint">Đọc tuần tự 3 chương</span>' +
              '</div>';
          }

          const chapNav = document.createElement('div');
          chapNav.className = 'sym-chapters';
          const chapPanel = document.createElement('div');
          chapPanel.className = 'sym-chap-panel';
          let activeCh = 0;

          function fillChapter(idx) {
            const ch = chapters[idx];
            if (!ch) return;
            let html = '<div class="sym-chap-head">';
            html += '<h4 class="sym-chap-title">' + formatRichText(ch.title) + '</h4>';
            if (ch.subtitle) html += '<span class="sym-chap-sub">' + formatRichText(ch.subtitle) + '</span>';
            html += '</div>';
            if (Array.isArray(ch.paragraphs)) {
              ch.paragraphs.forEach(function (p) {
                html += '<p class="modal-p">' + formatRichText(p) + '</p>';
              });
            }
            if (Array.isArray(ch.bullets)) {
              html += '<ul class="modal-list">';
              ch.bullets.forEach(function (b) {
                html += '<li>' + formatRichText(b) + '</li>';
              });
              html += '</ul>';
            }
            html +=
              '<div class="sym-chap-nav">' +
              '<button type="button" class="li-nav-btn" id="btnSymPrev">◂ Chương trước</button>' +
              '<button type="button" class="li-nav-btn" id="btnSymNext">Chương tiếp ▸</button>' +
              '</div>';
            chapPanel.innerHTML = html;

            const prevBtn = chapPanel.querySelector('#btnSymPrev');
            const nextBtn = chapPanel.querySelector('#btnSymNext');
            if (prevBtn) prevBtn.addEventListener('click', function () { switchChap((activeCh - 1 + chapters.length) % chapters.length); });
            if (nextBtn) nextBtn.addEventListener('click', function () { switchChap((activeCh + 1) % chapters.length); });
          }

          const chBtns = [];
          function switchChap(nextIdx) {
            if (nextIdx === activeCh) return;
            activeCh = nextIdx;
            chBtns.forEach(function (b, i) { b.classList.toggle('is-active', i === activeCh); });
            chapPanel.classList.remove('is-entering');
            chapPanel.classList.add('is-leaving');
            setTimeout(function () {
              fillChapter(activeCh);
              chapPanel.classList.remove('is-leaving');
              void chapPanel.offsetWidth;
              chapPanel.classList.add('is-entering');
            }, 150);
          }

          chapters.forEach(function (ch, idx) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'sym-chap-btn' + (idx === 0 ? ' is-active' : '');
            b.innerHTML =
              '<span class="scb-num">' + escapeHtml(ch.num || '') + '</span>' +
              '<span class="scb-title">' + escapeHtml(ch.tabLabel || ch.title) + '</span>';
            b.addEventListener('click', function () { switchChap(idx); });
            chBtns.push(b);
            chapNav.appendChild(b);
          });

          fillChapter(0);
          storyBox.appendChild(chapNav);
          storyBox.appendChild(chapPanel);
          wrap.appendChild(storyBox);
        }

        if (branches.length) {
          const pSection = document.createElement('div');
          if (block.branchesTitle) {
            pSection.innerHTML =
              '<div class="block-header">' +
              '<h3 class="block-title">' + formatRichText(block.branchesTitle) + '</h3>' +
              '<span class="block-hint">Chuyển Năng lực ⇄ Lập trường trên từng trụ</span>' +
              '</div>';
          }
          const pillarsGrid = document.createElement('div');
          pillarsGrid.className = 'sym-pillars';

          branches.forEach(function (br) {
            const pillar = document.createElement('article');
            pillar.className = 'sym-pillar';
            pillar.setAttribute('data-branch', br.tone || 'nurture');
            pillar.innerHTML =
              '<div class="sym-pillar-top">' +
              getBranchCoreSvg(br.tone) +
              '<span class="sym-p-badge">' + escapeHtml(br.badge || '') + '</span>' +
              '<h4 class="sym-p-title">' + formatRichText(br.title) + '</h4>' +
              '<p class="sym-p-colors">' + escapeHtml(br.colors || '') + '</p>' +
              '</div>' +
              '<div class="sym-p-tabs">' +
              '<button type="button" class="sym-p-tab is-active" data-ptab="power">Năng lực</button>' +
              '<button type="button" class="sym-p-tab" data-ptab="stance">Lập trường</button>' +
              '</div>' +
              '<div class="sym-p-body">' + formatRichText(br.powerText || '') + '</div>';

            const tabs = pillar.querySelectorAll('.sym-p-tab');
            const bodyEl = pillar.querySelector('.sym-p-body');
            let curMode = 'power';
            tabs.forEach(function (t) {
              t.addEventListener('click', function () {
                const next = t.getAttribute('data-ptab');
                if (next === curMode) return;
                curMode = next;
                tabs.forEach(function (tb) { tb.classList.toggle('is-active', tb.getAttribute('data-ptab') === curMode); });
                bodyEl.classList.remove('is-entering');
                bodyEl.classList.add('is-leaving');
                setTimeout(function () {
                  bodyEl.innerHTML = formatRichText(curMode === 'power' ? br.powerText : br.stanceText);
                  bodyEl.classList.remove('is-leaving');
                  void bodyEl.offsetWidth;
                  bodyEl.classList.add('is-entering');
                }, 140);
              });
            });

            pillarsGrid.appendChild(pillar);
          });

          pSection.appendChild(pillarsGrid);
          wrap.appendChild(pSection);
        }

        wrapper.appendChild(wrap);
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'biome-layers') {
        const layers = block.layers || [];
        if (!layers.length) return;

        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        const nav = document.createElement('div');
        nav.className = 'biome-nav';
        const stage = document.createElement('div');
        stage.className = 'biome-stage';
        let activeLayer = 0;

        function fillLayer(layer) {
          let html = '<div class="biome-head">';
          html += '<h4 class="biome-title">' + formatRichText(layer.title) + '</h4>';
          if (layer.subtitle) html += '<span class="biome-sub">' + formatRichText(layer.subtitle) + '</span>';
          html += '</div>';
          html += '<div class="biome-grid">';
          (layer.entries || []).forEach(function (en) {
            html +=
              '<div class="biome-card">' +
              '<div class="bc-top">' +
              (en.icon ? '<span class="bc-icon">' + escapeHtml(en.icon) + '</span>' : '') +
              (en.badge ? '<span class="bc-badge">' + escapeHtml(en.badge) + '</span>' : '') +
              '</div>' +
              '<h5 class="bc-name">' + formatRichText(en.name) + '</h5>' +
              '<p class="bc-text">' + formatRichText(en.text) + '</p>' +
              '</div>';
          });
          html += '</div>';
          stage.innerHTML = html;
        }

        const btns = [];
        layers.forEach(function (ly, idx) {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'biome-btn' + (idx === 0 ? ' is-active' : '');
          b.innerHTML = '<span>' + escapeHtml(ly.pillLabel || ly.title) + '</span>';
          b.addEventListener('click', function () {
            if (idx === activeLayer) return;
            activeLayer = idx;
            btns.forEach(function (btn, i) { btn.classList.toggle('is-active', i === activeLayer); });
            stage.classList.remove('is-entering');
            stage.classList.add('is-leaving');
            setTimeout(function () {
              fillLayer(layers[activeLayer]);
              stage.classList.remove('is-leaving');
              void stage.offsetWidth;
              stage.classList.add('is-entering');
            }, 150);
          });
          btns.push(b);
          nav.appendChild(b);
        });

        fillLayer(layers[0]);
        wrapper.appendChild(nav);
        attachSwipeTrack(nav);
        wrapper.appendChild(stage);
        target.appendChild(wrapper);
        return;
      }

      if (block.type === 'branch-tree') {
        const branches = block.branches || [];
        if (branches.length < 2) return;

        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        const treeWrap = document.createElement('div');
        treeWrap.className = 'br-tree-wrap';

        const diagram = document.createElement('div');
        diagram.className = 'br-diagram';

        const rootNode = document.createElement('div');
        rootNode.className = 'br-root-node';
        rootNode.innerHTML =
          '<span class="br-root-tag">' + escapeHtml(block.rootTag || '') + '</span>' +
          '<p class="br-root-title">' + formatRichText(block.rootTitle || '') + '</p>';
        diagram.appendChild(rootNode);

        const c0 = branches[0].color || '#ff8e99';
        const c1 = branches[1].color || '#6ef3c5';
        const svgWrap = document.createElement('div');
        svgWrap.style.width = '100%';
        svgWrap.innerHTML =
          '<svg class="br-wires-svg" id="brWiresSvg" viewBox="0 0 600 64" fill="none" aria-hidden="true">' +
          '<path class="br-wire-base" id="brBase0" d="M300 0 C300 34, 146 30, 146 64"/>' +
          '<path class="br-wire-base" id="brBase1" d="M300 0 C300 34, 454 30, 454 64"/>' +
          '<path class="br-wire-halo is-active" id="brHalo0" pathLength="100" style="--wire-color:' + escapeHtml(c0) + '" d="M300 0 C300 34, 146 30, 146 64"/>' +
          '<path class="br-wire-halo" id="brHalo1" pathLength="100" style="--wire-color:' + escapeHtml(c1) + '" d="M300 0 C300 34, 454 30, 454 64"/>' +
          '<path class="br-wire-glow is-active" id="brWire0" pathLength="100" style="--wire-color:' + escapeHtml(c0) + '" d="M300 0 C300 34, 146 30, 146 64"/>' +
          '<path class="br-wire-glow" id="brWire1" pathLength="100" style="--wire-color:' + escapeHtml(c1) + '" d="M300 0 C300 34, 454 30, 454 64"/>' +
          '</svg>';
        diagram.appendChild(svgWrap);

        const nodesRow = document.createElement('div');
        nodesRow.className = 'br-nodes-row';

        const stage = document.createElement('div');
        stage.className = 'br-stage';

        let activeIdx = 0;

        function syncWireCoordinates() {
          const svg = svgWrap.querySelector('#brWiresSvg');
          if (!svg) return;
          const w = Math.max(svgWrap.getBoundingClientRect().width, 260);
          const h = window.innerWidth <= 640 ? 48 : 64;
          const cx = w / 2;
          const lx = w * 0.242;
          const rx = w * 0.758;
          const dLeft = 'M' + cx + ' 0 C' + cx + ' ' + (h * 0.52) + ', ' + lx + ' ' + (h * 0.48) + ', ' + lx + ' ' + h;
          const dRight = 'M' + cx + ' 0 C' + cx + ' ' + (h * 0.52) + ', ' + rx + ' ' + (h * 0.48) + ', ' + rx + ' ' + h;

          svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
          ['#brBase0', '#brHalo0', '#brWire0'].forEach(function (sel) {
            const p = svg.querySelector(sel);
            if (p) p.setAttribute('d', dLeft);
          });
          ['#brBase1', '#brHalo1', '#brWire1'].forEach(function (sel) {
            const p = svg.querySelector(sel);
            if (p) p.setAttribute('d', dRight);
          });
        }

        function fillBranchStage(br) {
          stage.style.setProperty('--br-color', br.color || '#7de5ff');
          let html = '<div class="br-stage-head">';
          if (br.badge) html += '<span class="br-stage-badge">' + escapeHtml(br.badge) + '</span>';
          html += '<h4 class="br-stage-title">' + formatRichText(br.title) + '</h4>';
          if (br.subtitle) html += '<p class="br-stage-sub">' + formatRichText(br.subtitle) + '</p>';
          html += '</div>';

          (br.sections || []).forEach(function (sec) {
            if (sec.title) html += '<h5 class="modal-section-title">' + formatRichText(sec.title) + '</h5>';
            if (Array.isArray(sec.paragraphs)) {
              sec.paragraphs.forEach(function (p) {
                html += '<p class="modal-p">' + formatRichText(p) + '</p>';
              });
            }
            if (Array.isArray(sec.bullets)) {
              html += '<ul class="modal-list">';
              sec.bullets.forEach(function (b) {
                html += '<li>' + formatRichText(b) + '</li>';
              });
              html += '</ul>';
            }
            if (Array.isArray(sec.subOutcomes)) {
              html += '<div class="br-sub-grid">';
              sec.subOutcomes.forEach(function (so) {
                html +=
                  '<div class="br-sub-card">' +
                  '<span class="br-sub-label">' + escapeHtml(so.label) + '</span>' +
                  '<p class="br-sub-text">' + formatRichText(so.text) + '</p>' +
                  '</div>';
              });
              html += '</div>';
            }
          });

          if (br.destination) {
            html += '<div class="br-dest-bar">' + formatRichText(br.destination) + '</div>';
          }
          stage.innerHTML = html;
        }

        const wirePairs = [
          [svgWrap.querySelector('#brHalo0'), svgWrap.querySelector('#brWire0')],
          [svgWrap.querySelector('#brHalo1'), svgWrap.querySelector('#brWire1')]
        ];
        const branchBtns = [];

        function activateBranch(idx) {
          if (idx === activeIdx) return;
          activeIdx = idx;

          branchBtns.forEach(function (b, i) {
            b.classList.toggle('is-active', i === activeIdx);
          });

          wirePairs.forEach(function (pair, i) {
            pair.forEach(function (p) {
              if (!p) return;
              p.classList.remove('is-active');
              if (i === activeIdx) {
                void p.getBoundingClientRect();
                p.classList.add('is-active');
              }
            });
          });

          stage.classList.remove('is-entering');
          stage.classList.add('is-leaving');
          setTimeout(function () {
            fillBranchStage(branches[activeIdx]);
            stage.classList.remove('is-leaving');
            void stage.offsetWidth;
            stage.classList.add('is-entering');
          }, 160);
        }

        branches.forEach(function (br, idx) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'br-node-btn' + (idx === 0 ? ' is-active' : '');
          btn.style.setProperty('--br-color', br.color || '#7de5ff');
          btn.style.setProperty('--br-glow', br.glow || 'rgba(125,229,255,0.2)');
          btn.innerHTML =
            '<span class="br-node-tag">' + escapeHtml(br.shortTag || '') + '</span>' +
            '<span class="br-node-title">' + formatRichText(br.shortTitle || br.title) + '</span>' +
            (br.shortSub ? '<span class="br-node-sub">' + formatRichText(br.shortSub) + '</span>' : '');

          btn.addEventListener('click', function () {
            activateBranch(idx);
          });

          branchBtns.push(btn);
          nodesRow.appendChild(btn);
        });

        diagram.appendChild(nodesRow);
        fillBranchStage(branches[0]);

        treeWrap.appendChild(diagram);
        treeWrap.appendChild(stage);
        wrapper.appendChild(treeWrap);
        target.appendChild(wrapper);

        requestAnimationFrame(syncWireCoordinates);
        if (typeof ResizeObserver !== 'undefined') {
          const ro = new ResizeObserver(syncWireCoordinates);
          ro.observe(svgWrap);
        }
        return;
      }
      
      if (block.type === 'calendar-almanac') {
        const eras = block.eras || [];
        if (!eras.length) return;

        if (block.title) {
          const header = document.createElement('div');
          header.className = 'block-header';
          header.innerHTML =
            '<h3 class="block-title">' + formatRichText(block.title) + '</h3>' +
            (block.hint ? '<span class="block-hint">' + escapeHtml(block.hint) + '</span>' : '');
          wrapper.appendChild(header);
        }

        const eraNav = document.createElement('div');
        eraNav.className = 'cal-era-nav';

        const stage = document.createElement('div');
        stage.className = 'cal-dial-card';

        let activeEra = 0;

        function fillEraStage(era) {
          const unlocked = options && options.isClassifiedUnlocked;
          const milestones = era.milestones || [];
          if (!milestones.length) return;

          const maxIdx = milestones.length - 1;
          let virtualIdx = Math.min(Math.max(era.initialIndex || 0, 0), maxIdx);
          let activeIdx = Math.round(virtualIdx);

          let html = '<div class="cal-sheet-head">';
          html += '<span class="cal-sheet-title">' + escapeHtml(era.sheetTitle || '') + '</span>';
          if (era.sheetSub) html += '<span class="cal-sheet-sub">' + escapeHtml(era.sheetSub) + '</span>';
          html += '</div>';

          html += '<div class="cal-dial-stage">';
          html += '<div class="cal-dial-wheel" id="calDialWheel" aria-label="Đĩa thời gian kéo xoay">';
          html += '<span class="cal-dial-aura" id="calDialAura" aria-hidden="true"></span>';
          html += '<svg class="cal-dial-svg" id="calDialSvg" aria-hidden="true"></svg>';
          html += '<span class="cal-dial-focal" id="calDialFocal" aria-hidden="true"><span class="cal-dial-needle"></span></span>';
          html += '<div class="cal-dial-nodes" id="calDialNodes"></div>';
          html += '</div>';

          html += '<div class="cal-dial-info" id="calDialInfo"></div>';
          html += '</div>';

          if (era.footerNote) {
            html +=
              '<div class="cal-dial-foot">' +
              '<p class="cdf-text">' + formatRichText(era.footerNote) + '</p>' +
              '</div>';
          }

          stage.innerHTML = html;

          const wheelEl = stage.querySelector('#calDialWheel');
          const auraEl = stage.querySelector('#calDialAura');
          const svgEl = stage.querySelector('#calDialSvg');
          const focalEl = stage.querySelector('#calDialFocal');
          const nodesWrap = stage.querySelector('#calDialNodes');
          const infoEl = stage.querySelector('#calDialInfo');
          if (!wheelEl || !svgEl || !focalEl || !nodesWrap || !infoEl) return;

          const nodeItems = [];
          milestones.forEach(function (ms, idx) {
            const isSealed = Boolean(ms.requireUnlock && !unlocked);
            const node = document.createElement('button');
            node.type = 'button';
            node.className = 'cal-dial-node';
            node.setAttribute('data-idx', String(idx));
            node.setAttribute('data-tone', isSealed ? 'sealed' : (ms.tone || 'cyan'));
            node.innerHTML =
              '<span class="cdn-dot" aria-hidden="true"></span>' +
              '<span class="cdn-label">' +
              '<span class="cdn-num">' + escapeHtml(ms.code || '') + '</span>' +
              '<span class="cdn-tag">' + escapeHtml(isSealed ? (ms.lockedTag || 'Niêm phong') : (ms.shortTag || '')) + '</span>' +
              '</span>';
            nodesWrap.appendChild(node);
            nodeItems.push(node);
          });

          function renderInfoPanel(idx, animate) {
            const ms = milestones[idx];
            if (!ms) return;
            const isSealed = Boolean(ms.requireUnlock && !unlocked);
            const tone = isSealed ? 'sealed' : (ms.tone || 'cyan');

            infoEl.setAttribute('data-tone', tone);
            stage.setAttribute('data-dial-tone', tone);

            let iHtml = '<div class="cdi-inner">';
            iHtml += '<div class="cdi-hero">';
            iHtml += '<span class="cdi-hero-num">' + escapeHtml(ms.code || '') + '</span>';
            iHtml += '<div class="cdi-hero-meta">';
            iHtml += '<div class="cdi-badges">';
            if (isSealed) {
              iHtml += '<span class="cdi-date-pill">◈ NIÊM PHONG</span>';
            } else {
              if (ms.dateLabel) iHtml += '<span class="cdi-date-pill">' + escapeHtml(ms.dateLabel) + '</span>';
              if (ms.badge) iHtml += '<span class="cdi-badge">' + escapeHtml(ms.badge) + '</span>';
            }
            iHtml += '</div>';
            iHtml += '<h4 class="cdi-title">' + formatRichText(isSealed ? (ms.sealedTitle || ms.title) : ms.title) + '</h4>';
            iHtml += '</div></div>';

            iHtml += '<div class="cdi-body">';
            if (isSealed) {
              iHtml += '<p class="cdi-text">' + formatRichText(ms.sealedText || '') + '</p>';
            } else {
              if (Array.isArray(ms.months) && ms.months.length) {
                iHtml += '<div class="cdi-months">';
                ms.months.forEach(function (mo) {
                  iHtml += '<span class="cdi-month-chip">' + escapeHtml(mo) + '</span>';
                });
                iHtml += '</div>';
              }
              if (Array.isArray(ms.paragraphs)) {
                ms.paragraphs.forEach(function (p) {
                  iHtml += '<p class="cdi-text">' + formatRichText(p) + '</p>';
                });
              }
              if (Array.isArray(ms.bullets)) {
                iHtml += '<ul class="modal-list">';
                ms.bullets.forEach(function (b) {
                  iHtml += '<li>' + formatRichText(b) + '</li>';
                });
                iHtml += '</ul>';
              }
            }
            iHtml += '</div>';
            iHtml += '</div>';

            infoEl.innerHTML = iHtml;
            if (animate) {
              const inner = infoEl.querySelector('.cdi-inner');
              if (inner) inner.classList.add('is-switching');
            }
          }

          let geom = { isMobile: false, cx: -138, cy: 165, r: 212, stepDeg: 18 };
          let tickGroupEl = null;

          function buildTicksSvg(cx, cy, r) {
            let tHtml = '<g id="calDialTickGroup">';
            for (let k = 0; k < 80; k += 1) {
              const rad = (k * 4.5 * Math.PI) / 180;
              const isMajor = k % 4 === 0;
              const rIn = isMajor ? r - 8 : r - 4;
              const rOut = r;
              const x1 = (cx + rIn * Math.cos(rad)).toFixed(2);
              const y1 = (cy + rIn * Math.sin(rad)).toFixed(2);
              const x2 = (cx + rOut * Math.cos(rad)).toFixed(2);
              const y2 = (cy + rOut * Math.sin(rad)).toFixed(2);
              tHtml +=
                '<line class="cds-tick' + (isMajor ? ' is-major' : '') +
                '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
            }
            tHtml += '</g>';
            return tHtml;
          }

          function buildFocalArcPath(cx, cy, r, startDeg, endDeg) {
            const a1 = (startDeg * Math.PI) / 180;
            const a2 = (endDeg * Math.PI) / 180;
            const x1 = (cx + r * Math.cos(a1)).toFixed(2);
            const y1 = (cy + r * Math.sin(a1)).toFixed(2);
            const x2 = (cx + r * Math.cos(a2)).toFixed(2);
            const y2 = (cy + r * Math.sin(a2)).toFixed(2);
            return 'M' + x1 + ' ' + y1 + ' A' + r + ' ' + r + ' 0 0 1 ' + x2 + ' ' + y2;
          }

          function computeGeometry() {
            const rect = wheelEl.getBoundingClientRect();
            const w = Math.max(rect.width, 220);
            const h = Math.max(rect.height, 110);
            const isMobile = window.innerWidth <= 760;

            if (isMobile) {
              const r = 235;
              const cx = w / 2;
              const cy = r + 76;
              geom = { isMobile: true, cx: cx, cy: cy, r: r, stepDeg: 18 };
              svgEl.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
              svgEl.innerHTML =
                '<circle class="cds-dash" cx="' + cx + '" cy="' + cy + '" r="' + (r + 13) + '"/>' +
                '<circle class="cds-track" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' +
                buildTicksSvg(cx, cy, r) +
                '<path class="cds-focal-arc" d="' + buildFocalArcPath(cx, cy, r, -116, -64) + '"/>';
              focalEl.style.left = cx + 'px';
              focalEl.style.top = (cy - r) + 'px';
              if (auraEl) {
                auraEl.style.left = cx + 'px';
                auraEl.style.top = (cy - r) + 'px';
              }
            } else {
              const r = 212;
              const cx = -138;
              const cy = h / 2;
              geom = { isMobile: false, cx: cx, cy: cy, r: r, stepDeg: 18 };
              svgEl.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
              svgEl.innerHTML =
                '<circle class="cds-dash" cx="' + cx + '" cy="' + cy + '" r="' + (r + 13) + '"/>' +
                '<circle class="cds-track" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>' +
                buildTicksSvg(cx, cy, r) +
                '<path class="cds-focal-arc" d="' + buildFocalArcPath(cx, cy, r, -26, 26) + '"/>';
              focalEl.style.left = (cx + r) + 'px';
              focalEl.style.top = cy + 'px';
              if (auraEl) {
                auraEl.style.left = (cx + r) + 'px';
                auraEl.style.top = cy + 'px';
              }
            }

            tickGroupEl = svgEl.querySelector('#calDialTickGroup');
            updateWheelTransforms();
          }

          function updateWheelTransforms() {
            const nearest = Math.min(Math.max(Math.round(virtualIdx), 0), maxIdx);
            if (tickGroupEl) {
              const tickAngle = -virtualIdx * geom.stepDeg;
              tickGroupEl.setAttribute(
                'transform',
                'rotate(' + tickAngle.toFixed(2) + ' ' + geom.cx + ' ' + geom.cy + ')'
              );
            }

            nodeItems.forEach(function (node, i) {
              const diff = i - virtualIdx;
              const deg = diff * geom.stepDeg;
              const rot = geom.isMobile ? (deg - 90) : deg;
              const absDist = Math.abs(diff);
              const opacity = Math.max(0, 1 - absDist * 0.31);
              const scale = Math.max(0.76, 1 - absDist * 0.1);

              node.style.transform =
                'translate3d(' + geom.cx + 'px, ' + geom.cy + 'px, 0) ' +
                'rotate(' + rot.toFixed(2) + 'deg) ' +
                'translateX(' + geom.r + 'px)';
              node.style.opacity = opacity.toFixed(3);
              node.style.pointerEvents = opacity < 0.08 ? 'none' : 'auto';
              node.classList.toggle('is-active', i === nearest);

              const label = node.querySelector('.cdn-label');
              if (label) {
                label.style.transform = geom.isMobile
                  ? 'translate(-50%, -50%) rotate(90deg) scale(' + scale.toFixed(3) + ')'
                  : 'translateY(-50%) scale(' + scale.toFixed(3) + ')';
              }
            });
          }

          let animRaf = null;

          function animateToIndex(targetIdx, customDuration) {
            if (animRaf) cancelAnimationFrame(animRaf);
            const clampedTarget = Math.min(Math.max(targetIdx, 0), maxIdx);
            if (clampedTarget !== activeIdx) {
              activeIdx = clampedTarget;
              renderInfoPanel(activeIdx, true);
            }

            const startVal = virtualIdx;
            const delta = clampedTarget - startVal;
            if (Math.abs(delta) < 0.001) {
              virtualIdx = clampedTarget;
              updateWheelTransforms();
              return;
            }

            const duration = customDuration || 340;
            const startTime = performance.now();

            function step(now) {
              if (!wheelEl.isConnected) return;
              const t = Math.min((now - startTime) / duration, 1);
              const eased = 1 - Math.pow(1 - t, 3);
              virtualIdx = startVal + delta * eased;
              updateWheelTransforms();
              if (t < 1) {
                animRaf = requestAnimationFrame(step);
              } else {
                virtualIdx = clampedTarget;
                updateWheelTransforms();
                animRaf = null;
              }
            }

            animRaf = requestAnimationFrame(step);
          }

          let isDragging = false;
          let startPos = 0;
          let startVirtual = 0;
          let lastPos = 0;
          let lastTime = 0;
          let velocity = 0;
          let totalDist = 0;
          let pressedNode = null;

          wheelEl.addEventListener('pointerdown', function (e) {
            if (e.pointerType === 'mouse' && e.button !== 0) return;
            if (animRaf) {
              cancelAnimationFrame(animRaf);
              animRaf = null;
            }
            pressedNode = e.target && e.target.closest ? e.target.closest('.cal-dial-node') : null;
            isDragging = true;
            wheelEl.classList.add('is-dragging');
            startPos = geom.isMobile ? e.clientX : e.clientY;
            lastPos = startPos;
            lastTime = performance.now();
            velocity = 0;
            totalDist = 0;
            startVirtual = virtualIdx;
            try { wheelEl.setPointerCapture(e.pointerId); } catch (_) {}
          });

          wheelEl.addEventListener('pointermove', function (e) {
            if (!isDragging) return;
            const pos = geom.isMobile ? e.clientX : e.clientY;
            const now = performance.now();
            const dt = Math.max(now - lastTime, 1);
            velocity = (pos - lastPos) / dt;
            totalDist += Math.abs(pos - lastPos);
            lastPos = pos;
            lastTime = now;

            const pxPerStep = geom.isMobile ? 74 : 70;
            let raw = startVirtual - (pos - startPos) / pxPerStep;
            if (raw < 0) raw = Math.max(raw * 0.28, -0.38);
            if (raw > maxIdx) raw = Math.min(maxIdx + (raw - maxIdx) * 0.28, maxIdx + 0.38);

            virtualIdx = raw;
            updateWheelTransforms();

            const nearest = Math.min(Math.max(Math.round(virtualIdx), 0), maxIdx);
            if (nearest !== activeIdx) {
              activeIdx = nearest;
              renderInfoPanel(activeIdx, true);
            }
          });

          function finishDrag() {
            if (!isDragging) return;
            isDragging = false;
            wheelEl.classList.remove('is-dragging');

            if (totalDist < 7 && pressedNode) {
              const target = Number(pressedNode.getAttribute('data-idx'));
              pressedNode = null;
              animateToIndex(target);
              return;
            }

            pressedNode = null;
            const pxPerStep = geom.isMobile ? 74 : 70;
            const projected = virtualIdx - (velocity * 110) / pxPerStep;
            const target = Math.min(Math.max(Math.round(projected), 0), maxIdx);
            animateToIndex(target);
          }

          wheelEl.addEventListener('pointerup', finishDrag);
          wheelEl.addEventListener('pointercancel', finishDrag);

          const targetStart = activeIdx;
          renderInfoPanel(activeIdx, false);
          computeGeometry();

          if (maxIdx > 0) {
            virtualIdx = targetStart - 0.45;
            updateWheelTransforms();
            requestAnimationFrame(function () {
              computeGeometry();
              animateToIndex(targetStart, 520);
            });
          } else {
            requestAnimationFrame(computeGeometry);
          }

          if (typeof ResizeObserver !== 'undefined') {
            const ro = new ResizeObserver(computeGeometry);
            ro.observe(wheelEl);
          }
        }

        if (eras.length > 1) {
          const eraBtns = [];
          eras.forEach(function (er, idx) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'cal-era-btn' + (idx === 0 ? ' is-active' : '');
            btn.innerHTML =
              '<span class="ceb-year">' + escapeHtml(er.yearTag || '') + '</span>' +
              '<span class="ceb-name">' + escapeHtml(er.navTitle || '') + '</span>';

            btn.addEventListener('click', function () {
              if (idx === activeEra) return;
              activeEra = idx;
              eraBtns.forEach(function (b, i) { b.classList.toggle('is-active', i === activeEra); });
              stage.classList.remove('is-entering');
              stage.classList.add('is-leaving');
              setTimeout(function () {
                fillEraStage(eras[activeEra]);
                stage.classList.remove('is-leaving');
                void stage.offsetWidth;
                stage.classList.add('is-entering');
              }, 150);
            });

            eraBtns.push(btn);
            eraNav.appendChild(btn);
          });
          wrapper.appendChild(eraNav);
        }

        fillEraStage(eras[0]);
        wrapper.appendChild(stage);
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
      renderBlocksInto(panel, activeSub.blocks || [], options);
    }

    attachSwipeTrack(container.querySelector('.subtabs-bar'));
    const tabBtns = container.querySelectorAll('.subtab-btn');
    let subTabTimer = null;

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

        clearTimeout(subTabTimer);
        panel.classList.remove('is-entering');
        void panel.offsetWidth;
        panel.classList.add('is-leaving');

        subTabTimer = setTimeout(function () {
          renderBlocksInto(panel, nextSub.blocks || [], options);
          panel.classList.remove('is-leaving');
          void panel.offsetWidth;
          panel.classList.add('is-entering');
          if (typeof options.onSubTabChange === 'function') {
            options.onSubTabChange(nextId);
          }
        }, 220);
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