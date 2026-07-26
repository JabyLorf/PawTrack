/* ============================================================
   PawTrack — Shared App Utilities
   ============================================================ */

/* ---------- Sidebar / Navigation ---------- */
function initSidebar() {
  const sidebar   = document.getElementById('sidebar');
  const overlay   = document.getElementById('sidebarOverlay');
  const hamburger = document.getElementById('hamburgerBtn');
  if (!sidebar) return;

  function openSidebar()  { sidebar.classList.add('open');   overlay && overlay.classList.add('active'); }
  function closeSidebar() { sidebar.classList.remove('open');overlay && overlay.classList.remove('active'); }

  hamburger && hamburger.addEventListener('click', openSidebar);
  overlay   && overlay.addEventListener('click', closeSidebar);

  // Highlight active nav item
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item').forEach(el => {
    if (el.getAttribute('href') === page) el.classList.add('active');
  });
  document.querySelectorAll('.mobile-nav-item').forEach(el => {
    if (el.getAttribute('href') === page) el.classList.add('active');
  });
}

/* ---------- Populate user info in sidebar ---------- */
function initUserBar() {
  const user = PawTrack.currentUser();
  if (!user) return;
  document.querySelectorAll('.js-user-name').forEach(el => el.textContent = user.name);
  document.querySelectorAll('.js-user-role').forEach(el => el.textContent = user.role);
  document.querySelectorAll('.js-user-avatar').forEach(el => el.textContent = user.avatar || user.name.slice(0,2).toUpperCase());
  document.querySelectorAll('.js-logout').forEach(btn => {
    btn.addEventListener('click', () => { PawTrack.logout(); window.location.href = 'login.html'; });
  });
  // Hide admin-only nav items for non-admins
  if (user.role !== 'Admin') {
    document.querySelectorAll('[data-role="admin"]').forEach(el => el.style.display = 'none');
  }
}

/* ---------- Toast Notifications ---------- */
function showToast(msg, type = 'success', duration = 3000) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.style.cssText = 'position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:10px;';
    document.body.appendChild(container);
  }
  const colors = { success: '#10b981', danger: '#ef4444', warning: '#f59e0b', info: '#3b82f6' };
  const icons  = { success: '✔', danger: '✖', warning: '⚠', info: 'ℹ' };
  const toast  = document.createElement('div');
  toast.style.cssText = `background:#fff;border-left:4px solid ${colors[type]||colors.info};
    border-radius:8px;padding:12px 18px;box-shadow:0 4px 16px rgba(0,0,0,.12);
    display:flex;align-items:center;gap:10px;font-size:.88rem;min-width:240px;
    animation:slideIn .25s ease;`;
  toast.innerHTML = `<span style="color:${colors[type]};font-size:1rem">${icons[type]||'ℹ'}</span>
    <span style="flex:1">${msg}</span>
    <button onclick="this.closest('div').remove()" style="background:none;border:none;font-size:1rem;cursor:pointer;color:#94a3b8">✕</button>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), duration);
}

/* ---------- Modal helpers ---------- */
function openModal(id)  {
  const m = document.getElementById(id);
  if (m) { m.classList.add('active'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const m = document.getElementById(id);
  if (m) { m.classList.remove('active'); document.body.style.overflow = ''; }
}
function initModals() {
  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) { modal.classList.remove('active'); document.body.style.overflow = ''; }
    });
  });
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => {
      if (e.target === overlay) { overlay.classList.remove('active'); document.body.style.overflow = ''; }
    });
  });
}

/* ---------- Drawer helpers ---------- */
function openDrawer(id) {
  const d = document.getElementById(id);
  const o = document.getElementById(id + 'Overlay');
  if (d) d.classList.add('open');
  if (o) o.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeDrawer(id) {
  const d = document.getElementById(id);
  const o = document.getElementById(id + 'Overlay');
  if (d) d.classList.remove('open');
  if (o) o.classList.remove('active');
  document.body.style.overflow = '';
}

/* ---------- Badge / Status helpers ---------- */
function statusBadge(status) {
  const map = {
    'Available':  'badge-green',
    'Adopted':    'badge-blue',
    'Medical':    'badge-red',
    'Quarantine': 'badge-amber',
    'Pending':    'badge-amber',
    'Approved':   'badge-green',
    'Completed':  'badge-blue',
    'Rejected':   'badge-red',
    'Healthy':    'badge-green',
    'Recovered':  'badge-blue',
    'Under Treatment':'badge-red',
    'Observation':'badge-amber',
  };
  return `<span class="badge ${map[status]||'badge-gray'}">${status}</span>`;
}

/* ---------- Date formatting ---------- */
function fmtDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-PH', { year:'numeric', month:'short', day:'numeric' });
}

/* ---------- Simple SVG Pie Chart ---------- */
function drawPie(canvasId, segments) {
  // segments: [{label, value, color}]
  const el = document.getElementById(canvasId);
  if (!el) return;
  const total = segments.reduce((s, x) => s + x.value, 0);
  if (!total) return;
  const size = 160, cx = size/2, cy = size/2, r = 64;
  let startAngle = -Math.PI / 2;
  let paths = '';
  segments.forEach(seg => {
    const angle = (seg.value / total) * 2 * Math.PI;
    const x1 = cx + r * Math.cos(startAngle);
    const y1 = cy + r * Math.sin(startAngle);
    const x2 = cx + r * Math.cos(startAngle + angle);
    const y2 = cy + r * Math.sin(startAngle + angle);
    const large = angle > Math.PI ? 1 : 0;
    paths += `<path d="M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z"
      fill="${seg.color}" stroke="#fff" stroke-width="2"/>`;
    startAngle += angle;
  });
  el.innerHTML = `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">${paths}</svg>`;
}

/* ---------- Inline style tag for toast animation ---------- */
(function() {
  const s = document.createElement('style');
  s.textContent = '@keyframes slideIn{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}';
  document.head.appendChild(s);
})();
