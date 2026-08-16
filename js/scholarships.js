/**
 * DIGITAL SCHOLARSHIP MANAGEMENT SYSTEM (SDG 4)
 * Scholarship Catalog Discovery, Multi-faceted Filtering, Sorting & Details Controller
 */

const DSMS_SCHOLARSHIPS = (function () {
  'use strict';

  let currentFilters = {
    search: '',
    category: 'all',
    state: 'all',
    level: 'all',
    gender: 'all',
    maxIncome: 1000000,
    sortBy: 'default'
  };

  // Get all scholarships from storage
  function getAllScholarships() {
    return DSMS.getStore('scholarships', []);
  }

  // Get saved bookmark IDs
  function getSavedIds() {
    return DSMS.getStore('saved_scholarships', []);
  }

  // Toggle bookmark / save scholarship
  function toggleSaveScholarship(id, event) {
    if (event) event.stopPropagation();
    let saved = getSavedIds();
    const index = saved.indexOf(id);

    if (index > -1) {
      saved.splice(index, 1);
      DSMS.showToast('Scholarship removed from saved list.', 'info');
    } else {
      saved.push(id);
      DSMS.showToast('Scholarship saved to your bookmarks!', 'success');
    }

    DSMS.setStore('saved_scholarships', saved);

    // Refresh UI if on list page
    const container = document.getElementById('scholarshipGrid');
    if (container) renderCatalog();

    // Refresh button if on details page
    const bookmarkBtn = document.getElementById('btnBookmarkDetails');
    if (bookmarkBtn) {
      const isSaved = saved.includes(id);
      bookmarkBtn.innerHTML = isSaved ? '<i class="fas fa-bookmark text-warning"></i> Saved Scheme' : '<i class="far fa-bookmark"></i> Save Scheme';
    }
  }

  // Apply filters and sorting
  function getFilteredScholarships() {
    const list = getAllScholarships();

    return list.filter(item => {
      // 1. Search Query
      if (currentFilters.search) {
        const q = currentFilters.search.toLowerCase();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchProvider = item.provider.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        if (!matchTitle && !matchProvider && !matchDesc) return false;
      }

      // 2. Category
      if (currentFilters.category !== 'all' && item.category !== currentFilters.category) {
        return false;
      }

      // 3. State
      if (currentFilters.state !== 'all' && item.state !== 'All India' && item.state !== currentFilters.state) {
        return false;
      }

      // 4. Education Level
      if (currentFilters.level !== 'all' && !item.level.toLowerCase().includes(currentFilters.level.toLowerCase())) {
        return false;
      }

      // 5. Gender
      if (currentFilters.gender !== 'all' && item.gender !== 'All' && item.gender !== currentFilters.gender) {
        return false;
      }

      // 6. Max Income
      if (item.incomeLimit > currentFilters.maxIncome) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (currentFilters.sortBy === 'amount-high') return b.amount - a.amount;
      if (currentFilters.sortBy === 'amount-low') return a.amount - b.amount;
      if (currentFilters.sortBy === 'deadline') return new Date(a.deadline) - new Date(b.deadline);
      return 0; // Default order
    });
  }

  // Render Catalog Grid in pages/scholarships.html
  function renderCatalog() {
    const container = document.getElementById('scholarshipGrid');
    const countEl = document.getElementById('scholarshipResultCount');
    const emptyState = document.getElementById('scholarshipEmptyState');

    if (!container) return;

    const filtered = getFilteredScholarships();
    const savedIds = getSavedIds();

    if (countEl) {
      countEl.textContent = `${filtered.length} scholarship scheme${filtered.length === 1 ? '' : 's'} available`;
    }

    if (filtered.length === 0) {
      container.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    container.innerHTML = filtered.map(s => {
      const isSaved = savedIds.includes(s.id);
      return `
        <div class="card card-hover" style="display: flex; flex-direction: column; position: relative;">
          <div class="card-header">
            <span class="badge badge-info"><i class="fas fa-layer-group"></i> ${s.category}</span>
            <button class="btn-icon" style="background: none; border: none; font-size: 1.15rem; color: ${isSaved ? '#f59e0b' : '#94a3b8'}; cursor: pointer;" title="${isSaved ? 'Remove from Saved' : 'Save Scheme'}" onclick="DSMS_SCHOLARSHIPS.toggleSaveScholarship('${s.id}', event)">
              <i class="${isSaved ? 'fas' : 'far'} fa-bookmark"></i>
            </button>
          </div>
          
          <div class="card-body" style="flex: 1;">
            <h3 style="font-size: 1.18rem; font-weight: 700; margin-bottom: 0.35rem; color: var(--primary-900); line-height: 1.35;">
              <a href="scholarship-details.html?id=${s.id}" style="color: inherit;">${s.title}</a>
            </h3>
            <p style="font-size: 0.8rem; color: var(--slate-500); font-weight: 600; margin-bottom: 0.85rem;">
              <i class="fas fa-landmark"></i> ${s.provider}
            </p>

            <div style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: var(--radius-md); padding: 0.75rem 1rem; margin-bottom: 1rem;">
              <div class="d-flex justify-between align-items-center">
                <span style="font-size: 0.78rem; color: var(--slate-500); font-weight: 600;">Financial Benefit</span>
                <span style="font-size: 1.2rem; font-weight: 800; color: var(--accent-600);">${s.formattedAmount}</span>
              </div>
            </div>

            <p style="font-size: 0.84rem; color: var(--slate-600); line-height: 1.5; margin-bottom: 1rem;">
              ${s.description}
            </p>

            <div style="display: flex; flex-direction: column; gap: 0.4rem; font-size: 0.78rem; color: var(--slate-600); border-top: 1px dashed var(--slate-200); padding-top: 0.75rem;">
              <div><strong><i class="fas fa-map-marker-alt text-primary"></i> State Eligibility:</strong> ${s.state}</div>
              <div><strong><i class="fas fa-user-graduate text-primary"></i> Level:</strong> ${s.level}</div>
              <div><strong><i class="fas fa-wallet text-primary"></i> Family Income Cap:</strong> &le; ${DSMS.formatINR(s.incomeLimit)} / year</div>
              <div><strong><i class="far fa-calendar-alt text-danger"></i> Application Deadline:</strong> <span class="text-danger" style="font-weight: 700;">${DSMS.formatDate(s.deadline)}</span></div>
            </div>
          </div>

          <div class="card-footer">
            <a href="scholarship-details.html?id=${s.id}" class="btn btn-sm btn-outline">
              <i class="fas fa-info-circle"></i> View Guidelines
            </a>
            <a href="application.html?scheme=${s.id}" class="btn btn-sm btn-accent">
              <i class="fas fa-paper-plane"></i> Apply Now
            </a>
          </div>
        </div>
      `;
    }).join('');
  }

  // Bind filter events on pages/scholarships.html
  function initFilters() {
    const searchInput = document.getElementById('searchQuery');
    const categorySelect = document.getElementById('filterCategory');
    const stateSelect = document.getElementById('filterState');
    const levelSelect = document.getElementById('filterLevel');
    const genderSelect = document.getElementById('filterGender');
    const sortSelect = document.getElementById('sortScholarships');
    const incomeRange = document.getElementById('filterIncomeRange');
    const incomeLabel = document.getElementById('incomeRangeLabel');
    const resetBtn = document.getElementById('btnResetFilters');

    // Parse URL params if coming from Home Hero Search
    const urlQuery = DSMS.getQueryParam('q');
    const urlCat = DSMS.getQueryParam('cat');
    if (urlQuery) {
      currentFilters.search = urlQuery;
      if (searchInput) searchInput.value = urlQuery;
    }
    if (urlCat && urlCat !== 'all') {
      currentFilters.category = urlCat;
      if (categorySelect) categorySelect.value = urlCat;
    }

    if (searchInput) {
      searchInput.oninput = (e) => {
        currentFilters.search = e.target.value;
        renderCatalog();
      };
    }

    if (categorySelect) {
      categorySelect.onchange = (e) => {
        currentFilters.category = e.target.value;
        renderCatalog();
      };
    }

    if (stateSelect) {
      stateSelect.onchange = (e) => {
        currentFilters.state = e.target.value;
        renderCatalog();
      };
    }

    if (levelSelect) {
      levelSelect.onchange = (e) => {
        currentFilters.level = e.target.value;
        renderCatalog();
      };
    }

    if (genderSelect) {
      genderSelect.onchange = (e) => {
        currentFilters.gender = e.target.value;
        renderCatalog();
      };
    }

    if (sortSelect) {
      sortSelect.onchange = (e) => {
        currentFilters.sortBy = e.target.value;
        renderCatalog();
      };
    }

    if (incomeRange && incomeLabel) {
      incomeRange.oninput = (e) => {
        const val = Number(e.target.value);
        currentFilters.maxIncome = val;
        incomeLabel.textContent = val >= 1000000 ? 'All Incomes (Up to ₹10 Lakhs+)' : `Up to ${DSMS.formatINR(val)}`;
        renderCatalog();
      };
    }

    if (resetBtn) {
      resetBtn.onclick = () => {
        currentFilters = { search: '', category: 'all', state: 'all', level: 'all', gender: 'all', maxIncome: 1000000, sortBy: 'default' };
        if (searchInput) searchInput.value = '';
        if (categorySelect) categorySelect.value = 'all';
        if (stateSelect) stateSelect.value = 'all';
        if (levelSelect) levelSelect.value = 'all';
        if (genderSelect) genderSelect.value = 'all';
        if (sortSelect) sortSelect.value = 'default';
        if (incomeRange) incomeRange.value = 1000000;
        if (incomeLabel) incomeLabel.textContent = 'All Incomes (Up to ₹10 Lakhs+)';
        renderCatalog();
        DSMS.showToast('Search filters reset to default.', 'info');
      };
    }

    renderCatalog();
  }

  // Render Scholarship Details page
  function renderDetailsPage() {
    const id = DSMS.getQueryParam('id') || 'SCH-NMSP-2026';
    const list = getAllScholarships();
    const item = list.find(s => s.id === id) || list[0];

    if (!item) return;

    const saved = getSavedIds();
    const isSaved = saved.includes(item.id);

    // Populate DOM elements
    const titleEl = document.getElementById('detailsTitle');
    const providerEl = document.getElementById('detailsProvider');
    const amountEl = document.getElementById('detailsAmount');
    const deadlineEl = document.getElementById('detailsDeadline');
    const categoryEl = document.getElementById('detailsCategory');
    const descEl = document.getElementById('detailsDescription');
    const eligibilityEl = document.getElementById('detailsEligibility');
    const benefitsEl = document.getElementById('detailsBenefits');
    const stateEl = document.getElementById('detailsState');
    const levelEl = document.getElementById('detailsLevel');
    const incomeLimitEl = document.getElementById('detailsIncomeLimit');
    const minScoreEl = document.getElementById('detailsMinScore');
    const docsContainer = document.getElementById('detailsDocsList');
    const applyBtn = document.getElementById('btnApplyDetails');
    const bookmarkBtn = document.getElementById('btnBookmarkDetails');

    if (titleEl) titleEl.textContent = item.title;
    if (providerEl) providerEl.innerHTML = `<i class="fas fa-landmark"></i> ${item.provider}`;
    if (amountEl) amountEl.textContent = item.formattedAmount;
    if (deadlineEl) deadlineEl.textContent = DSMS.formatDate(item.deadline);
    if (categoryEl) categoryEl.textContent = item.category;
    if (descEl) descEl.textContent = item.description;
    if (eligibilityEl) eligibilityEl.textContent = item.eligibility;
    if (benefitsEl) benefitsEl.textContent = item.benefits;
    if (stateEl) stateEl.textContent = item.state;
    if (levelEl) levelEl.textContent = item.level;
    if (incomeLimitEl) incomeLimitEl.textContent = DSMS.formatINR(item.incomeLimit) + ' per annum';
    if (minScoreEl) minScoreEl.textContent = `${item.minScore}% marks`;

    if (applyBtn) {
      applyBtn.href = `application.html?scheme=${item.id}`;
    }

    if (bookmarkBtn) {
      bookmarkBtn.innerHTML = isSaved ? '<i class="fas fa-bookmark text-warning"></i> Saved Scheme' : '<i class="far fa-bookmark"></i> Save Scheme';
      bookmarkBtn.onclick = (e) => toggleSaveScholarship(item.id, e);
    }

    if (docsContainer && item.requiredDocuments) {
      docsContainer.innerHTML = item.requiredDocuments.map(doc => `
        <div style="background: var(--slate-50); border: 1px solid var(--slate-200); border-radius: var(--radius-md); padding: 0.75rem 1rem; display: flex; align-items: center; gap: 0.75rem;">
          <div class="metric-icon-box bg-blue-soft" style="width: 32px; height: 32px; font-size: 0.9rem;">
            <i class="fas fa-file-pdf"></i>
          </div>
          <span style="font-size: 0.88rem; font-weight: 600; color: var(--slate-800);">${doc}</span>
        </div>
      `).join('');
    }
  }

  return {
    getAllScholarships,
    getSavedIds,
    toggleSaveScholarship,
    initFilters,
    renderCatalog,
    renderDetailsPage
  };
})();
