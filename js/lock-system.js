(function () {
  const STORAGE_KEY = 'ouroboros_core_unlocked';
  const SECRET_PHRASE = 'hiệu ứng cánh bướm lượng tử';

  function normalizeText(value) {
    return String(value || '')
      .trim()
      .toLowerCase()
      .normalize('NFC')
      .replace(/\s+/g, ' ');
  }

  function isUnlocked() {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch (err) {
      return false;
    }
  }

  function unlock(inputValue) {
    if (normalizeText(inputValue) === SECRET_PHRASE) {
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch (err) {
        // Bỏ qua nếu trình duyệt chặn storage
      }
      return true;
    }
    return false;
  }

  function relock() {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch (err) {
      // Bỏ qua
    }
  }

  function getButterflyLockSvg() {
    return (
      '<svg class="lock-butterfly-svg" viewBox="0 0 48 48" fill="none" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="lockWingGold" x1="6" y1="10" x2="42" y2="38" gradientUnits="userSpaceOnUse">' +
      '<stop offset="0%" stop-color="#ffe29a"/><stop offset="55%" stop-color="#f6a9cf"/><stop offset="100%" stop-color="#c79eff"/>' +
      '</linearGradient>' +
      '</defs>' +
      '<path d="M24 23 C18.5 13.5, 8.5 10, 6.5 17 C5.5 22.5, 13 26.5, 22 25" fill="rgba(255,226,154,0.18)" stroke="url(#lockWingGold)" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M24 23 C29.5 13.5, 39.5 10, 41.5 17 C42.5 22.5, 35 26.5, 26 25" fill="rgba(255,226,154,0.18)" stroke="url(#lockWingGold)" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M22.5 26 C14.5 27, 10 33.5, 14 38 C17.2 41.2, 22 36, 23.2 29.5" fill="rgba(199,158,255,0.2)" stroke="#c79eff" stroke-width="1.35" stroke-linecap="round"/>' +
      '<path d="M25.5 26 C33.5 27, 38 33.5, 34 38 C30.8 41.2, 26 36, 24.8 29.5" fill="rgba(199,158,255,0.2)" stroke="#c79eff" stroke-width="1.35" stroke-linecap="round"/>' +
      '<path d="M22 22 L12.5 17.5 M26 22 L35.5 17.5" stroke="rgba(255,255,255,0.45)" stroke-width="0.9" stroke-linecap="round"/>' +
      '<circle cx="24" cy="21.5" r="2.2" fill="#ffe29a"/>' +
      '<path d="M24 23.5 L24 31.5" stroke="#fff3d1" stroke-width="1.5" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function renderGate(container, onSuccess) {
    container.innerHTML =
      '<div class="lock-gate" id="lockGate">' +
      '  <div class="lock-seal" aria-hidden="true">' +
      '    <div class="lock-orbit-layer">' +
      '      <span class="lock-orbit lock-orbit--3"></span>' +
      '      <span class="lock-orbit lock-orbit--1"></span>' +
      '      <span class="lock-orbit lock-orbit--2"></span>' +
      '    </div>' +
      '    <div class="lock-butterfly-wrap">' + getButterflyLockSvg() + '</div>' +
      '  </div>' +
      '  <p class="lock-status">[ TRẠNG THÁI: ĐANG KHÓA BỞI GIAO THỨC NHÂN QUẢ ]</p>' +
      '  <h2 class="section-title">Cổng Lưu Trữ Tối Cao</h2>' +
      '  <div class="lock-spoiler">' +
      '    Nơi đây chứa toàn bộ cốt truyện ẩn, nếu tình yêu muốn giải mã thì khoan vào nhé! (♡ˊ͈ ꒳ ˋ͈)' +
      '  </div>' +
      '  <div class="lock-hint-row">' +
      '    <p class="lock-hint">✦ <strong>Gợi ý Mở Khóa (Hint):</strong> Giải mã đại kết cục.</p>' +
      '    <button type="button" class="lock-more-btn" id="btnLockMoreHint">' +
      '      <span class="lmb-text">⌕ Gợi ý thêm</span>' +
      '      <span class="lmb-arrow" aria-hidden="true">▾</span>' +
      '    </button>' +
      '  </div>' +
      '  <div class="lock-deep-collapse" id="lockDeepCollapse">' +
      '    <div class="lock-deep-inner">' +
      '      <div class="lock-deep-box">' +
      '        Hiện tượng kinh điển trong lý thuyết hỗn loạn khi <em>"một cái đập cánh nhỏ tạo ra cơn bão lớn"</em>, nhưng được đặt trong hệ quy chiếu của <strong>vật lý lượng tử</strong> <span>(6 chữ — Cấu trúc mật mã: <code>Hiệu ứng ... ... ... ...</code>)</span>.' +
      '      </div>' +
      '    </div>' +
      '  </div>' +
      '  <form class="lock-form" id="lockForm">' +
      '    <input type="text" class="lock-input" id="lockInput" placeholder="Nhập mật mã khởi nguyên..." autocomplete="off" />' +
      '    <button type="submit" class="lock-submit">Giải mã ▸</button>' +
      '  </form>' +
      '  <p class="lock-feedback" id="lockFeedback" aria-live="polite"></p>' +
      '</div>';

    const gate = document.getElementById('lockGate');
    const form = document.getElementById('lockForm');
    const input = document.getElementById('lockInput');
    const feedback = document.getElementById('lockFeedback');
    const btnMore = document.getElementById('btnLockMoreHint');
    const deepCollapse = document.getElementById('lockDeepCollapse');

    if (input) input.focus();

    if (btnMore && deepCollapse) {
      const labelEl = btnMore.querySelector('.lmb-text');
      btnMore.addEventListener('click', function () {
        const isOpen = deepCollapse.classList.toggle('is-open');
        btnMore.classList.toggle('is-open', isOpen);
        if (labelEl) {
          labelEl.textContent = isOpen ? 'Ẩn gợi ý' : '⌕ Gợi ý thêm';
        }
      });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (gate.classList.contains('is-unlocking')) return;

      if (unlock(input.value)) {
        gate.classList.remove('is-shaking');
        gate.classList.add('is-unlocking');
        feedback.style.color = '#7effd8';
        feedback.textContent = 'Giải mã thành công! Đang mở phong ấn... (✧ω✧)';
        setTimeout(function () {
          if (typeof onSuccess === 'function') onSuccess();
        }, 1550);
      } else {
        feedback.style.color = '#ff9aa6';
        feedback.textContent = '(｡•́︿•̀｡) Mật mã chưa khớp với Giao thức Nhân quả rồi... thử lại nhé!';
        gate.classList.remove('is-shaking');
        void gate.offsetWidth;
        gate.classList.add('is-shaking');
      }
    });
  }

  window.LockSystem = {
    isUnlocked: isUnlocked,
    unlock: unlock,
    relock: relock,
    renderGate: renderGate
  };
})();