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

  function renderGate(container, onSuccess) {
    container.innerHTML =
      '<div class="lock-gate" id="lockGate">' +
      '  <div class="lock-emblem" aria-hidden="true">◈</div>' +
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
      if (unlock(input.value)) {
        feedback.style.color = '#7effd8';
        feedback.textContent = 'Giải mã thành công! Đang mở kho lưu trữ... (✧ω✧)';
        setTimeout(function () {
          if (typeof onSuccess === 'function') onSuccess();
        }, 420);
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