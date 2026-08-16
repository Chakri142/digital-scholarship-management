/**
 * DIGITAL SCHOLARSHIP MANAGEMENT SYSTEM (SDG 4)
 * Notification Service, Dispatcher & Notification Center View Controller
 */

const DSMS_NOTIF = (function () {
  'use strict';

  // Send a new notification to a specific user
  function sendNotification(userId, title, message, type = 'info', link = '') {
    const notifs = DSMS.getStore('notifications', []);
    const newNotif = {
      id: 'notif-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      userId: userId,
      title: title,
      message: message,
      type: type, // info | success | warning | danger
      date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
      read: false,
      link: link
    };

    notifs.unshift(newNotif);
    DSMS.setStore('notifications', notifs);
    DSMS.updateSessionUI();
    return newNotif;
  }

  // Get notifications for current user
  function getUserNotifications() {
    const user = DSMS.getCurrentUser();
    if (!user) return [];
    const notifs = DSMS.getStore('notifications', []);
    return notifs.filter(n => n.userId === user.id);
  }

  // Mark a notification as read
  function markAsRead(notifId) {
    const notifs = DSMS.getStore('notifications', []);
    const item = notifs.find(n => n.id === notifId);
    if (item) {
      item.read = true;
      DSMS.setStore('notifications', notifs);
      DSMS.updateSessionUI();
    }
  }

  // Mark all notifications as read for current user
  function markAllAsRead() {
    const user = DSMS.getCurrentUser();
    if (!user) return;
    const notifs = DSMS.getStore('notifications', []);
    notifs.forEach(n => {
      if (n.userId === user.id) n.read = true;
    });
    DSMS.setStore('notifications', notifs);
    DSMS.updateSessionUI();
    DSMS.showToast('All notifications marked as read.', 'success');
    renderNotificationsPage();
  }

  // Render Notification Center (pages/notifications.html)
  function renderNotificationsPage(filterType = 'all') {
    const container = document.getElementById('notificationsContainer');
    const emptyState = document.getElementById('notifEmptyState');
    const unreadCountBadge = document.getElementById('notifUnreadBadge');

    if (!container) return;

    const notifs = getUserNotifications();
    const unreadCount = notifs.filter(n => !n.read).length;

    if (unreadCountBadge) {
      unreadCountBadge.textContent = `${unreadCount} Unread`;
      unreadCountBadge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
    }

    let filtered = notifs;
    if (filterType === 'unread') {
      filtered = notifs.filter(n => !n.read);
    } else if (filterType !== 'all') {
      filtered = notifs.filter(n => n.type === filterType);
    }

    if (filtered.length === 0) {
      container.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    container.innerHTML = filtered.map(n => {
      let icon = 'fa-bell';
      let badgeClass = 'badge-info';
      if (n.type === 'success') { icon = 'fa-check-circle'; badgeClass = 'badge-success'; }
      if (n.type === 'warning') { icon = 'fa-exclamation-triangle'; badgeClass = 'badge-warning'; }
      if (n.type === 'danger') { icon = 'fa-times-circle'; badgeClass = 'badge-danger'; }

      return `
        <div class="card mb-3 ${!n.read ? 'border-primary' : ''}" style="transition: all 0.2s ease; ${!n.read ? 'background: #f8fafc; border-left: 4px solid var(--primary-600);' : ''}">
          <div class="card-body d-flex align-items-start gap-3">
            <div class="metric-icon-box ${n.type === 'success' ? 'bg-green-soft' : n.type === 'warning' ? 'bg-yellow-soft' : n.type === 'danger' ? 'bg-red-soft' : 'bg-blue-soft'}" style="width: 42px; height: 42px; font-size: 1.15rem;">
              <i class="fas ${icon}"></i>
            </div>
            <div style="flex: 1;">
              <div class="d-flex align-items-center justify-between flex-wrap gap-1 mb-1">
                <h4 style="font-size: 1.05rem; font-weight: 700; margin: 0; color: var(--primary-900);">
                  ${n.title}
                  ${!n.read ? '<span class="badge badge-primary ms-2" style="font-size: 0.65rem; background: var(--primary-700); color: #fff; padding: 2px 6px; border-radius: 10px;">New</span>' : ''}
                </h4>
                <span class="text-muted" style="font-size: 0.78rem; font-weight: 500;">
                  <i class="far fa-clock"></i> ${n.date}
                </span>
              </div>
              <p style="margin-bottom: 0.85rem; font-size: 0.88rem; color: var(--slate-700); line-height: 1.5;">${n.message}</p>
              <div class="d-flex align-items-center gap-2">
                ${n.link ? `<a href="${n.link}" class="btn btn-sm btn-primary" onclick="DSMS_NOTIF.markAsRead('${n.id}')"><i class="fas fa-external-link-alt"></i> View Details</a>` : ''}
                ${!n.read ? `<button class="btn btn-sm btn-outline" onclick="DSMS_NOTIF.markAsRead('${n.id}'); DSMS_NOTIF.renderNotificationsPage('${filterType}');"><i class="fas fa-check"></i> Mark as read</button>` : ''}
              </div>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  return {
    sendNotification,
    getUserNotifications,
    markAsRead,
    markAllAsRead,
    renderNotificationsPage
  };
})();
