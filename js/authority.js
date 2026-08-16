/**
 * DIGITAL SCHOLARSHIP MANAGEMENT SYSTEM (SDG 4)
 * Government Authority Portal, Final Sanctions, Scheme CRUD, DBT Disbursement & Reports
 */

const DSMS_AUTHORITY = (function () {
  'use strict';

  // ==========================================
  // AUTHORITY DASHBOARD CONTROLLER
  // ==========================================

  function renderDashboard() {
    const apps = DSMS.getStore('applications', []);
    const disbursements = DSMS.getStore('disbursements', []);
    const scholarships = DSMS.getStore('scholarships', []);

    const totalApps = apps.length;
    const awaitingReview = apps.filter(a => a.status === 'institution_verified').length;
    const approvedCount = apps.filter(a => a.status === 'authority_approved' || a.status === 'disbursed').length;
    const rejectedCount = apps.filter(a => a.status === 'rejected').length;

    // Calculate total funds
    let totalDisbursedAmount = disbursements.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

    // Update DOM counts
    const totalAppsEl = document.getElementById('authStatTotalApps');
    const awaitingEl = document.getElementById('authStatAwaiting');
    const approvedEl = document.getElementById('authStatApproved');
    const rejectedEl = document.getElementById('authStatRejected');
    const fundsEl = document.getElementById('authStatFundsDisbursed');

    if (totalAppsEl) totalAppsEl.textContent = totalApps;
    if (awaitingEl) awaitingEl.textContent = awaitingReview;
    if (approvedEl) approvedEl.textContent = approvedCount;
    if (rejectedEl) rejectedEl.textContent = rejectedCount;
    if (fundsEl) fundsEl.textContent = DSMS.formatINR(totalDisbursedAmount);

    // Render Charts
    renderMonthlyTrendsChart();
    renderCategoryDistributionChart();

    // Render Pending Approvals Table
    renderSanctionQueueTable(apps);
  }

  function renderMonthlyTrendsChart() {
    const canvas = document.getElementById('monthlyTrendsChart');
    if (!canvas || typeof Chart === 'undefined') return;

    if (window.trendsChartInstance) window.trendsChartInstance.destroy();

    const ctx = canvas.getContext('2d');
    window.trendsChartInstance = new Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep (Proj)'],
        datasets: [
          {
            label: 'Applications Received',
            data: [2400, 3900, 5200, 7100, 9400, 12000],
            borderColor: '#1d4ed8',
            backgroundColor: 'rgba(29, 78, 216, 0.1)',
            fill: true,
            tension: 0.3
          },
          {
            label: 'Funds Disbursed (₹ Lakhs)',
            data: [120, 210, 340, 520, 780, 950],
            borderColor: '#059669',
            backgroundColor: 'rgba(5, 150, 105, 0.1)',
            fill: true,
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { family: 'Inter', size: 11 } } }
        }
      }
    });
  }

  function renderCategoryDistributionChart() {
    const canvas = document.getElementById('categoryDistributionChart');
    if (!canvas || typeof Chart === 'undefined') return;

    if (window.categoryChartInstance) window.categoryChartInstance.destroy();

    const ctx = canvas.getContext('2d');
    window.categoryChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Merit-cum-Means', 'STEM Innovation', 'Women in Tech', 'Social Welfare', 'State Grants'],
        datasets: [{
          label: 'Beneficiaries',
          data: [4200, 3100, 2800, 5400, 3000],
          backgroundColor: ['#134074', '#0d9488', '#ec4899', '#f59e0b', '#3b82f6'],
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        }
      }
    });
  }

  function renderSanctionQueueTable(apps) {
    const tbody = document.getElementById('authSanctionTableBody');
    if (!tbody) return;

    if (apps.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">No applications currently in queue.</td></tr>`;
      return;
    }

    tbody.innerHTML = apps.map(a => {
      let badgeClass = 'badge-warning';
      if (a.status === 'institution_verified') badgeClass = 'badge-info';
      if (a.status === 'authority_approved' || a.status === 'disbursed') badgeClass = 'badge-success';
      if (a.status === 'rejected') badgeClass = 'badge-danger';

      return `
        <tr>
          <td><span class="table-app-id">${a.id}</span></td>
          <td>
            <div class="table-student-cell">
              <div class="table-avatar-sm" style="background: #134074; color: #fff;">${a.studentName.substring(0, 2).toUpperCase()}</div>
              <div>
                <strong style="color: var(--primary-900); display: block;">${a.studentName}</strong>
                <span style="font-size: 0.75rem; color: var(--slate-500);">${a.institution}</span>
              </div>
            </div>
          </td>
          <td>
            <strong style="font-size: 0.85rem; color: var(--slate-800);">${a.scholarshipName}</strong>
          </td>
          <td>
            <strong style="font-size: 0.95rem; color: var(--accent-600);">${DSMS.formatINR(a.amount)}</strong>
          </td>
          <td>
            <span class="badge badge-success"><i class="fas fa-check-circle"></i> College Verified</span>
          </td>
          <td>
            <span class="badge ${badgeClass}"><span class="badge-dot"></span> ${a.statusLabel || a.status}</span>
          </td>
          <td>
            <a href="authority-review.html?id=${a.id}" class="btn btn-sm btn-primary">
              <i class="fas fa-gavel"></i> Sanction Review
            </a>
          </td>
        </tr>
      `;
    }).join('');
  }

  // ==========================================
  // AUTHORITY APPLICATION SANCTION REVIEW
  // ==========================================

  function renderAuthorityReviewPage() {
    const id = DSMS.getQueryParam('id') || 'SCH-2026-00120';
    const app = DSMS_APPLICATIONS.getApplicationById(id);

    if (!app) {
      alert('Application record not found.');
      window.location.href = 'authority-dashboard.html';
      return;
    }

    const appIdEl = document.getElementById('authReviewAppId');
    const schemeEl = document.getElementById('authReviewScheme');
    const studentNameEl = document.getElementById('authStudentName');
    const studentEmailEl = document.getElementById('authStudentEmail');
    const studentInstEl = document.getElementById('authStudentInst');
    const studentScoreEl = document.getElementById('authStudentScore');
    const studentIncomeEl = document.getElementById('authStudentIncome');
    const studentBankEl = document.getElementById('authStudentBank');
    const instRemarksEl = document.getElementById('authInstRemarks');
    const amountEl = document.getElementById('authSanctionAmount');

    if (appIdEl) appIdEl.textContent = app.id;
    if (schemeEl) schemeEl.textContent = app.scholarshipName;
    if (studentNameEl) studentNameEl.textContent = app.studentName;
    if (studentEmailEl) studentEmailEl.textContent = app.studentEmail;
    if (studentInstEl) studentInstEl.textContent = app.institution;
    if (studentScoreEl) studentScoreEl.textContent = app.academicScore;
    if (studentIncomeEl) studentIncomeEl.textContent = DSMS.formatINR(app.familyIncome);
    if (studentBankEl) studentBankEl.textContent = `${app.bankName} (A/c: ${app.accountNo}, IFSC: ${app.ifsc})`;
    if (instRemarksEl) instRemarksEl.textContent = app.institutionRemarks || 'Institutional records verified successfully.';
    if (amountEl) amountEl.textContent = DSMS.formatINR(app.amount);
  }

  function approveSanctionOrder() {
    const id = DSMS.getQueryParam('id') || 'SCH-2026-00120';
    const app = DSMS_APPLICATIONS.getApplicationById(id);
    if (!app) return;

    const sanctionOrderNo = 'MOE/2026/SANCT-' + Math.floor(1000 + Math.random() * 9000);
    const nowStr = new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' });

    app.status = 'authority_approved';
    app.statusLabel = 'Sanction Approved & Queued for DBT Disbursement';
    app.currentStage = 5;
    app.authorityRemarks = `Grant Sanction Order #${sanctionOrderNo} approved by Sanctioning Authority. Queued for PFMS DBT transfer.`;

    app.history[3] = { stage: 'Government Review & Sanction', date: nowStr, actor: 'Ministry Sanction Board', status: 'completed', remarks: `Sanction Order #${sanctionOrderNo} approved for ${DSMS.formatINR(app.amount)}.` };
    app.history[4] = { stage: 'DBT Fund Disbursement', date: 'Processing', actor: 'PFMS / Treasury', status: 'current', remarks: 'Awaiting payment batch release.' };

    DSMS_APPLICATIONS.updateApplication(app);

    // Queue in disbursements table
    const disbursements = DSMS.getStore('disbursements', []);
    const newTxn = {
      txnId: 'DBT-TXN-' + Date.now().toString().substring(5),
      appId: app.id,
      studentName: app.studentName,
      scholarshipName: app.scholarshipName,
      amount: app.amount,
      bank: `${app.bankName} (A/c ...${app.accountNo.slice(-4)})`,
      ifsc: app.ifsc,
      status: 'Processing',
      date: new Date().toISOString().split('T')[0],
      pfmsBatchNo: 'PFMS-BATCH-2026-' + Math.floor(1000 + Math.random() * 9000)
    };
    disbursements.unshift(newTxn);
    DSMS.setStore('disbursements', disbursements);

    // Notify Student
    DSMS_NOTIF.sendNotification(
      app.studentId,
      'Scholarship Sanction Approved: ' + app.id,
      `Congratulations! Ministry has approved your scholarship sanction of ${DSMS.formatINR(app.amount)}. Funds are queued for direct DBT transfer.`,
      'success',
      `application-status.html?id=${app.id}`
    );

    DSMS.showToast(`Sanction Order #${sanctionOrderNo} successfully generated!`, 'success', 'Sanction Approved');

    setTimeout(() => {
      window.location.href = 'disbursement.html';
    }, 1000);
  }

  function rejectSanction() {
    const reason = prompt('Please enter reason for Ministry rejection:', 'Does not meet state quota budget allocation limit.');
    if (!reason) return;

    const id = DSMS.getQueryParam('id') || 'SCH-2026-00120';
    const app = DSMS_APPLICATIONS.getApplicationById(id);
    if (!app) return;

    app.status = 'rejected';
    app.statusLabel = 'Rejected by Ministry Sanction Board';
    app.authorityRemarks = reason;

    const nowStr = new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' });
    app.history[3] = { stage: 'Government Review & Sanction', date: nowStr, actor: 'Ministry Sanction Board', status: 'rejected', remarks: `Rejected: ${reason}` };

    DSMS_APPLICATIONS.updateApplication(app);

    DSMS_NOTIF.sendNotification(
      app.studentId,
      'Application Sanction Rejected: ' + app.id,
      `Your scholarship application was rejected by Ministry Authority. Reason: ${reason}`,
      'danger',
      `application-status.html?id=${app.id}`
    );

    DSMS.showToast('Application rejected and record updated.', 'danger');
    setTimeout(() => {
      window.location.href = 'authority-dashboard.html';
    }, 900);
  }

  // ==========================================
  // SCHOLARSHIP SCHEME CRUD (pages/manage-scholarships.html)
  // ==========================================

  function renderManageScholarshipsPage() {
    const list = DSMS.getStore('scholarships', []);
    const tbody = document.getElementById('manageScholarshipsTableBody');
    if (!tbody) return;

    tbody.innerHTML = list.map((s, idx) => `
      <tr>
        <td>
          <span class="table-app-id">${s.code || s.id}</span>
        </td>
        <td>
          <strong style="color: var(--primary-900); display: block;">${s.title}</strong>
          <span style="font-size: 0.75rem; color: var(--slate-500);">${s.provider}</span>
        </td>
        <td>
          <span class="badge badge-info">${s.category}</span>
        </td>
        <td>
          <strong style="color: var(--accent-600);">${s.formattedAmount}</strong>
        </td>
        <td>
          <span style="font-size: 0.82rem; color: var(--slate-700);">${DSMS.formatDate(s.deadline)}</span>
        </td>
        <td>
          <span class="badge badge-success"><span class="badge-dot"></span> Active</span>
        </td>
        <td>
          <div class="d-flex gap-1">
            <button class="btn btn-sm btn-outline" onclick="DSMS_AUTHORITY.openEditSchemeModal('${s.id}')">
              <i class="fas fa-edit"></i> Edit
            </button>
            <button class="btn btn-sm btn-danger" onclick="DSMS_AUTHORITY.deleteScheme('${s.id}')">
              <i class="fas fa-trash-alt"></i>
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  }

  function handleSaveScheme(event) {
    if (event) event.preventDefault();

    const id = document.getElementById('schemeEditId')?.value;
    const title = document.getElementById('schemeTitle')?.value.trim();
    const provider = document.getElementById('schemeProvider')?.value.trim();
    const category = document.getElementById('schemeCategory')?.value;
    const amount = Number(document.getElementById('schemeAmount')?.value);
    const incomeLimit = Number(document.getElementById('schemeIncomeLimit')?.value);
    const deadline = document.getElementById('schemeDeadline')?.value;
    const level = document.getElementById('schemeLevel')?.value;
    const state = document.getElementById('schemeState')?.value;
    const description = document.getElementById('schemeDescription')?.value;

    if (!title || !amount || !deadline) {
      DSMS.showToast('Please fill all mandatory scheme details.', 'warning');
      return;
    }

    const list = DSMS.getStore('scholarships', []);

    if (id) {
      // Edit
      const item = list.find(s => s.id === id);
      if (item) {
        item.title = title;
        item.provider = provider;
        item.category = category;
        item.amount = amount;
        item.formattedAmount = DSMS.formatINR(amount) + ' / year';
        item.incomeLimit = incomeLimit;
        item.deadline = deadline;
        item.level = level;
        item.state = state;
        item.description = description;
      }
      DSMS.showToast('Scholarship scheme updated successfully.', 'success');
    } else {
      // Create new
      const newId = 'SCH-CUSTOM-' + Date.now();
      const newScheme = {
        id: newId,
        code: 'SCH-' + Math.floor(10 + Math.random() * 90),
        title: title,
        provider: provider || 'Ministry of Education',
        category: category,
        level: level,
        state: state,
        amount: amount,
        formattedAmount: DSMS.formatINR(amount) + ' / year',
        deadline: deadline,
        incomeLimit: incomeLimit || 300000,
        minScore: 70,
        gender: 'All',
        status: 'Open',
        featured: true,
        description: description,
        eligibility: `Open to students with family income under ${DSMS.formatINR(incomeLimit)}.`,
        benefits: `${DSMS.formatINR(amount)} direct DBT grant assistance per annum.`,
        requiredDocuments: ['Aadhaar Card', 'Income Certificate', 'Academic Marksheet', 'Bank Passbook']
      };
      list.unshift(newScheme);
      DSMS.showToast('New scholarship scheme added to National Directory!', 'success');
    }

    DSMS.setStore('scholarships', list);
    DSMS.closeModal('schemeModal');
    renderManageScholarshipsPage();
  }

  function openCreateSchemeModal() {
    document.getElementById('schemeModalTitle').textContent = 'Create New Scholarship Scheme';
    document.getElementById('schemeEditId').value = '';
    document.getElementById('schemeForm').reset();
    DSMS.openModal('schemeModal');
  }

  function openEditSchemeModal(id) {
    const list = DSMS.getStore('scholarships', []);
    const item = list.find(s => s.id === id);
    if (!item) return;

    document.getElementById('schemeModalTitle').textContent = 'Edit Scholarship Scheme';
    document.getElementById('schemeEditId').value = item.id;
    document.getElementById('schemeTitle').value = item.title;
    document.getElementById('schemeProvider').value = item.provider;
    document.getElementById('schemeCategory').value = item.category;
    document.getElementById('schemeAmount').value = item.amount;
    document.getElementById('schemeIncomeLimit').value = item.incomeLimit;
    document.getElementById('schemeDeadline').value = item.deadline;
    document.getElementById('schemeLevel').value = item.level;
    document.getElementById('schemeState').value = item.state;
    document.getElementById('schemeDescription').value = item.description;

    DSMS.openModal('schemeModal');
  }

  function deleteScheme(id) {
    if (confirm('Are you sure you want to delete / archive this scholarship scheme?')) {
      let list = DSMS.getStore('scholarships', []);
      list = list.filter(s => s.id !== id);
      DSMS.setStore('scholarships', list);
      DSMS.showToast('Scholarship scheme deleted.', 'info');
      renderManageScholarshipsPage();
    }
  }

  // ==========================================
  // DBT DISBURSEMENT CONTROLLER (pages/disbursement.html)
  // ==========================================

  function renderDisbursementPage() {
    const disbursements = DSMS.getStore('disbursements', []);
    const tbody = document.getElementById('disbursementTableBody');
    if (!tbody) return;

    if (disbursements.length === 0) {
      tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted py-4">No disbursements currently queued.</td></tr>`;
      return;
    }

    tbody.innerHTML = disbursements.map((d, idx) => `
      <tr>
        <td><input type="checkbox" class="dbt-select-check" data-txnid="${d.txnId}" ${d.status === 'Disbursed' ? 'disabled' : 'checked'}></td>
        <td><span class="table-app-id">${d.txnId}</span></td>
        <td><strong style="color: var(--primary-900);">${d.studentName}</strong><span style="font-size: 0.75rem; color: var(--slate-500); display: block;">${d.appId}</span></td>
        <td><strong style="color: var(--accent-600); font-size: 1rem;">${DSMS.formatINR(d.amount)}</strong></td>
        <td><span style="font-size: 0.85rem; color: var(--slate-700);">${d.bank}</span></td>
        <td>
          <span class="badge ${d.status === 'Disbursed' ? 'badge-success' : 'badge-warning'}">
            <span class="badge-dot"></span> ${d.status}
          </span>
        </td>
        <td><span style="font-size: 0.82rem; color: var(--slate-600);">${DSMS.formatDate(d.date)}</span></td>
      </tr>
    `).join('');
  }

  function disburseSelectedBatch() {
    const disbursements = DSMS.getStore('disbursements', []);
    const apps = DSMS.getStore('applications', []);
    let count = 0;

    disbursements.forEach(d => {
      if (d.status !== 'Disbursed') {
        d.status = 'Disbursed';
        d.date = new Date().toISOString().split('T')[0];
        count++;

        // Update corresponding application
        const matchedApp = apps.find(a => a.id === d.appId);
        if (matchedApp) {
          matchedApp.status = 'disbursed';
          matchedApp.statusLabel = 'Scholarship Disbursed (DBT Direct Credit)';
          matchedApp.currentStage = 5;
          matchedApp.dbtReference = d.txnId;

          const nowStr = new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' });
          matchedApp.history[4] = {
            stage: 'DBT Fund Disbursement',
            date: nowStr,
            actor: 'PFMS Gateway',
            status: 'completed',
            remarks: `${DSMS.formatINR(d.amount)} credited to ${d.bank}. UTR Reference: ${d.txnId}`
          };

          // Notify student
          DSMS_NOTIF.sendNotification(
            matchedApp.studentId,
            'Scholarship Funds Disbursed: ' + matchedApp.id,
            `Direct Benefit Transfer (DBT) of ${DSMS.formatINR(d.amount)} credited to your bank account. UTR: ${d.txnId}`,
            'success',
            `application-status.html?id=${matchedApp.id}`
          );
        }
      }
    });

    if (count > 0) {
      DSMS.setStore('disbursements', disbursements);
      DSMS.setStore('applications', apps);
      DSMS.showToast(`Batch of ${count} DBT payments successfully processed through PFMS!`, 'success', 'DBT Disbursed');
      renderDisbursementPage();
    } else {
      DSMS.showToast('No pending DBT payments selected.', 'info');
    }
  }

  // ==========================================
  // REPORTS & EXPORT SIMULATION (pages/reports.html)
  // ==========================================

  function renderReportsPage() {
    const apps = DSMS.getStore('applications', []);
    const disbursements = DSMS.getStore('disbursements', []);

    const totalAllocated = apps.reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);
    const totalDisbursed = disbursements.filter(d => d.status === 'Disbursed').reduce((acc, curr) => acc + (Number(curr.amount) || 0), 0);

    const reportAllocatedEl = document.getElementById('reportAllocated');
    const reportDisbursedEl = document.getElementById('reportDisbursed');
    const reportAppsCountEl = document.getElementById('reportTotalApps');

    if (reportAllocatedEl) reportAllocatedEl.textContent = DSMS.formatINR(totalAllocated);
    if (reportDisbursedEl) reportDisbursedEl.textContent = DSMS.formatINR(totalDisbursed);
    if (reportAppsCountEl) reportAppsCountEl.textContent = apps.length;

    // Render Demographic Charts
    renderStateAllocationChart();
    renderGenderRatioChart();
  }

  function renderStateAllocationChart() {
    const canvas = document.getElementById('stateAllocationChart');
    if (!canvas || typeof Chart === 'undefined') return;

    if (window.stateChartInstance) window.stateChartInstance.destroy();

    const ctx = canvas.getContext('2d');
    window.stateChartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Delhi NCT', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Uttar Pradesh', 'West Bengal'],
        datasets: [{
          label: 'Funds Allocated (₹ Lakhs)',
          data: [450, 680, 520, 490, 780, 410],
          backgroundColor: '#134074',
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

  function renderGenderRatioChart() {
    const canvas = document.getElementById('genderRatioChart');
    if (!canvas || typeof Chart === 'undefined') return;

    if (window.genderChartInstance) window.genderChartInstance.destroy();

    const ctx = canvas.getContext('2d');
    window.genderChartInstance = new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Female Beneficiaries (54%)', 'Male Beneficiaries (45%)', 'Transgender / Other (1%)'],
        datasets: [{
          data: [54, 45, 1],
          backgroundColor: ['#ec4899', '#3b82f6', '#10b981']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

  function exportCSVReport() {
    const apps = DSMS.getStore('applications', []);
    let csvContent = 'data:text/csv;charset=utf-8,Application ID,Student Name,Email,Institution,Course,Score,Family Income,Scholarship Scheme,Amount,Status,Submission Date\n';

    apps.forEach(a => {
      const row = `"${a.id}","${a.studentName}","${a.studentEmail}","${a.institution}","${a.course}","${a.academicScore}","${a.familyIncome}","${a.scholarshipName}","${a.amount}","${a.statusLabel || a.status}","${a.submissionDate}"`;
      csvContent += row + '\n';
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ScholarSetu_Report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    DSMS.showToast('CSV Report downloaded successfully.', 'success');
  }

  return {
    renderDashboard,
    renderAuthorityReviewPage,
    approveSanctionOrder,
    rejectSanction,
    renderManageScholarshipsPage,
    handleSaveScheme,
    openCreateSchemeModal,
    openEditSchemeModal,
    deleteScheme,
    renderDisbursementPage,
    disburseSelectedBatch,
    renderReportsPage,
    exportCSVReport
  };
})();
