/**
 * DIGITAL SCHOLARSHIP MANAGEMENT SYSTEM (SDG 4)
 * Multi-Step Application Engine, Form Wizard, File Simulator & Status Timeline Tracker
 */

const DSMS_APPLICATIONS = (function () {
  'use strict';

  let currentStep = 1;
  const totalSteps = 5;

  // Form State Store during creation
  let applicationDraft = {
    schemeId: '',
    personal: {},
    academic: {},
    financial: {},
    documents: []
  };

  // Get all applications from storage
  function getAllApplications() {
    return DSMS.getStore('applications', []);
  }

  // Get application by ID
  function getApplicationById(id) {
    const list = getAllApplications();
    return list.find(a => a.id === id) || null;
  }

  // Save new application
  function saveApplication(app) {
    const list = getAllApplications();
    list.unshift(app);
    DSMS.setStore('applications', list);
    return app;
  }

  // Update existing application
  function updateApplication(app) {
    const list = getAllApplications();
    const index = list.findIndex(a => a.id === app.id);
    if (index > -1) {
      list[index] = app;
      DSMS.setStore('applications', list);
    }
  }

  // ==========================================
  // MULTI-STEP APPLICATION WIZARD ENGINE
  // ==========================================

  function initApplicationWizard() {
    // 1. Check if user is logged in
    let user = DSMS.getCurrentUser();
    if (!user) {
      // Auto assign demo student for convenience
      user = DSMS.getStore('users', [])[0];
      DSMS.setCurrentUser(user);
    }

    // 2. Resolve Scheme
    const schemeId = DSMS.getQueryParam('scheme') || 'SCH-NMSP-2026';
    const scholarships = DSMS.getStore('scholarships', []);
    const scheme = scholarships.find(s => s.id === schemeId) || scholarships[0];
    applicationDraft.schemeId = scheme.id;

    // Set banner info
    const bannerTitle = document.getElementById('wizardSchemeTitle');
    const bannerAmount = document.getElementById('wizardSchemeAmount');
    if (bannerTitle) bannerTitle.textContent = scheme.title;
    if (bannerAmount) bannerAmount.textContent = scheme.formattedAmount;

    // 3. Pre-populate Personal Info from student profile
    if (user) {
      const nameInput = document.getElementById('appFullName');
      const emailInput = document.getElementById('appEmail');
      const phoneInput = document.getElementById('appMobile');
      const dobInput = document.getElementById('appDob');
      const genderInput = document.getElementById('appGender');
      const addressInput = document.getElementById('appAddress');

      if (nameInput) nameInput.value = user.name || '';
      if (emailInput) emailInput.value = user.email || '';
      if (phoneInput) phoneInput.value = user.phone || '';
      if (dobInput && user.dob) dobInput.value = user.dob;
      if (genderInput && user.gender) genderInput.value = user.gender;
      if (addressInput && user.address) addressInput.value = user.address;

      // Academic Defaults
      const instInput = document.getElementById('appInstitution');
      const courseInput = document.getElementById('appCourse');
      const yearInput = document.getElementById('appYear');
      const regInput = document.getElementById('appRegNo');
      if (instInput && user.institution) instInput.value = user.institution;
      if (courseInput && user.course) courseInput.value = user.course;
      if (yearInput && user.year) yearInput.value = user.year;
      if (regInput && user.studentId) regInput.value = user.studentId;

      // Financial Defaults
      const incomeInput = document.getElementById('appFamilyIncome');
      const certNoInput = document.getElementById('appIncomeCertNo');
      const bankInput = document.getElementById('appBankName');
      const accInput = document.getElementById('appAccountNo');
      const ifscInput = document.getElementById('appIfsc');
      if (incomeInput && user.familyIncome) incomeInput.value = user.familyIncome;
      if (certNoInput && user.incomeCertNo) certNoInput.value = user.incomeCertNo;
      if (bankInput && user.bankName) bankInput.value = user.bankName;
      if (accInput && user.accountNumber) accInput.value = user.accountNumber;
      if (ifscInput && user.ifscCode) ifscInput.value = user.ifscCode;
    }

    goToStep(1);
  }

  function goToStep(step) {
    if (step < 1 || step > totalSteps) return;

    // Validate current step before advancing
    if (step > currentStep && !validateStep(currentStep)) {
      return;
    }

    // Hide all step sections
    for (let i = 1; i <= totalSteps; i++) {
      const pane = document.getElementById(`stepPane${i}`);
      const node = document.getElementById(`stepNode${i}`);
      if (pane) pane.style.display = i === step ? 'block' : 'none';
      if (node) {
        node.classList.remove('active', 'completed');
        if (i === step) node.classList.add('active');
        else if (i < step) node.classList.add('completed');
      }
    }

    // Update progress bar width
    const progressBar = document.getElementById('wizardProgressBar');
    if (progressBar) {
      const progressPercent = ((step - 1) / (totalSteps - 1)) * 100;
      progressBar.style.width = `${progressPercent}%`;
    }

    currentStep = step;

    // If step 5 (Review), populate summary
    if (step === 5) {
      populateReviewSummary();
    }

    window.scrollTo({ top: 120, behavior: 'smooth' });
  }

  function validateStep(step) {
    if (step === 1) {
      const name = document.getElementById('appFullName')?.value.trim();
      const email = document.getElementById('appEmail')?.value.trim();
      const mobile = document.getElementById('appMobile')?.value.trim();
      if (!name || !email || !mobile) {
        DSMS.showToast('Please complete all mandatory personal fields.', 'warning');
        return false;
      }
    } else if (step === 2) {
      const inst = document.getElementById('appInstitution')?.value;
      const course = document.getElementById('appCourse')?.value.trim();
      const score = document.getElementById('appScore')?.value.trim();
      if (!inst || !course || !score) {
        DSMS.showToast('Please fill all mandatory academic details and score.', 'warning');
        return false;
      }
    } else if (step === 3) {
      const income = document.getElementById('appFamilyIncome')?.value;
      const bank = document.getElementById('appBankName')?.value.trim();
      const acc = document.getElementById('appAccountNo')?.value.trim();
      const ifsc = document.getElementById('appIfsc')?.value.trim();
      if (!income || !bank || !acc || !ifsc) {
        DSMS.showToast('Please fill all mandatory financial and bank account details.', 'warning');
        return false;
      }
    } else if (step === 4) {
      // Documents check: simulated check
      const aadhaarFile = document.getElementById('fileDocAadhaar')?.files[0] || document.getElementById('previewAadhaar');
      const incomeFile = document.getElementById('fileDocIncome')?.files[0] || document.getElementById('previewIncome');
      if (!aadhaarFile || !incomeFile) {
        DSMS.showToast('Please upload at least Identity Proof and Income Certificate.', 'warning');
        return false;
      }
    }
    return true;
  }

  // Handle simulated file change
  function handleFileSelect(inputEl, previewId, docName) {
    const previewBox = document.getElementById(previewId);
    if (!previewBox || !inputEl.files || !inputEl.files[0]) return;

    const file = inputEl.files[0];
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2) + ' MB';

    previewBox.innerHTML = `
      <div class="file-preview-chip">
        <span class="file-name"><i class="fas fa-file-pdf text-danger"></i> ${file.name} (${sizeMb})</span>
        <span class="badge badge-success"><i class="fas fa-check"></i> Attached</span>
      </div>
    `;

    // Store in draft documents
    const docObj = {
      name: docName,
      fileName: file.name,
      size: sizeMb,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    };

    const existingIndex = applicationDraft.documents.findIndex(d => d.name === docName);
    if (existingIndex > -1) {
      applicationDraft.documents[existingIndex] = docObj;
    } else {
      applicationDraft.documents.push(docObj);
    }

    DSMS.showToast(`${docName} attached successfully.`, 'info');
  }

  // Populate Review step 5
  function populateReviewSummary() {
    const scholarships = DSMS.getStore('scholarships', []);
    const scheme = scholarships.find(s => s.id === applicationDraft.schemeId) || scholarships[0];

    const reviewSchemeEl = document.getElementById('reviewSchemeName');
    const reviewAmountEl = document.getElementById('reviewAmount');
    const reviewNameEl = document.getElementById('reviewFullName');
    const reviewEmailEl = document.getElementById('reviewEmail');
    const reviewPhoneEl = document.getElementById('reviewPhone');
    const reviewInstEl = document.getElementById('reviewInstitution');
    const reviewCourseEl = document.getElementById('reviewCourse');
    const reviewScoreEl = document.getElementById('reviewScore');
    const reviewIncomeEl = document.getElementById('reviewIncome');
    const reviewBankEl = document.getElementById('reviewBank');
    const reviewDocsContainer = document.getElementById('reviewDocsList');

    if (reviewSchemeEl) reviewSchemeEl.textContent = scheme.title;
    if (reviewAmountEl) reviewAmountEl.textContent = scheme.formattedAmount;
    if (reviewNameEl) reviewNameEl.textContent = document.getElementById('appFullName')?.value;
    if (reviewEmailEl) reviewEmailEl.textContent = document.getElementById('appEmail')?.value;
    if (reviewPhoneEl) reviewPhoneEl.textContent = document.getElementById('appMobile')?.value;
    if (reviewInstEl) reviewInstEl.textContent = document.getElementById('appInstitution')?.value;
    if (reviewCourseEl) reviewCourseEl.textContent = document.getElementById('appCourse')?.value;
    if (reviewScoreEl) reviewScoreEl.textContent = document.getElementById('appScore')?.value + '%';
    if (reviewIncomeEl) reviewIncomeEl.textContent = DSMS.formatINR(document.getElementById('appFamilyIncome')?.value);
    if (reviewBankEl) reviewBankEl.textContent = `${document.getElementById('appBankName')?.value} (A/c: ${document.getElementById('appAccountNo')?.value}, IFSC: ${document.getElementById('appIfsc')?.value})`;

    if (reviewDocsContainer) {
      // Collect docs
      const docs = applicationDraft.documents.length > 0 ? applicationDraft.documents : [
        { name: 'Identity Proof (Aadhaar)', fileName: 'aadhaar_card.pdf', size: '1.2 MB' },
        { name: 'Income Certificate', fileName: 'income_certificate_2026.pdf', size: '890 KB' },
        { name: 'Previous Marksheet', fileName: 'academic_transcript.pdf', size: '1.5 MB' }
      ];

      reviewDocsContainer.innerHTML = docs.map(d => `
        <div class="file-preview-chip mb-1">
          <span class="file-name"><i class="fas fa-file-alt text-primary"></i> ${d.name}: <strong>${d.fileName}</strong></span>
          <span class="badge badge-neutral">${d.size || '1.0 MB'}</span>
        </div>
      `).join('');
    }
  }

  // Final Application Submission
  function submitFinalApplication(event) {
    if (event) event.preventDefault();

    const declaration = document.getElementById('appDeclaration')?.checked;
    if (!declaration) {
      DSMS.showToast('Please check the declaration box before submitting.', 'warning');
      return;
    }

    const btn = document.getElementById('btnFinalSubmitApp');
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner"></span> Generating Application SCH-ID...';
    }

    setTimeout(() => {
      const user = DSMS.getCurrentUser() || DSMS.getStore('users', [])[0];
      const scholarships = DSMS.getStore('scholarships', []);
      const scheme = scholarships.find(s => s.id === applicationDraft.schemeId) || scholarships[0];

      const newAppId = 'SCH-2026-00' + Math.floor(100 + Math.random() * 900);
      const submissionDate = new Date().toISOString().split('T')[0];

      const defaultDocs = [
        { name: 'Identity Proof (Aadhaar)', fileName: 'aadhaar_card_doc.pdf', size: '1.2 MB', status: 'Pending', date: submissionDate },
        { name: 'Income Certificate', fileName: 'income_certificate_valid.pdf', size: '890 KB', status: 'Pending', date: submissionDate },
        { name: 'Academic Marksheet', fileName: 'academic_record_2026.pdf', size: '1.5 MB', status: 'Pending', date: submissionDate }
      ];

      const newApplication = {
        id: newAppId,
        scholarshipId: scheme.id,
        scholarshipName: scheme.title,
        amount: scheme.amount,
        studentId: user.id,
        studentName: document.getElementById('appFullName')?.value || user.name,
        studentEmail: document.getElementById('appEmail')?.value || user.email,
        studentPhone: document.getElementById('appMobile')?.value || user.phone,
        institution: document.getElementById('appInstitution')?.value || user.institution,
        course: document.getElementById('appCourse')?.value || user.course,
        year: document.getElementById('appYear')?.value || '1st Year',
        registrationNo: document.getElementById('appRegNo')?.value || 'REG-2026-091',
        academicScore: (document.getElementById('appScore')?.value || '85') + '%',
        familyIncome: Number(document.getElementById('appFamilyIncome')?.value || 180000),
        incomeCertNo: document.getElementById('appIncomeCertNo')?.value || 'INC/2026/001',
        bankName: document.getElementById('appBankName')?.value || 'State Bank of India',
        accountNo: document.getElementById('appAccountNo')?.value || 'XXXX-XXXX-9912',
        ifsc: document.getElementById('appIfsc')?.value || 'SBIN0001234',
        submissionDate: submissionDate,
        status: 'institution_pending',
        statusLabel: 'Under Institution Verification',
        currentStage: 2,
        institutionRemarks: 'Application queued for document verification by the College Verification Cell.',
        authorityRemarks: '',
        history: [
          { stage: 'Application Submitted', date: new Date().toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }), actor: `Student (${user.name})`, status: 'completed', remarks: 'Application registered digitally on ScholarSetu.' },
          { stage: 'Institution Verification', date: 'In Progress', actor: document.getElementById('appInstitution')?.value, status: 'current', remarks: 'Pending verification of academic standing and income certificate.' },
          { stage: 'Documents Verified', date: 'Pending', actor: 'Institution Verification Officer', status: 'pending', remarks: 'Awaiting verification completion.' },
          { stage: 'Government Review & Sanction', date: 'Pending', actor: 'Ministry Sanction Board', status: 'pending', remarks: 'Will proceed after institutional verification.' },
          { stage: 'DBT Fund Disbursement', date: 'Pending', actor: 'PFMS Gateway', status: 'pending', remarks: 'Direct transfer upon sanction approval.' }
        ],
        documents: applicationDraft.documents.length > 0 ? applicationDraft.documents : defaultDocs
      };

      saveApplication(newApplication);

      // Trigger notifications
      DSMS_NOTIF.sendNotification(
        user.id,
        'Application Submitted: ' + newAppId,
        `Your application for ${scheme.title} has been submitted. Status: Under Institution Verification.`,
        'success',
        `application-status.html?id=${newAppId}`
      );

      // Trigger institution notification
      DSMS_NOTIF.sendNotification(
        'usr-inst-1',
        'New Verification Request: ' + newAppId,
        `New application submitted by ${newApplication.studentName} for ${scheme.title}. Please verify documents.`,
        'info',
        `institution-review.html?id=${newAppId}`
      );

      DSMS.showToast(`Application ${newAppId} submitted successfully!`, 'success', 'Submitted');

      setTimeout(() => {
        window.location.href = `application-status.html?id=${newAppId}`;
      }, 1000);
    }, 800);
  }

  // ==========================================
  // APPLICATION STATUS TIMELINE TRACKER ENGINE
  // ==========================================

  function renderApplicationStatusPage() {
    const id = DSMS.getQueryParam('id') || 'SCH-2026-00125';
    const app = getApplicationById(id);
    const container = document.getElementById('timelineContainer');
    const headerAppId = document.getElementById('trackerAppId');
    const headerScheme = document.getElementById('trackerSchemeName');
    const headerStatusBadge = document.getElementById('trackerStatusBadge');
    const studentNameEl = document.getElementById('trackerStudentName');
    const submittedDateEl = document.getElementById('trackerSubmitDate');
    const instEl = document.getElementById('trackerInstitution');
    const amountEl = document.getElementById('trackerAmount');

    if (!app) {
      if (container) {
        container.innerHTML = `
          <div class="card text-center" style="padding: 3rem;">
            <i class="fas fa-exclamation-circle text-danger" style="font-size: 2.5rem; margin-bottom: 1rem;"></i>
            <h3>Application ID Not Found</h3>
            <p class="text-muted">No record found for reference <strong>${id}</strong>.</p>
            <a href="student-dashboard.html" class="btn btn-primary mt-2">Return to Dashboard</a>
          </div>
        `;
      }
      return;
    }

    // Populate header details
    if (headerAppId) headerAppId.textContent = app.id;
    if (headerScheme) headerScheme.textContent = app.scholarshipName;
    if (studentNameEl) studentNameEl.textContent = app.studentName;
    if (submittedDateEl) submittedDateEl.textContent = DSMS.formatDate(app.submissionDate);
    if (instEl) instEl.textContent = app.institution;
    if (amountEl) amountEl.textContent = DSMS.formatINR(app.amount);

    if (headerStatusBadge) {
      let badgeClass = 'badge-warning';
      if (app.status === 'disbursed') badgeClass = 'badge-success';
      if (app.status === 'rejected') badgeClass = 'badge-danger';
      if (app.status === 'institution_verified' || app.status === 'authority_approved') badgeClass = 'badge-info';

      headerStatusBadge.className = `badge ${badgeClass}`;
      headerStatusBadge.innerHTML = `<span class="badge-dot"></span> ${app.statusLabel || app.status}`;
    }

    // Render Timeline Steps
    if (container) {
      const stages = [
        { key: 'submitted', title: '1. Application Submitted', desc: 'Student submitted application form & digital certificates online.' },
        { key: 'inst_review', title: '2. Institution Verification', desc: 'Educational institution verifies student enrollment, academic records & attendance.' },
        { key: 'docs_verified', title: '3. Documents Verified', desc: 'Aadhaar, Income certificate & Caste credentials digitally validated.' },
        { key: 'govt_review', title: '4. Government Review & Sanction', desc: 'Ministry committee validates budget allocation & generates sanction order.' },
        { key: 'disbursement', title: '5. Direct Benefit Transfer (DBT)', desc: 'Scholarship grant transferred directly to student Aadhaar-linked bank account via PFMS.' }
      ];

      container.innerHTML = stages.map((st, idx) => {
        const stepNum = idx + 1;
        const hist = (app.history && app.history[idx]) ? app.history[idx] : null;
        
        let rowClass = 'is-pending';
        let icon = '<i class="far fa-circle"></i>';

        if (app.status === 'rejected' && (hist && hist.status === 'rejected')) {
          rowClass = 'is-rejected';
          icon = '<i class="fas fa-times"></i>';
        } else if (stepNum < app.currentStage || (stepNum === 5 && app.status === 'disbursed')) {
          rowClass = 'is-done';
          icon = '<i class="fas fa-check"></i>';
        } else if (stepNum === app.currentStage && app.status !== 'rejected') {
          rowClass = 'is-current';
          icon = '<i class="fas fa-sync-alt fa-spin"></i>';
        }

        return `
          <div class="timeline-step-row ${rowClass}">
            <div class="timeline-connector-line"></div>
            <div class="timeline-icon-box">
              ${icon}
            </div>
            <div class="timeline-content-card">
              <div class="timeline-content-header">
                <h4 class="timeline-step-title">${st.title}</h4>
                <span class="timeline-date-stamp">${hist ? hist.date : 'Pending'}</span>
              </div>
              <p class="timeline-step-desc">${st.desc}</p>
              ${hist && hist.remarks ? `
                <div class="timeline-remarks">
                  <strong><i class="fas fa-comment-alt text-primary"></i> ${hist.actor || 'Remark'}:</strong> ${hist.remarks}
                </div>
              ` : ''}
            </div>
          </div>
        `;
      }).join('');
    }
  }

  return {
    initApplicationWizard,
    goToStep,
    handleFileSelect,
    submitFinalApplication,
    renderApplicationStatusPage,
    getAllApplications,
    getApplicationById,
    saveApplication,
    updateApplication
  };
})();
