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
            if (sIdx > 0) {
              html +=
                '<span class="evo-arrow" aria-hidden="true">' +
                '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>' +
                '</svg></span>';
            }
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

        const layout = document.createElement('div');
        layout.className = 'loop-layout';

        const stageBox = document.createElement('div');
        stageBox.className = 'loop-stage-box';

        const astrolabe = document.createElement('div');
        astrolabe.className = 'loop-astrolabe';
        astrolabe.innerHTML =
          '<svg class="loop-svg" viewBox="0 0 360 360" fill="none" aria-hidden="true">' +
          '<circle class="loop-ring-spin" cx="180" cy="180" r="146" stroke="rgba(255,226,154,0.22)" stroke-width="1" stroke-dasharray="6 8"/>' +
          '<circle cx="180" cy="180" r="138" stroke="rgba(255,226,154,0.44)" stroke-width="1.5"/>' +
          '<circle class="loop-ring-spin--rev" cx="180" cy="180" r="84" stroke="rgba(116,232,255,0.24)" stroke-width="1" stroke-dasharray="4 6"/>' +
          '<circle cx="180" cy="180" r="76" stroke="rgba(116,232,255,0.48)" stroke-width="1.5"/>' +
          '<path d="M180 22 V338 M22 180 H338" stroke="rgba(164,186,224,0.09)" stroke-width="1"/>' +
          '</svg>' +
          '<div class="loop-center-core" aria-hidden="true">' +
          '<span class="lcc-inf">∞</span>' +
          '<span class="lcc-sub">G.A.I.A</span>' +
          '</div>';

        const inspector = document.createElement('div');
        inspector.className = 'loop-inspector';

        let activeIdx = 0;

        function buildLoopBody(node) {
          let html = '<div class="loop-inspector-inner" id="loopInspectorInner">';
          html += '<div class="li-head">';
          html += '<div class="li-badges">';
          html += '<span class="li-ring-tag">' + escapeHtml(node.ringLabel || '') + '</span>';
          html += '<span class="li-step-count">' + escapeHtml(node.stepMeta || '') + '</span>';
          html += '</div>';
          html += '<h4 class="li-title">' + formatRichText(node.title) + '</h4>';
          if (node.subtitle) html += '<p class="li-subtitle">' + formatRichText(node.subtitle) + '</p>';
          html += '</div>';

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

          html +=
            '<div class="li-nav">' +
            '<button type="button" class="li-nav-btn" id="btnLoopPrev">◂ Điểm trước</button>' +
            '<button type="button" class="li-nav-btn" id="btnLoopNext">Đi tiếp vòng lặp ▸</button>' +
            '</div>';
          html += '</div>';
          return html;
        }

        function updateLoopInspector(idx) {
          const node = nodes[idx];
          inspector.setAttribute('data-ring', node.ring || 'inner');
          inspector.innerHTML = buildLoopBody(node);

          const prevBtn = inspector.querySelector('#btnLoopPrev');
          const nextBtn = inspector.querySelector('#btnLoopNext');
          if (prevBtn) {
            prevBtn.addEventListener('click', function () {
              switchToNode((activeIdx - 1 + nodes.length) % nodes.length);
            });
          }
          if (nextBtn) {
            nextBtn.addEventListener('click', function () {
              switchToNode((activeIdx + 1) % nodes.length);
            });
          }
        }

        const nodeBtns = [];
        function switchToNode(nextIdx) {
          if (nextIdx === activeIdx) return;
          activeIdx = nextIdx;
          nodeBtns.forEach(function (b, i) {
            b.classList.toggle('is-active', i === activeIdx);
          });
          const inner = inspector.querySelector('#loopInspectorInner');
          if (inner) {
            inner.classList.remove('is-entering');
            inner.classList.add('is-leaving');
            setTimeout(function () {
              updateLoopInspector(activeIdx);
              const nextInner = inspector.querySelector('#loopInspectorInner');
              if (nextInner) {
                void nextInner.offsetWidth;
                nextInner.classList.add('is-entering');
              }
            }, 150);
          } else {
            updateLoopInspector(activeIdx);
          }
        }

        nodes.forEach(function (n, idx) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'loop-node' + (idx === 0 ? ' is-active' : '');
          btn.setAttribute('data-ring', n.ring || 'inner');
          btn.setAttribute('data-tag-pos', n.tagPos || 'bottom');
          btn.style.left = n.x + '%';
          btn.style.top = n.y + '%';
          btn.innerHTML =
            '<span class="ln-code">' + escapeHtml(n.code) + '</span>' +
            '<span class="ln-tag">' + escapeHtml(n.shortLabel) + '</span>';

          btn.addEventListener('click', function () {
            switchToNode(idx);
          });

          nodeBtns.push(btn);
          astrolabe.appendChild(btn);
        });

        const legend = document.createElement('div');
        legend.className = 'loop-legend';
        legend.innerHTML =
          '<span class="ll-item"><span class="ll-dot ll-dot--inner"></span>Vòng Trong: Nội Hoàn</span>' +
          '<span class="ll-item"><span class="ll-dot ll-dot--outer"></span>Vòng Ngoài: Ngoại Hoàn</span>';

        stageBox.appendChild(astrolabe);
        stageBox.appendChild(legend);
        updateLoopInspector(0);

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
        stage.className = 'cal-stage';

        let activeEra = 0;

        function pad2(n) {
          return n < 10 ? '0' + n : String(n);
        }

        function buildGregorianMonthHtml(year, monthIdx, titleText, markStart, markZero, showWindow, selYear, selMonth, selDay) {
          const daysCount = new Date(year, monthIdx + 1, 0).getDate();
          const firstDay = new Date(year, monthIdx, 1).getDay();
          const offset = firstDay === 0 ? 6 : firstDay - 1;
          const dows = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

          let mHtml = '<div class="cal-month-mini">';
          mHtml += '<p class="cmm-name">' + escapeHtml(titleText) + '</p>';
          mHtml += '<div class="cmm-grid">';
          dows.forEach(function (d) {
            mHtml += '<span class="cmm-dow">' + d + '</span>';
          });
          for (let e = 0; e < offset; e += 1) {
            mHtml += '<span class="cmm-day is-empty">0</span>';
          }
          for (let day = 1; day <= daysCount; day += 1) {
            let cls = 'cmm-day';
            if (markStart && day === markStart) cls += ' is-mark-start';
            else if (markZero && day === markZero) cls += ' is-mark-zero';
            else if (showWindow) cls += ' is-window';
            if (year === selYear && monthIdx === selMonth && day === selDay) cls += ' is-selected';

            mHtml +=
              '<button type="button" class="' + cls + '" data-cal-y="' + year + '" data-cal-m="' + monthIdx + '" data-cal-d="' + day + '">' +
              pad2(day) +
              '</button>';
          }
          mHtml += '</div></div>';
          return mHtml;
        }

        function fillEraStage(era) {
          const unlocked = options && options.isClassifiedUnlocked;
          let html = '<div class="cal-split">';

          // Khung tờ lịch ở trên
          html += '<div class="cal-sheet" id="calSheetWrap"></div>';

          // Các thẻ thông tin xếp gọn bên dưới từ trên xuống
          html += '<div class="cal-details">';
          (era.cards || []).forEach(function (c) {
            html += '<div class="cal-detail-card">';
            if (c.label) html += '<span class="cdc-label">' + escapeHtml(c.label) + '</span>';
            html += '<h4 class="cdc-title">' + formatRichText(c.title) + '</h4>';
            if (Array.isArray(c.paragraphs)) {
              c.paragraphs.forEach(function (p) {
                html += '<p class="cdc-text">' + formatRichText(p) + '</p>';
              });
            }
            if (Array.isArray(c.bullets)) {
              html += '<ul class="modal-list" style="margin-top:0.3rem">';
              c.bullets.forEach(function (b) {
                html += '<li>' + formatRichText(b) + '</li>';
              });
              html += '</ul>';
            }
            html += '</div>';
          });

          if (era.dawnCard) {
            if (era.requireUnlock && !unlocked) {
              html +=
                '<div class="cal-detail-card is-sealed-card">' +
                '<span class="cdc-label">◈ NIÊM PHONG THEO GIAO THỨC NHÂN QUẢ</span>' +
                '<h4 class="cdc-title">Mốc Chuyển Giao Sau Ngày 30 Tháng Rễ Sâu</h4>' +
                '<p class="cdc-text">Nội dung mốc chuyển giao đặc biệt này sẽ tự động hiển thị sau khi bạn giải mã xong mục <strong>Lưu Trữ Tối Cao</strong>.</p>' +
                '</div>';
            } else {
              html += '<div class="cal-detail-card is-dawn-card">';
              if (era.dawnCard.label) html += '<span class="cdc-label">' + escapeHtml(era.dawnCard.label) + '</span>';
              html += '<h4 class="cdc-title">' + formatRichText(era.dawnCard.title) + '</h4>';
              (era.dawnCard.paragraphs || []).forEach(function (p) {
                html += '<p class="cdc-text">' + formatRichText(p) + '</p>';
              });
              html += '</div>';
            }
          }

          html += '</div></div>';
          stage.innerHTML = html;

          const sheetWrap = stage.querySelector('#calSheetWrap');
          if (!sheetWrap) return;

          if (era.kind === 'aeterna') {
            if (era.allowMultiYear) {
              // Chronos: Chọn đa năm (2145..2148+) & 12 tháng
              let selYear = 2147;
              let selMonth = 10; // Tháng 11 (0-based)
              let selDay = 1;

              function getChronosDayStatus(y, m, d) {
                if (y >= 2148) {
                  return 'CHRONOS // ' + pad2(d) + '/' + pad2(m + 1) + '/' + y + ' (Nhánh 1B · Hậu Khủng Hoảng) — Đại dịch đã bị ngăn chặn, thời gian tiếp diễn tự do.';
                }
                const zeroMs = new Date(2147, 11, 1).getTime();
                const pickMs = new Date(y, m, d).getTime();
                const diff = Math.round((zeroMs - pickMs) / 86400000);
                if (diff > 0) {
                  return 'CHRONOS // ' + pad2(d) + '/' + pad2(m + 1) + '/' + y + ' — Giả lập đếm ngược còn ' + diff + ' ngày trước Ngày Số 0 (01/12/2147).';
                }
                if (diff === 0) {
                  return 'CHRONOS // 01/12/2147 — MỐC 00:00:00 · NGÀY SỐ 0 (Rẽ sang Nhánh 1A Đại dịch hoặc Nhánh 1B Ngăn chặn).';
                }
                return 'CHRONOS // ' + pad2(d) + '/' + pad2(m + 1) + '/2147 — Hậu 01/12/2147 (đã chuyển tiếp sang Năm 1 Thiên Khải hoặc Hậu Khủng Hoảng).';
              }

              function renderChronosAeterna() {
                const years = [2145, 2146, 2147, 2148];
                let sHtml = '<div class="cal-sheet-head">';
                sHtml += '<span class="cal-sheet-title">' + escapeHtml(era.sheetTitle || '') + '</span>';
                sHtml += '<span class="cal-sheet-sub">' + (selYear >= 2148 ? 'Nhánh 1B (2148+)' : 'Năm ' + selYear) + '</span>';
                sHtml += '</div>';

                sHtml += '<div class="cal-controls">';
                sHtml += '<div class="cal-year-pills">';
                years.forEach(function (yr) {
                  const act = yr === selYear ? ' is-active' : '';
                  sHtml += '<button type="button" class="cal-ctrl-btn' + act + '" data-yr="' + yr + '">' + (yr === 2148 ? '2148+' : yr) + '</button>';
                });
                sHtml += '</div>';
                sHtml += '<div class="cal-month-pills">';
                for (let m = 0; m < 12; m += 1) {
                  const actM = m === selMonth ? ' is-active' : '';
                  sHtml += '<button type="button" class="cal-ctrl-btn' + actM + '" data-mo="' + m + '">T' + (m + 1) + '</button>';
                }
                sHtml += '</div></div>';

                const isNov2147 = selYear === 2147 && selMonth === 10;
                const isDec2147 = selYear === 2147 && selMonth === 11;
                const titleM = 'THÁNG ' + (selMonth + 1) + ' / ' + (selYear === 2148 ? '2148+' : selYear);
                sHtml += buildGregorianMonthHtml(
                  selYear,
                  selMonth,
                  titleM,
                  isNov2147 ? 1 : 0,
                  isDec2147 ? 1 : 0,
                  false,
                  selYear,
                  selMonth,
                  selDay
                );

                sHtml += '<div class="cal-status-bar" id="calStatusBar">' + escapeHtml(getChronosDayStatus(selYear, selMonth, selDay)) + '</div>';
                sHtml +=
                  '<div class="cal-legend">' +
                  '<span class="cal-legend-item"><span class="cli-dot" style="background:#9ee8ff"></span>01/11/2147 · Ví dụ mốc 30 ngày</span>' +
                  '<span class="cal-legend-item"><span class="cli-dot" style="background:#ff6b78"></span>01/12/2147 · Ngày Số 0</span>' +
                  '</div>';

                sheetWrap.innerHTML = sHtml;

                sheetWrap.querySelectorAll('[data-yr]').forEach(function (b) {
                  b.addEventListener('click', function () {
                    selYear = Number(b.getAttribute('data-yr'));
                    const maxD = new Date(selYear, selMonth + 1, 0).getDate();
                    if (selDay > maxD) selDay = maxD;
                    renderChronosAeterna();
                  });
                });
                sheetWrap.querySelectorAll('[data-mo]').forEach(function (b) {
                  b.addEventListener('click', function () {
                    selMonth = Number(b.getAttribute('data-mo'));
                    const maxD = new Date(selYear, selMonth + 1, 0).getDate();
                    if (selDay > maxD) selDay = maxD;
                    renderChronosAeterna();
                  });
                });
                sheetWrap.querySelectorAll('[data-cal-d]').forEach(function (b) {
                  b.addEventListener('click', function () {
                    selDay = Number(b.getAttribute('data-cal-d'));
                    renderChronosAeterna();
                  });
                });
              }

              renderChronosAeterna();
            } else {
              // Ouroboros: Cố định 2147 (Tháng 11 & 12)
              let selM = 10;
              let selD = 1;

              function getOuroDayStatus(m, d) {
                if (m === 10) {
                  const left = 31 - d;
                  if (d === 1) return 'Bio-Link Sync: 01/11/2147 — Còn 30 ngày · Khởi đầu đếm ngược, cuối thu mưa axit ở The Roots.';
                  return 'Bio-Link Sync: ' + pad2(d) + '/11/2147 — Còn ' + left + ' ngày trước Ngày Số 0 (01/12/2147).';
                }
                if (d === 1) return 'Bio-Link Sync: 01/12/2147 — MỐC 00:00:00 · NGÀY SỐ 0 (Đại dịch bùng phát toàn cầu)!';
                return 'Bio-Link Sync: ' + pad2(d) + '/12/2147 — Hậu Ngày Số 0 (Tuyến 1 sụp đổ hoặc chuyển tiếp).';
              }

              function renderOuroAeterna() {
                let sHtml = '<div class="cal-sheet-head">';
                sHtml += '<span class="cal-sheet-title">' + escapeHtml(era.sheetTitle || '') + '</span>';
                if (era.sheetSub) sHtml += '<span class="cal-sheet-sub">' + escapeHtml(era.sheetSub) + '</span>';
                sHtml += '</div>';

                sHtml += '<div class="cal-aeterna-pair">';
                sHtml += buildGregorianMonthHtml(2147, 10, 'THÁNG 11 / 2147', 1, 0, true, 2147, selM, selD);
                sHtml += buildGregorianMonthHtml(2147, 11, 'THÁNG 12 / 2147', 0, 1, false, 2147, selM, selD);
                sHtml += '</div>';

                sHtml += '<div class="cal-status-bar">' + escapeHtml(getOuroDayStatus(selM, selD)) + '</div>';
                sHtml +=
                  '<div class="cal-legend">' +
                  '<span class="cal-legend-item"><span class="cli-dot" style="background:#9ee8ff"></span>' + escapeHtml(era.startLegend || '01/11/2147') + '</span>' +
                  '<span class="cal-legend-item"><span class="cli-dot" style="background:#ff6b78"></span>01/12/2147 · Ngày Số 0</span>' +
                  '</div>';

                sheetWrap.innerHTML = sHtml;
                sheetWrap.querySelectorAll('[data-cal-d]').forEach(function (b) {
                  b.addEventListener('click', function () {
                    selM = Number(b.getAttribute('data-cal-m'));
                    selD = Number(b.getAttribute('data-cal-d'));
                    renderOuroAeterna();
                  });
                });
              }

              renderOuroAeterna();
            }
          } else if (era.kind === 'apocalypse') {
            let selM = 12;

            function getApocMonthStatus(m) {
              if (m === 12) return 'Tháng 12 · Mùa Tro Lạnh — Ngày 01/12, Năm Thứ 10 Thiên Khải: Kích hoạt Tháp Thanh Tẩy trên đỉnh 600m!';
              if (m === 11) {
                return era.markMonth11
                  ? 'Tháng 11 · Mùa Tro Lạnh — Ngày 01/11 bắt đầu mốc 30 ngày cuối cùng trước kích hoạt Tháp Thanh Tẩy.'
                  : 'Tháng 11 · Mùa Tro Lạnh — Còn 1 tháng trước mốc 01/12 (ví dụ khởi đầu đếm ngược 30 ngày).';
              }
              if (m >= 3 && m <= 9) {
                return 'Tháng ' + m + ' · Mùa Bão Đỏ — Mẫu Thể sinh sản mạnh nhất, Mưa Bào Tử Đỏ trút xuống dày đặc, Rừng Huyết Thực hung hãn.';
              }
              return 'Tháng ' + m + ' · Mùa Tro Lạnh — Mùa đông băng giá, mây tro che mặt trời và đêm Cực Quang Đỏ kéo dài 16h/ngày.';
            }

            function renderApocCal() {
              let sHtml = '<div class="cal-sheet-head">';
              sHtml += '<span class="cal-sheet-title">' + escapeHtml(era.sheetTitle || '') + '</span>';
              if (era.sheetSub) sHtml += '<span class="cal-sheet-sub">' + escapeHtml(era.sheetSub) + '</span>';
              sHtml += '</div>';

              sHtml += '<div class="cal-year-grid">';
              for (let m = 1; m <= 12; m += 1) {
                const isStorm = m >= 3 && m <= 9;
                const season = isStorm ? 'storm' : 'frost';
                let tag = isStorm ? 'Mùa Bão Đỏ' : 'Mùa Tro Lạnh';
                let cls = 'cal-month-tile';
                if (m === 11 && era.markMonth11) {
                  cls += ' is-highlight';
                  tag = '01/11 · 30 ngày cuối';
                }
                if (m === 12) {
                  cls += ' is-highlight';
                  tag = '01/12 · Tháp Thanh Tẩy';
                }
                if (m === selM) cls += ' is-selected';
                sHtml +=
                  '<button type="button" class="' + cls + '" data-season="' + season + '" data-apoc-m="' + m + '">' +
                  '<span class="cmt-num">Tháng ' + m + '</span>' +
                  '<span class="cmt-tag">' + escapeHtml(tag) + '</span>' +
                  '</button>';
              }
              sHtml += '</div>';

              sHtml += '<div class="cal-status-bar">' + escapeHtml(getApocMonthStatus(selM)) + '</div>';
              sHtml +=
                '<div class="cal-legend">' +
                '<span class="cal-legend-item"><span class="cli-dot" style="background:#ff8e99"></span>Mùa Bão Đỏ (T3–T9)</span>' +
                '<span class="cal-legend-item"><span class="cli-dot" style="background:#94a3b8"></span>Mùa Tro Lạnh (T10–T2)</span>' +
                '<span class="cal-legend-item"><span class="cli-dot" style="background:#f4be7e"></span>Mốc Tháp Thanh Tẩy</span>' +
                '</div>';

              sheetWrap.innerHTML = sHtml;
              sheetWrap.querySelectorAll('[data-apoc-m]').forEach(function (b) {
                b.addEventListener('click', function () {
                  selM = Number(b.getAttribute('data-apoc-m'));
                  renderApocCal();
                });
              });
            }

            renderApocCal();
          } else if (era.kind === 'symbiosis') {
            const seasons = era.seasons || [];
            const allMonths = [];
            seasons.forEach(function (sn) {
              (sn.months || []).forEach(function (mo) {
                allMonths.push({ m: mo.m, name: mo.name, seasonName: sn.name });
              });
            });

            let selM = 12;
            let selD = 26;

            function getSymDayStatus(m, d) {
              const mObj = allMonths.find(function (x) { return x.m === m; }) || { name: 'Tháng ' + m, seasonName: '' };
              if (m === 12 && d >= 26) {
                return 'Ngày ' + pad2(d) + ' ' + mObj.name + ' — Tuần Lễ Bình Minh: Cực quang Giếng Trời rực rỡ, thả thuyền hoa trên Hồ Gương Tinh Thể & hòa nhạc Điện Cộng Hưởng.';
              }
              if (m === 12 && d === 1 && era.markDay1) {
                return 'Ngày 01 ' + mObj.name + ', Năm 1.200 — Khởi đầu đếm ngược 30 ngày của Tuyến 3 trước Tuần Lễ Bình Minh.';
              }
              if (m === 1 && d === 1 && era.requireUnlock && unlocked) {
                return 'Ngày 01 ' + mObj.name + ', Năm 01 Kỷ Nguyên Bình Minh — Bình minh đầu xuân đón sinh mệnh tái sinh bước ra thực tại (Tuyến: Hậu Ouroboros)!';
              }
              return 'Ngày ' + pad2(d) + ' ' + mObj.name + ' · Năm 1.200 Lịch Cộng Sinh — Thuộc ' + mObj.seasonName + '.';
            }

            function renderSymCal() {
              const curM = allMonths.find(function (x) { return x.m === selM; }) || { name: 'Tháng Rễ Sâu (T12)', seasonName: 'MÙA TĨNH DƯỠNG' };
              let sHtml = '<div class="cal-sheet-head">';
              sHtml += '<span class="cal-sheet-title">' + escapeHtml(era.sheetTitle || '') + '</span>';
              if (era.sheetSub) sHtml += '<span class="cal-sheet-sub">' + escapeHtml(era.sheetSub) + '</span>';
              sHtml += '</div>';

              sHtml += '<div class="cal-seasons-grid">';
              seasons.forEach(function (sn) {
                sHtml += '<div class="cal-season-box" style="--cs-color:' + escapeHtml(sn.color || '#7df5ce') + '">';
                sHtml += '<span class="csb-name">' + escapeHtml(sn.name) + '</span>';
                sHtml += '<div class="csb-month-pills">';
                (sn.months || []).forEach(function (mo) {
                  const act = mo.m === selM ? ' is-active' : '';
                  sHtml +=
                    '<button type="button" class="csb-month-btn' + act + '" data-sym-m="' + mo.m + '">' +
                    escapeHtml(mo.name) +
                    '</button>';
                });
                sHtml += '</div></div>';
              });
              sHtml += '</div>';

              sHtml += '<div class="cal-sheet-head" style="margin-top:0.2rem">';
              sHtml += '<span class="cal-sheet-title">' + escapeHtml(curM.name.toUpperCase()) + ' (30 NGÀY)</span>';
              sHtml += '<span class="cal-sheet-sub">' + escapeHtml(curM.seasonName) + '</span>';
              sHtml += '</div>';

              sHtml += '<div class="cal-30days">';
              for (let d = 1; d <= 30; d += 1) {
                let dCls = 'c30-day';
                if (selM === 12 && d === 1 && era.markDay1) dCls += ' is-start';
                if (selM === 12 && d >= 26) dCls += ' is-dawn-week';
                if (selM === 1 && d === 1 && era.requireUnlock && unlocked) dCls += ' is-dawn-week';
                if (d === selD) dCls += ' is-selected';
                sHtml += '<button type="button" class="' + dCls + '" data-sym-d="' + d + '">' + pad2(d) + '</button>';
              }
              sHtml += '</div>';

              sHtml += '<div class="cal-status-bar">' + escapeHtml(getSymDayStatus(selM, selD)) + '</div>';
              sHtml +=
                '<div class="cal-legend">' +
                (era.markDay1 ? '<span class="cal-legend-item"><span class="cli-dot" style="background:#7df5ce"></span>01 Tháng Rễ Sâu · Mốc 30 ngày</span>' : '') +
                '<span class="cal-legend-item"><span class="cli-dot" style="background:#ffe29a"></span>26–30 Tháng Rễ Sâu · Tuần Lễ Bình Minh</span>' +
                '</div>';

              sheetWrap.innerHTML = sHtml;
              sheetWrap.querySelectorAll('[data-sym-m]').forEach(function (b) {
                b.addEventListener('click', function () {
                  selM = Number(b.getAttribute('data-sym-m'));
                  selD = selM === 12 ? 26 : 1;
                  renderSymCal();
                });
              });
              sheetWrap.querySelectorAll('[data-sym-d]').forEach(function (b) {
                b.addEventListener('click', function () {
                  selD = Number(b.getAttribute('data-sym-d'));
                  renderSymCal();
                });
              });
            }

            renderSymCal();
          }
        }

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

        fillEraStage(eras[0]);
        wrapper.appendChild(eraNav);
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
          renderBlocksInto(panel, nextSub.blocks || [], options);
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