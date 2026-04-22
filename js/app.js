// ============================================================
// COMPLAINT MANAGEMENT SYSTEM — Shared App Utilities
// ============================================================

// ──────────────────────────────────────────
// Active page detection
// ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item[data-page]').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });
});

// ──────────────────────────────────────────
// Toast Notification System
// ──────────────────────────────────────────
function showToast(title, msg = '', type = 'info', duration = 4000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const icons = { info: 'ℹ️', success: '✅', error: '🚨', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type]}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      ${msg ? `<div class="toast-msg">${msg}</div>` : ''}
    </div>
    <span class="toast-close" onclick="this.parentElement.remove()">✕</span>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.4s ease forwards';
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

// ──────────────────────────────────────────
// Notification Bell Panel
// ──────────────────────────────────────────
function initNotifPanel() {
  const btn = document.getElementById('notif-btn');
  const panel = document.getElementById('notif-panel');
  if (!btn || !panel) return;

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !panel.contains(e.target)) {
      panel.classList.remove('show');
    }
  });

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    panel.classList.toggle('show');
  });

  // Render notifications from CMS.notifications
  const notifList = panel.querySelector('#notif-list');
  if (notifList && window.CMS) {
    notifList.innerHTML = CMS.notifications.map(n => `
      <div class="notif-item ${n.unread ? 'unread' : ''}">
        <span class="ni-icon">${n.icon}</span>
        <div class="ni-content">
          <div class="ni-title">${n.title}</div>
          <div class="ni-desc">${n.desc}</div>
          <div class="ni-time">${n.time}</div>
        </div>
      </div>
    `).join('');

    const count = CMS.notifications.filter(n => n.unread).length;
    const dot = document.querySelector('#notif-btn .notif-dot');
    if (dot && count === 0) dot.style.display = 'none';
  }
}

// ──────────────────────────────────────────
// Number Counter Animation
// ──────────────────────────────────────────
function animateCounter(el, target, duration = 1200) {
  if (!el) return;
  const start = 0;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
    el.textContent = Math.round(start + (target - start) * eased);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ──────────────────────────────────────────
// 3D Card Tilt Effect
// ──────────────────────────────────────────
function init3DTilt(selector = '.kpi-card') {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `
        perspective(600px)
        rotateX(${-y * 12}deg)
        rotateY(${x * 12}deg)
        translateY(-6px)
        scale3d(1.02, 1.02, 1.02)
      `;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';
      setTimeout(() => { card.style.transition = ''; }, 500);
    });
  });
}

// ──────────────────────────────────────────
// Skeleton Loader Helpers
// ──────────────────────────────────────────
function skeletonLine(width = '100%', height = '14px', radius = '6px') {
  return `<div style="height:${height};width:${width};background:linear-gradient(90deg,#F1F5F9 25%,#E2E8F0 50%,#F1F5F9 75%);background-size:200%;border-radius:${radius};animation:shimmer 1.5s infinite;" class="skeleton"></div>`;
}

// ──────────────────────────────────────────
// Format helpers
// ──────────────────────────────────────────
function timeAgo(isoString) {
  const diff = (Date.now() - new Date(isoString)) / 1000;
  if (diff < 60) return `${Math.floor(diff)}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

// ──────────────────────────────────────────
// Shared Nav HTML (sidebar)
// ──────────────────────────────────────────
function renderSidebar() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const navItems = [
    { page: 'index.html', icon: '📊', label: 'Dashboard', href: 'index.html' },
    { page: 'complaints.html', icon: '📋', label: 'All Complaints', href: 'complaints.html', badge: null },
    { page: 'submit.html', icon: '✏️', label: 'Submit Complaint', href: 'submit.html' },
    { page: 'analytics.html', icon: '📈', label: 'Analytics', href: 'analytics.html' },
    { page: 'system-design.html', icon: '🏗️', label: 'System Design', href: 'system-design.html' },
  ];

  const openCount = window.CMS ? CMS.getStats().open : 0;

  const html = `
    <div class="sidebar-logo">
      <div class="logo-icon">🎯</div>
      <div class="logo-text">ComplaintHub<span>Management System</span></div>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-label">Main</div>
      ${navItems.slice(0,4).map(item => `
        <a href="${item.href}" class="nav-item ${page === item.page ? 'active' : ''}" data-page="${item.page}">
          <span class="icon">${item.icon}</span>
          <span>${item.label}</span>
          ${item.page === 'complaints.html' ? `<span class="nav-badge">${openCount}</span>` : ''}
        </a>
      `).join('')}
      <div class="nav-section-label">System</div>
      ${navItems.slice(4).map(item => `
        <a href="${item.href}" class="nav-item ${page === item.page ? 'active' : ''}" data-page="${item.page}">
          <span class="icon">${item.icon}</span>
          <span>${item.label}</span>
        </a>
      `).join('')}
    </nav>
    <div class="sidebar-bottom">
      <div class="user-card">
        <div class="avatar">AD</div>
        <div class="user-info">
          <div class="user-name">Admin User</div>
          <div class="user-role">System Administrator</div>
        </div>
        <span style="font-size:16px;color:var(--grey-400)">⚙️</span>
      </div>
    </div>
  `;
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.innerHTML = html;
}

// ──────────────────────────────────────────
// Shared Topbar HTML
// ──────────────────────────────────────────
function renderTopbar(title, subtitle = '') {
  const html = `
    <span class="topbar-title">${title}<span class="topbar-subtitle">${subtitle}</span></span>
    <div class="search-box">
      <span class="search-icon">🔍</span>
      <input type="text" placeholder="Search complaints...">
    </div>
    <div class="topbar-actions" style="position:relative">
      <div class="icon-btn" id="notif-btn" title="Notifications">
        🔔
        <span class="notif-dot"></span>
      </div>
      <div class="icon-btn" title="Settings" onclick="window.location.href='system-design.html'">⚙️</div>
      <div class="icon-btn" title="Help">❓</div>

      <!-- Notification Panel -->
      <div class="notif-panel" id="notif-panel">
        <div class="notif-header">
          <span style="font-weight:700;font-size:14px">Notifications</span>
          <span class="badge badge-open" style="font-size:11px">${window.CMS ? CMS.notifications.filter(n=>n.unread).length : 3} new</span>
        </div>
        <div class="notif-body" id="notif-list"></div>
        <div class="card-footer" style="text-align:center">
          <a href="#" style="font-size:12px;color:var(--indigo);font-weight:600">View all notifications →</a>
        </div>
      </div>
    </div>
  `;
  const topbar = document.getElementById('topbar');
  if (topbar) topbar.innerHTML = html;
}

// ──────────────────────────────────────────
// Init shared components
// ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (typeof CMS !== 'undefined') {
    renderSidebar();
    initNotifPanel();
    init3DTilt('.kpi-card');
  }
});
