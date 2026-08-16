/**
 * DIGITAL SCHOLARSHIP MANAGEMENT SYSTEM (SDG 4)
 * Student Dashboard, Metrics, Chart.js Integration, Documents Vault & Profile Controller
 */

const DSMS_STUDENT = (function () {
  'use strict';

  // Render Student Dashboard
  function renderDashboard() {
    let user = DSMS.getCurrentUser();
    if (!user) {
      user = DSMS.getStore('users', [])[0];
      DSMS.setCurrentUser(user);
    }

    const apps = DSMS.getStore('applications', []);
    const studentApps = apps.filter(a => a.studentId === user.id || a.studentEmail === user.email);

    // Calculate metrics
    const totalCount = studentApps.length;
    const pendingCount = studentApps.filter(a => a.status === 'submitted' || a.status === 'institution_pending').length;
    const verifiedCount = studentApps.filter(a => a.status === 'institution_verified').length;
    const approvedCount = studentApps.filter(a => a.status === 'authority_approved' || a.status === 'disbursed').length;
    const rejectedCount = studentApps.filter(a => a.status === 'rejected').length;
    const disbursedCount = studentApps.filter(a => a.status === 'disbursed').length;

    // Update DOM counts
    const totalEl = document.getElementById('statTotalApps');
    const pendingEl = document.getElementById('statPendingApps');
    const approvedEl = document.getElementById('statApprovedApps');
    const rejectedEl = document.getElementById('statRejectedApps');
    const studentWelcome = document.getElementById('studentWelcomeName');

    if (totalEl) totalEl.textContent = totalCount;
    if (pendingEl) pendingEl.textContent = pendingCount + verifiedCount;
    if (approvedEl) approvedEl.textContent = approvedCount;
    if (rejectedEl) rejectedEl.textContent = rejectedCount;
    if (studentWelcome) studentWelcome.textContent = user.name || 'Student';

    // Render Status Doughnut Chart if Chart.js is present
    renderStudentStatusChart(pendingCount + verifiedCount, approvedCount - disbursedCount, disbursedCount, rejectedCount);

    // Render Recent Applications Table
    renderRecentApplicationsTable(studentApps);

    // Render Recent Notifications Widget
    renderDashboardNotificationsWidget(user.id);
  }

  function renderStudentStatusChart(pending, approved, disbursed, rejected) {
    const canvas = document.getElementById('studentStatusChart');
    if (!canvas || typeof Chart === 'undefined') return;

    if (window.studentChartInstance) {
      window.studentChartInstance.destroy();
    }

    const ctx = canvas.getContext('2d');
    window.studentChartInstance = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Under Verification', 'Sanction Approved', 'Disbursed (DBT)', 'Rejected'],
        datasets: [{
          data: [pending || 1, approved || 0, disbursed || 1, rejected || 0],
          backgroundColor: ['#f59e0b', '#3b82f6', '#10b981', '#ef4444'],
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              font: { family: 'Inter', size: 12 }
            }
          }
        },
        cutout: '70%'
      }
    });
  }

  function renderRecentApplicationsTable(studentApps) {
    const tbody = document.getElementById('studentAppsTableBody');
    const emptyState = document.getElementById('studentAppsEmptyState');

    if (!tbody) return;

    if (studentApps.length === 0) {
      tbody.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    tbody.innerHTML = studentApps.map(a => {
      let badgeClass = 'badge-warning';
      if (a.status === 'disbursed') badgeClass = 'badge-success';
      if (a.status === 'rejected') badgeClass = 'badge-danger';
      if (a.status === 'institution_verified' || a.status === 'authority_approved') badgeClass = 'badge-info';

      const progressPercent = a.status === 'disbursed' ? 100 : a.status === 'rejected' ? 100 : (a.currentStage / 5) * 100;

      return `
        <tr>
          <td>
            <span class="table-app-id">${a.id}</span>
          </td>
          <td>
            <strong style="color: var(--primary-900); display: block;">${a.scholarshipName}</strong>
            <span style="font-size: 0.78rem; color: var(--slate-500);">${a.institution}</span>
          </td>
          <td>
            <strong>${DSMS.formatINR(a.amount)}</strong>
          </td>
          <td>
            <div style="font-size: 0.78rem; font-weight: 700; color: var(--slate-600); margin-bottom: 0.25rem;">
              Step ${a.currentStage} of 5
            </div>
            <div style="height: 6px; width: 100px; background: var(--slate-200); border-radius: 3px; overflow: hidden;">
              <div style="width: ${progressPercent}%; height: 100%; background: ${a.status === 'rejected' ? 'var(--danger-solid)' : a.status === 'disbursed' ? 'var(--accent-500)' : 'var(--primary-600)'};"></div>
            </div>
          </td>
          <td>
            <span class="badge ${badgeClass}">
              <span class="badge-dot"></span> ${a.statusLabel || a.status}
            </span>
          </td>
          <td>
            <a href="application-status.html?id=${a.id}" class="btn btn-sm btn-outline">
              <i class="fas fa-search-location"></i> Track Status
            </a>
          </td>
        </tr>
      `;
    }).join('');
  }

  function renderDashboardNotificationsWidget(userId) {
    const container = document.getElementById('dashboardNotifWidget');
    if (!container) return;

    const notifs = DSMS.getStore('notifications', []).filter(n => n.userId === userId).slice(0, 3);

    if (notifs.length === 0) {
      container.innerHTML = `<p class="text-muted text-center py-3 mb-0" style="font-size: 0.85rem;">No recent notifications.</p>`;
      return;
    }

    container.innerHTML = notifs.map(n => `
      <div class="d-flex align-items-start gap-2 py-2" style="border-bottom: 1px solid var(--slate-100);">
        <div class="metric-icon-box ${n.type === 'success' ? 'bg-green-soft' : n.type === 'warning' ? 'bg-yellow-soft' : 'bg-blue-soft'}" style="width: 30px; height: 30px; font-size: 0.8rem; margin-top: 0.15rem;">
          <i class="fas ${n.type === 'success' ? 'fa-check' : n.type === 'warning' ? 'fa-exclamation' : 'fa-bell'}"></i>
        </div>
        <div style="flex: 1; min-width: 0;">
          <div style="font-size: 0.85rem; font-weight: 700; color: var(--primary-900); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
            ${n.title}
          </div>
          <div style="font-size: 0.78rem; color: var(--slate-600); line-height: 1.3;">
            ${n.message.substring(0, 75)}...
          </div>
        </div>
      </div>
    `).join('');
  }

  // ==========================================
  // DOCUMENTS REPOSITORY CONTROLLER (pages/documents.html)
  // ==========================================

  function renderDocumentsPage() {
    let user = DSMS.getCurrentUser();
    if (!user) user = DSMS.getStore('users', [])[0];

    const apps = DSMS.getStore('applications', []);
    const studentApps = apps.filter(a => a.studentId === user.id || a.studentEmail === user.email);

    // Collect all documents across user applications
    let allDocs = [];
    studentApps.forEach(app => {
      if (app.documents) {
        app.documents.forEach(d => {
          allDocs.push({
            ...d,
            appId: app.id,
            schemeName: app.scholarshipName
          });
        });
      }
    });

    // Default seed documents if none
    if (allDocs.length === 0) {
      allDocs = [
        { name: 'Aadhaar Identity Proof', fileName: 'aadhaar_card_aarav.pdf', size: '1.2 MB', status: 'Verified', date: '2026-08-10', appId: 'SCH-2026-00125', schemeName: 'National Merit Support Scheme' },
        { name: 'Income Certificate (Tehsildar)', fileName: 'income_cert_2026.pdf', size: '850 KB', status: 'Verified', date: '2026-08-10', appId: 'SCH-2026-00125', schemeName: 'National Merit Support Scheme' },
        { name: 'Academic Marksheet / Transcript', fileName: 'btech_sem4_grades.pdf', size: '2.1 MB', status: 'Verified', date: '2026-08-10', appId: 'SCH-2026-00125', schemeName: 'National Merit Support Scheme' },
        { name: 'Bank Passbook / Cancelled Cheque', fileName: 'sbi_passbook_copy.pdf', size: '920 KB', status: 'Pending', date: '2026-08-10', appId: 'SCH-2026-00125', schemeName: 'National Merit Support Scheme' }
      ];
    }

    const tbody = document.getElementById('documentsTableBody');
    if (!tbody) return;

    tbody.innerHTML = allDocs.map((doc, idx) => {
      let badgeClass = 'badge-warning';
      if (doc.status === 'Verified') badgeClass = 'badge-success';
      if (doc.status === 'Rejected') badgeClass = 'badge-danger';

      return `
        <tr>
          <td>
            <div class="d-flex align-items-center gap-2">
              <div class="metric-icon-box bg-blue-soft" style="width: 36px; height: 36px; font-size: 1rem;">
                <i class="fas fa-file-pdf text-danger"></i>
              </div>
              <div>
                <strong style="color: var(--primary-900);">${doc.name}</strong>
                <span style="font-size: 0.78rem; color: var(--slate-500); display: block;">${doc.fileName} (${doc.size || '1.0 MB'})</span>
              </div>
            </div>
          </td>
          <td>
            <span style="font-size: 0.85rem; font-weight: 600; color: var(--primary-700);">${doc.appId}</span>
            <span style="font-size: 0.75rem; color: var(--slate-500); display: block;">${doc.schemeName}</span>
          </td>
          <td>
            <span style="font-size: 0.82rem; color: var(--slate-600);">${DSMS.formatDate(doc.date)}</span>
          </td>
          <td>
            <span class="badge ${badgeClass}">
              <span class="badge-dot"></span> ${doc.status}
            </span>
          </td>
          <td>
            <div class="d-flex gap-2">
              <button class="btn btn-sm btn-outline" onclick="alert('Viewing simulated document: ${doc.fileName}')">
                <i class="fas fa-eye"></i> View
              </button>
              <button class="btn btn-sm btn-secondary" onclick="DSMS_STUDENT.triggerReupload('${doc.name}')">
                <i class="fas fa-upload"></i> Re-upload
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  function triggerReupload(docName) {
    const newName = prompt(`Simulate re-uploading new PDF for "${docName}". Enter new file name:`, 'updated_document_2026.pdf');
    if (newName) {
      DSMS.showToast(`New file "${newName}" uploaded for verification. Status updated to Pending.`, 'success');
      setTimeout(() => renderDocumentsPage(), 600);
    }
  }

  // ==========================================
  // PROFILE CONTROLLER (pages/profile.html)
  // ==========================================

  function renderProfilePage() {
    let user = DSMS.getCurrentUser();
    if (!user) user = DSMS.getStore('users', [])[0];

    const nameInput = document.getElementById('profileName');
    const emailInput = document.getElementById('profileEmail');
    const phoneInput = document.getElementById('profilePhone');
    const dobInput = document.getElementById('profileDob');
    const genderInput = document.getElementById('profileGender');
    const instInput = document.getElementById('profileInstitution');
    const courseInput = document.getElementById('profileCourse');
    const idInput = document.getElementById('profileStudentId');
    const addressInput = document.getElementById('profileAddress');
    const headerName = document.getElementById('profileHeaderName');
    const headerInst = document.getElementById('profileHeaderInst');

    if (nameInput) nameInput.value = user.name || '';
    if (emailInput) emailInput.value = user.email || '';
    if (phoneInput) phoneInput.value = user.phone || '';
    if (dobInput && user.dob) dobInput.value = user.dob;
    if (genderInput && user.gender) genderInput.value = user.gender;
    if (instInput) instInput.value = user.institution || '';
    if (courseInput) courseInput.value = user.course || '';
    if (idInput) idInput.value = user.studentId || '';
    if (addressInput) addressInput.value = user.address || '';
    if (headerName) headerName.textContent = user.name || 'Student Profile';
    if (headerInst) headerInst.textContent = user.institution || 'Recognized Institute';
  }

  function saveProfileChanges(event) {
    if (event) event.preventDefault();

    let user = DSMS.getCurrentUser();
    if (!user) user = DSMS.getStore('users', [])[0];

    user.name = document.getElementById('profileName')?.value.trim() || user.name;
    user.phone = document.getElementById('profilePhone')?.value.trim() || user.phone;
    user.dob = document.getElementById('profileDob')?.value || user.dob;
    user.address = document.getElementById('profileAddress')?.value || user.address;
    user.course = document.getElementById('profileCourse')?.value || user.course;

    DSMS.setCurrentUser(user);

    // Update in users table
    const users = DSMS.getStore('users', []);
    const idx = users.findIndex(u => u.id === user.id);
    if (idx > -1) {
      users[idx] = user;
      DSMS.setStore('users', users);
    }

    DSMS.showToast('Profile information updated successfully.', 'success');
    DSMS.updateSessionUI();
  }

  return {
    renderDashboard,
    renderDocumentsPage,
    triggerReupload,
    renderProfilePage,
    saveProfileChanges
  };
})();
