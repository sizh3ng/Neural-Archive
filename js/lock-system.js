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
      '  <p class="lock-hint">✦ <strong>Gợi ý Mở Khóa (Hint):</strong> Giải mã đại kết cục.</p>' +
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

    if (input) input.focus();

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