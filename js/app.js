/**
 * DIGITAL SCHOLARSHIP MANAGEMENT SYSTEM (SDG 4)
 * Global Application Core, UI Utilities, Toasts, Modals & State Management
 */

const DSMS = (function () {
  'use strict';

  // Ensure DB is initialized
  if (window.DSMS_DB && typeof window.DSMS_DB.init === 'function') {
    window.DSMS_DB.init(false);
  }

  // --- LocalStorage Store Helpers ---
  function getStore(key, defaultValue = []) {
    try {
      const data = localStorage.getItem('dsms_' + key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
      console.error(`Error reading ${key} from storage:`, e);
      return defaultValue;
    }
  }

  function setStore(key, value) {
    try {
      localStorage.setItem('dsms_' + key, JSON.stringify(value));
    } catch (e) {
      console.error(`Error writing ${key} to storage:`, e);
    }
  }

  // --- Current User & Session Management ---
  function getCurrentUser() {
    try {
      const session = localStorage.getItem('dsms_session');
      return session ? JSON.parse(session) : null;
    } catch (e) {
      return null;
    }
  }

  function setCurrentUser(user) {
    if (user) {
      localStorage.setItem('dsms_session', JSON.stringify(user));
    } else {
      localStorage.removeItem('dsms_session');
    }
  }

  function logout() {
    localStorage.removeItem('dsms_session');
    showToast('You have been logged out successfully.', 'info', 'Logged Out');
    setTimeout(() => {
      // Determine root or sub-pages
      const isPagesDir = window.location.pathname.includes('/pages/');
      window.location.href = isPagesDir ? 'login.html' : 'pages/login.html';
    }, 600);
  }

  // --- Toast Notification Engine ---
  function showToast(message, type = 'info', title = '') {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconClass = 'fa-info-circle';
    if (type === 'success') iconClass = 'fa-check-circle';
    if (type === 'warning') iconClass = 'fa-exclamation-triangle';
    if (type === 'danger') iconClass = 'fa-times-circle';

    const defaultTitles = {
      success: 'Success',
      warning: 'Attention',
      danger: 'Action Error',
      info: 'Notification'
    };

    toast.innerHTML = `
      <i class="fas ${iconClass} toast-icon"></i>
      <div class="toast-content">
        <div class="toast-title">${title || defaultTitles[type] || 'Notification'}</div>
        <p class="toast-message">${message}</p>
      </div>
      <button class="toast-close" aria-label="Close Notification">&times;</button>
    `;

    container.appendChild(toast);

    const closeBtn = toast.querySelector('.toast-close');
    closeBtn.addEventListener('click', () => removeToast(toast));

    const timeoutId = setTimeout(() => {
      removeToast(toast);
    }, 4500);

    function removeToast(el) {
      clearTimeout(timeoutId);
      el.classList.add('toast-hiding');
      setTimeout(() => {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 300);
    }
  }

  // --- Modal Engine ---
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';

    // Auto-bind close buttons
    modal.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.onclick = () => closeModal(modalId);
    });

    // Close on backdrop click
    modal.onclick = (e) => {
      if (e.target === modal) closeModal(modalId);
    };
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('show');
    document.body.style.overflow = '';
  }

  // --- Formatters ---
  function formatINR(amount) {
    if (amount === undefined || amount === null) return '₹0';
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function formatDate(dateStr) {
    if (!dateStr || dateStr === 'Pending' || dateStr === 'Cancelled') return dateStr;
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  // --- URL Query Helpers ---
  function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  // --- Global Initializer for Navbar, Responsive Drawer & Accessibility ---
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Accessibility controls (A-, A, A+)
    let currentFontSizePercent = 100;
    const btnDecrease = document.getElementById('btnFontDecrease');
    const btnReset = document.getElementById('btnFontReset');
    const btnIncrease = document.getElementById('btnFontIncrease');

    if (btnDecrease && btnReset && btnIncrease) {
      btnDecrease.onclick = () => {
        if (currentFontSizePercent > 85) {
          currentFontSizePercent -= 5;
          document.documentElement.style.fontSize = `${currentFontSizePercent}%`;
        }
      };
      btnReset.onclick = () => {
        currentFontSizePercent = 100;
        document.documentElement.style.fontSize = '100%';
      };
      btnIncrease.onclick = () => {
        if (currentFontSizePercent < 120) {
          currentFontSizePercent += 5;
          document.documentElement.style.fontSize = `${currentFontSizePercent}%`;
        }
      };
    }

    // 2. Mobile drawer navigation for public portal
    const mobileToggle = document.getElementById('mobileNavToggle');
    const mobileDrawer = document.getElementById('mobileNavDrawer');
    if (mobileToggle && mobileDrawer) {
      mobileToggle.onclick = () => {
        mobileDrawer.classList.toggle('open');
      };
    }

    // 3. Dashboard responsive sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggleBtn');
    const dashboardSidebar = document.getElementById('dashboardSidebar');
    if (sidebarToggle && dashboardSidebar) {
      sidebarToggle.onclick = () => {
        dashboardSidebar.classList.toggle('sidebar-open');
      };

      // Close when clicking outside on mobile
      document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024 &&
            dashboardSidebar.classList.contains('sidebar-open') &&
            !dashboardSidebar.contains(e.target) &&
            !sidebarToggle.contains(e.target)) {
          dashboardSidebar.classList.remove('sidebar-open');
        }
      });
    }

    // 4. Update session UI in dashboard / public header
    updateSessionUI();
  });

  function updateSessionUI() {
    const user = getCurrentUser();

    // If on dashboard, populate user info cards
    const userNameEl = document.getElementById('sidebarUserName');
    const userRoleEl = document.getElementById('sidebarUserRole');
    const userAvatarEl = document.getElementById('sidebarUserAvatar');

    if (userNameEl && user) {
      userNameEl.textContent = user.name || 'Demo User';
    }
    if (userRoleEl && user) {
      userRoleEl.textContent = user.role.toUpperCase();
    }
    if (userAvatarEl && user) {
      const initials = (user.name || 'U').split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      userAvatarEl.textContent = initials;
    }

    // Topbar notification count
    const notifCountEl = document.getElementById('topbarNotifBadge');
    if (notifCountEl) {
      const notifs = getStore('notifications', []);
      const unreadCount = user ? notifs.filter(n => n.userId === user.id && !n.read).length : 0;
      if (unreadCount > 0) {
        notifCountEl.style.display = 'block';
      } else {
        notifCountEl.style.display = 'none';
      }
    }
  }

  // --- Reset Database Helper for Testing ---
  function resetDemoData() {
    if (confirm('Reset prototype database to initial demo state? All your changes will be restored to defaults.')) {
      if (window.DSMS_DB) {
        window.DSMS_DB.init(true);
        showToast('Demo data successfully restored to defaults.', 'success');
        setTimeout(() => window.location.reload(), 800);
      }
    }
  }

  return {
    getStore,
    setStore,
    getCurrentUser,
    setCurrentUser,
    logout,
    showToast,
    openModal,
    closeModal,
    formatINR,
    formatDate,
    getQueryParam,
    updateSessionUI,
    resetDemoData
  };
})();
