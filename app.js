// ===== MAIN APP =====

function initApp(user) {
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');

  // Sidebar user info
  document.getElementById('sidebar-user').innerHTML = `
    <div style="font-weight:600;font-size:13px;">${user.firstName} ${user.lastName}</div>
    <div style="font-size:11px;margin-top:2px;">${user.studentId || ''}</div>`;
  document.getElementById('top-greeting').textContent = `Hello, ${user.firstName} 👋`;

  // Profile page
  document.getElementById('stat-semester').textContent = user.semester ? `Sem ${user.semester}` : '—';
  document.getElementById('stat-dept').textContent = user.department ? user.department.split(' ')[0] : '—';

  loadProfilePage(user);
  loadStats();
  loadEnrollmentIds().then(() => {
    loadDashboardCourses();
    loadIdCard(user);
  });
  loadDepartments();
  showPage('dashboard');
}

function loadIdCard(user) {
  const card = document.getElementById('student-id-card');
  if (!card) return;
  card.innerHTML = `
    <div class="id-card-label">Student ID</div>
    <div class="id-card-value">${user.studentId || '—'}</div>
    <div class="id-card-row">
      <div>
        <div class="id-card-label">Department</div>
        <div style="font-weight:600;font-size:13px;">${user.department || '—'}</div>
      </div>
      <div>
        <div class="id-card-label">Semester</div>
        <div style="font-weight:600;font-size:13px;">${user.semester || '—'}</div>
      </div>
    </div>`;
}

function loadProfilePage(user) {
  document.getElementById('pf-fname').value = user.firstName || '';
  document.getElementById('pf-lname').value = user.lastName || '';
  document.getElementById('pf-phone').value = user.phone || '';
  document.getElementById('pf-dept').value = user.department || '';
  document.getElementById('pf-semester').value = user.semester || '';

  const avatarEl = document.getElementById('profile-avatar');
  avatarEl.textContent = (user.firstName?.[0] || '') + (user.lastName?.[0] || '');

  document.getElementById('profile-meta').innerHTML = `
    <div style="font-size:18px;font-weight:600;margin-bottom:4px;">${user.firstName} ${user.lastName}</div>
    <div style="font-size:13px;color:var(--text-muted);margin-bottom:4px;">${user.email}</div>
    <div style="font-size:12px;color:var(--accent);font-weight:600;">${user.studentId || ''}</div>
    ${user.department ? `<div style="font-size:12px;color:var(--text-muted);margin-top:8px;">📚 ${user.department}</div>` : ''}
    ${user.semester ? `<div style="font-size:12px;color:var(--text-muted);">🎓 Semester ${user.semester}</div>` : ''}`;
}

// Profile update
document.getElementById('profileForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const alertEl = document.getElementById('profile-alert');
  alertEl.classList.add('hidden');

  const data = {
    firstName: document.getElementById('pf-fname').value.trim(),
    lastName: document.getElementById('pf-lname').value.trim(),
    phone: document.getElementById('pf-phone').value.trim(),
    department: document.getElementById('pf-dept').value,
    semester: document.getElementById('pf-semester').value ? Number(document.getElementById('pf-semester').value) : undefined
  };

  if (!data.firstName || !data.lastName) {
    alertEl.textContent = 'First and last name are required.';
    alertEl.className = 'form-alert error';
    alertEl.classList.remove('hidden');
    return;
  }

  const btn = e.target.querySelector('button[type="submit"]');
  btn.disabled = true; btn.textContent = 'Saving…';

  try {
    const res = await api.put('/auth/update-profile', data);
    localStorage.setItem('user', JSON.stringify(res.student));
    loadProfilePage(res.student);
    document.getElementById('sidebar-user').querySelector('div').textContent = `${res.student.firstName} ${res.student.lastName}`;
    alertEl.textContent = 'Profile updated successfully!';
    alertEl.className = 'form-alert success';
    alertEl.classList.remove('hidden');
    showToast('Profile updated!', 'success');
  } catch (err) {
    alertEl.textContent = err.message;
    alertEl.className = 'form-alert error';
    alertEl.classList.remove('hidden');
  } finally {
    btn.disabled = false; btn.textContent = 'Save Changes';
  }
});

// Navigation
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

  const page = document.getElementById(`page-${pageId}`);
  const navItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (page) page.classList.add('active');
  if (navItem) navItem.classList.add('active');

  // Lazy load page data
  if (pageId === 'courses') loadCourses(1);
  if (pageId === 'my-courses') loadMyEnrollments();
  if (pageId === 'dashboard') {
    loadStats();
    loadEnrollmentIds().then(() => loadDashboardCourses());
  }

  // Close sidebar on mobile
  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.remove('open');
  }
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    showPage(item.dataset.page);
  });
});

// Mobile menu
document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// Keyboard shortcut — close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.getElementById('course-modal').classList.add('hidden');
    document.getElementById('sidebar').classList.remove('open');
  }
});
