/**
 * DIGITAL SCHOLARSHIP MANAGEMENT SYSTEM (SDG 4)
 * Educational Institution Verification Portal Controller & Review Workflow
 */

const DSMS_INSTITUTION = (function () {
  'use strict';

  // Get applications belonging to current institution
  function getInstitutionApplications() {
    let user = DSMS.getCurrentUser();
    if (!user || user.role !== 'institution') {
      user = DSMS.getStore('users', []).find(u => u.role === 'institution');
    }
    const apps = DSMS.getStore('applications', []);
    // For prototype demo, return all applications or filtered by institution
    return apps;
  }

  // Render Institution Dashboard (pages/institution-dashboard.html)
  function renderDashboard() {
    const apps = getInstitutionApplications();

    const receivedCount = apps.length;
    const pendingCount = apps.filter(a => a.status === 'submitted' || a.status === 'institution_pending').length;
    const verifiedCount = apps.filter(a => a.status === 'institution_verified' || a.status === 'authority_approved' || a.status === 'disbursed').length;
    const rejectedCount = apps.filter(a => a.status === 'rejected').length;

    const receivedEl = document.getElementById('instStatReceived');
    const pendingEl = document.getElementById('instStatPending');
    const verifiedEl = document.getElementById('instStatVerified');
    const rejectedEl = document.getElementById('instStatRejected');

    if (receivedEl) receivedEl.textContent = receivedCount;
    if (pendingEl) pendingEl.textContent = pendingCount;
    if (verifiedEl) verifiedEl.textContent = verifiedCount;
    if (rejectedEl) rejectedEl.textContent = rejectedCount;

    // Render verification queue table
    renderVerificationTable(apps);
  }

  function renderVerificationTable(apps) {
    const tbody = document.getElementById('instVerificationTableBody');
    if (!tbody) return;

    if (apps.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">No applications in verification queue.</td></tr>`;
      return;
    }

    tbody.innerHTML = apps.map(a => {
      let badgeClass = 'badge-warning';
      let docBadge = '<span class="badge badge-warning">Pending Review</span>';

      if (a.status === 'institution_verified' || a.status === 'authority_approved' || a.status === 'disbursed') {
        badgeClass = 'badge-success';
        docBadge = '<span class="badge badge-success"><i class="fas fa-check"></i> Verified</span>';
      } else if (a.status === 'rejected') {
        badgeClass = 'badge-danger';
        docBadge = '<span class="badge badge-danger"><i class="fas fa-times"></i> Rejected</span>';
      }

      return `
        <tr>
          <td>
            <span class="table-app-id">${a.id}</span>
          </td>
          <td>
            <div class="table-student-cell">
              <div class="table-avatar-sm">${a.studentName.substring(0, 2).toUpperCase()}</div>
              <div>
                <strong style="color: var(--primary-900); display: block;">${a.studentName}</strong>
                <span style="font-size: 0.75rem; color: var(--slate-500);">${a.registrationNo || 'REG-2026'} &bull; ${a.course}</span>
              </div>
            </div>
          </td>
          <td>
            <strong style="color: var(--slate-800); font-size: 0.85rem;">${a.scholarshipName}</strong>
            <span style="font-size: 0.75rem; color: var(--accent-600); display: block;">${DSMS.formatINR(a.amount)}</span>
          </td>
          <td>
            <span style="font-size: 0.85rem; font-weight: 700; color: var(--primary-700);">${a.academicScore || '85%'}</span>
          </td>
          <td>
            ${docBadge}
          </td>
          <td>
            <span class="badge ${badgeClass}">
              <span class="badge-dot"></span> ${a.statusLabel || a.status}
            </span>
          </td>
          <td>
            <div class="d-flex gap-1">
              <a href="institution-review.html?id=${a.id}" class="btn btn-sm btn-primary">
                <i class="fas fa-search-plus"></i> Review & Verify
              </a>
            </div>
          </td>
        </tr>
      `;
    }).join('');
  }

  // ==========================================
  // INSTITUTION APPLICATION REVIEW CONTROLLER
  // ==========================================

  function renderReviewPage() {
    const id = DSMS.getQueryParam('id') || 'SCH-2026-00125';
    const app = DSMS_APPLICATIONS.getApplicationById(id);

    if (!app) {
      alert('Application not found.');
      window.location.href = 'institution-dashboard.html';
      return;
    }

    // Populate metadata
    const appIdEl = document.getElementById('reviewAppId');
    const schemeEl = document.getElementById('reviewSchemeTitle');
    const statusBadge = document.getElementById('reviewStatusBadge');
    const studentNameEl = document.getElementById('studentName');
    const studentEmailEl = document.getElementById('studentEmail');
    const studentPhoneEl = document.getElementById('studentPhone');
    const studentRollEl = document.getElementById('studentRoll');
    const studentCourseEl = document.getElementById('studentCourse');
    const studentScoreEl = document.getElementById('studentScore');
    const studentIncomeEl = document.getElementById('studentIncome');
    const studentCertNoEl = document.getElementById('studentCertNo');
    const studentBankEl = document.getElementById('studentBank');
    const docsContainer = document.getElementById('institutionDocReviewList');

    if (appIdEl) appIdEl.textContent = app.id;
    if (schemeEl) schemeEl.textContent = app.scholarshipName;
    if (studentNameEl) studentNameEl.textContent = app.studentName;
    if (studentEmailEl) studentEmailEl.textContent = app.studentEmail;
    if (studentPhoneEl) studentPhoneEl.textContent = app.studentPhone;
    if (studentRollEl) studentRollEl.textContent = app.registrationNo || 'NITD-2023-CS-084';
    if (studentCourseEl) studentCourseEl.textContent = app.course;
    if (studentScoreEl) studentScoreEl.textContent = app.academicScore;
    if (studentIncomeEl) studentIncomeEl.textContent = DSMS.formatINR(app.familyIncome);
    if (studentCertNoEl) studentCertNoEl.textContent = app.incomeCertNo || 'INC/DEL/2026/09941';
    if (studentBankEl) studentBankEl.textContent = `${app.bankName} (A/c: ${app.accountNo}, IFSC: ${app.ifsc})`;

    if (statusBadge) {
      statusBadge.textContent = app.statusLabel || app.status;
      statusBadge.className = app.status === 'institution_verified' ? 'badge badge-success' : app.status === 'rejected' ? 'badge badge-danger' : 'badge badge-warning';
    }

    // Populate documents
    if (docsContainer && app.documents) {
      docsContainer.innerHTML = app.documents.map((doc, idx) => `
        <div class="doc-verification-item" id="docItem_${idx}">
          <div class="doc-info-left">
            <div class="doc-icon-badge"><i class="fas fa-file-pdf text-danger"></i></div>
            <div>
              <strong style="color: var(--primary-900); font-size: 0.92rem;">${doc.name}</strong>
              <span style="font-size: 0.78rem; color: var(--slate-500); display: block;">${doc.fileName} (${doc.size || '1.0 MB'}) &bull; Uploaded on ${DSMS.formatDate(doc.date)}</span>
            </div>
          </div>
          <div class="doc-actions-group">
            <button type="button" class="btn btn-sm btn-outline" onclick="alert('Viewing digital preview of ${doc.fileName}')">
              <i class="fas fa-eye"></i> Preview
            </button>
            <span class="badge ${doc.status === 'Verified' ? 'badge-success' : doc.status === 'Rejected' ? 'badge-danger' : 'badge-warning'}" id="docStatus_${idx}">
              ${doc.status}
            </span>
          </div>
        </div>
      `).join('');
    }
  }

  // Approve & Forward application to Government Authority
  function approveVerification() {
    const id = DSMS.getQueryParam('id') || 'SCH-2026-00125';
    const app = DSMS_APPLICATIONS.getApplicationById(id);
    if (!app) return;

    const user = DSMS.getCurrentUser() || { name: 'Dr. Rameshwar Varma (NIT Delhi)' };

    app.status = 'institution_verified';
    app.statusLabel = 'Verified by Institution & Forwarded to Ministry';
    app.currentStage = 4;
    app.institutionRemarks = `Verified by ${user.name}. Student enrollment, academic attendance, and income certificates verified genuine.`;

    if (app.documents) {
      app.documents.forEach(d => d.status = 'Verified');
    }

    const nowStr = new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' });
    app.history[1] = { stage: 'Institution Verification', date: nowStr, actor: user.name, status: 'completed', remarks: 'Student academic standing and enrollment records verified.' };
    app.history[2] = { stage: 'Documents Verified', date: nowStr, actor: 'Institution Verification Cell', status: 'completed', remarks: 'All submitted certificates approved.' };
    app.history[3] = { stage: 'Government Review & Sanction', date: 'In Progress', actor: 'Ministry Sanction Committee', status: 'current', remarks: 'Awaiting final financial grant approval.' };

    DSMS_APPLICATIONS.updateApplication(app);

    // Notify Student
    DSMS_NOTIF.sendNotification(
      app.studentId,
      'Documents Verified by College: ' + app.id,
      `Your institution (${app.institution}) has verified your documents for ${app.scholarshipName}. Application forwarded for Ministry sanction.`,
      'success',
      `application-status.html?id=${app.id}`
    );

    // Notify Authority
    DSMS_NOTIF.sendNotification(
      'usr-auth-1',
      'Application Ready for Sanction: ' + app.id,
      `Application ${app.id} for ${app.studentName} has been verified by ${app.institution}. Ready for Ministry sanction.`,
      'info',
      `authority-review.html?id=${app.id}`
    );

    DSMS.showToast('Application verified and forwarded to Ministry successfully!', 'success', 'Verified');

    setTimeout(() => {
      window.location.href = 'institution-dashboard.html';
    }, 1000);
  }

  // Open Rejection Modal
  function openRejectModal() {
    DSMS.openModal('rejectReasonModal');
  }

  // Confirm Rejection
  function confirmRejection() {
    const reason = document.getElementById('rejectionReasonText')?.value.trim();
    if (!reason) {
      DSMS.showToast('Please enter a specific reason for rejection.', 'warning');
      return;
    }

    const id = DSMS.getQueryParam('id') || 'SCH-2026-00125';
    const app = DSMS_APPLICATIONS.getApplicationById(id);
    if (!app) return;

    const user = DSMS.getCurrentUser() || { name: 'Dr. Rameshwar Varma (NIT Delhi)' };

    app.status = 'rejected';
    app.statusLabel = 'Rejected during Institutional Verification';
    app.institutionRemarks = `Rejected by ${user.name}: ${reason}`;

    const nowStr = new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' });
    app.history[1] = { stage: 'Institution Verification', date: nowStr, actor: user.name, status: 'rejected', remarks: `Rejected: ${reason}` };

    DSMS_APPLICATIONS.updateApplication(app);

    DSMS_NOTIF.sendNotification(
      app.studentId,
      'Application Verification Rejected: ' + app.id,
      `Your application ${app.id} was rejected by ${app.institution}. Reason: ${reason}`,
      'danger',
      `application-status.html?id=${app.id}`
    );

    DSMS.closeModal('rejectReasonModal');
    DSMS.showToast('Application marked as rejected and student notified.', 'danger');

    setTimeout(() => {
      window.location.href = 'institution-dashboard.html';
    }, 1000);
  }

  // Request Correction
  function requestCorrection() {
    const correctionMsg = prompt('Enter the clarification / re-upload required from student:', 'Please re-upload a clearer copy of your Income Certificate.');
    if (correctionMsg) {
      const id = DSMS.getQueryParam('id') || 'SCH-2026-00125';
      const app = DSMS_APPLICATIONS.getApplicationById(id);
      if (app) {
        DSMS_NOTIF.sendNotification(
          app.studentId,
          'Correction Requested for Application: ' + app.id,
          `College Verification Officer requested clarification: "${correctionMsg}". Please re-upload via your Document Vault.`,
          'warning',
          `documents.html`
        );
        DSMS.showToast('Correction notice dispatched to student.', 'info');
      }
    }
  }

  return {
    renderDashboard,
    renderReviewPage,
    approveVerification,
    openRejectModal,
    confirmRejection,
    requestCorrection
  };
})();
