(function () {
  const STORAGE_KEY = 'neural_color_mode';

  function getSavedMode() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
    } catch (err) {
      return 'dark';
    }
  }

  function applyMode(mode) {
    const cleanMode = mode === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-color-mode', cleanMode);
    try {
      localStorage.setItem(STORAGE_KEY, cleanMode);
    } catch (err) {
      // Bỏ qua
    }

    const btn = document.getElementById('btnThemeToggle');
    if (btn) {
      btn.textContent = cleanMode === 'light' ? '☀️' : '🌙';
      btn.title = cleanMode === 'light' ? 'Đang ở chế độ Sáng · Bấm để chuyển Tối' : 'Đang ở chế độ Tối · Bấm để chuyển Sáng';
    }
  }

  // Áp dụng ngay trước khi trang vẽ để không bị nháy
  applyMode(getSavedMode());

  window.addEventListener('DOMContentLoaded', function () {
    applyMode(getSavedMode());
    const btn = document.getElementById('btnThemeToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        const current = document.documentElement.getAttribute('data-color-mode');
        applyMode(current === 'light' ? 'dark' : 'light');
      });
    }
  });

  window.NeuralTheme = {
    getMode: function () {
      return document.documentElement.getAttribute('data-color-mode') || 'dark';
    },
    isLight: function () {
      return document.documentElement.getAttribute('data-color-mode') === 'light';
    }
  };
})();