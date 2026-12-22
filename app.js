document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  renderKPIs();
  renderCharts();
  renderTablesSummary();
  renderStakeholders();
  renderQueries();
  initFilters();
  renderAssessmentsTable(PROJECT_DATA.assessmentsSample);
});

function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-panel");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      buttons.forEach(b => b.classList.remove("active"));
      panels.forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(target).classList.add("active");
    });
  });
}

function renderKPIs() {
  const container = document.getElementById("kpi-container");
  const { kpis, meta } = PROJECT_DATA;
  const items = [
    { label: "ER Database Tables", value: kpis.totalTables, sub: "PostgreSQL + PostGIS" },
    { label: "Synthetic Records / Table", value: kpis.syntheticRowsPerTable + "+", sub: "Total 1,400+ test rows" },
    { label: "Spatial & Attr. Queries", value: kpis.totalSpatialQueries, sub: "Supporting Use-Cases" },
    { label: "Projection (CRS)", value: "EPSG:5254", sub: meta.pilotArea + " pilot" }
  ];

  container.innerHTML = items.map(item => `
    <div class="kpi-card">
      <div class="kpi-label">${item.label}</div>
      <div class="kpi-value">${item.value}</div>
      <div class="kpi-sub">${item.sub}</div>
    </div>
  `).join("");
}

function renderCharts() {
  const sample = PROJECT_DATA.assessmentsSample;
  const total = sample.length;

  const levelCounts = {
    HighAccessibility: sample.filter(x => x.level === "HighAccessibility").length,
    ModerateBarrier: sample.filter(x => x.level === "ModerateBarrier").length,
    HighInequalityRisk: sample.filter(x => x.level === "HighInequalityRisk").length
  };

  const levelContainer = document.getElementById("chart-accessibility");
  const levels = [
    { label: "High Accessibility", count: levelCounts.HighAccessibility, color: "#2a9d8f" },
    { label: "Moderate Barrier", count: levelCounts.ModerateBarrier, color: "#e9c46a" },
    { label: "High Inequality Risk", count: levelCounts.HighInequalityRisk, color: "#d62828" }
  ];

  levelContainer.innerHTML = levels.map(l => {
    const pct = Math.round((l.count / total) * 100);
    return `
      <div class="bar-row">
        <div class="bar-label">${l.label}</div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${pct}%; background-color:${l.color};"></div>
        </div>
        <div class="bar-value">${l.count} (${pct}%)</div>
      </div>
    `;
  }).join("");

  const slopeContainer = document.getElementById("chart-slope");
  const slopes = [
    { label: "Low (<10°)", count: sample.filter(x => x.slopeClass === "Low").length, color: "#2a9d8f" },
    { label: "Moderate (10°-20°)", count: sample.filter(x => x.slopeClass === "Moderate").length, color: "#e9c46a" },
    { label: "Steep (>20°)", count: sample.filter(x => x.slopeClass === "Steep").length, color: "#e76f51" }
  ];

  slopeContainer.innerHTML = slopes.map(s => {
    const pct = Math.round((s.count / total) * 100);
    return `
      <div class="bar-row">
        <div class="bar-label">${s.label}</div>
        <div class="bar-track">
          <div class="bar-fill" style="width:${pct}%; background-color:${s.color};"></div>
        </div>
        <div class="bar-value">${s.count} (${pct}%)</div>
      </div>
    `;
  }).join("");
}

function renderTablesSummary() {
  const tbody = document.getElementById("tables-summary-body");
  tbody.innerHTML = PROJECT_DATA.tablesSummary.map(t => `
    <tr>
      <td><strong>${t.name}</strong></td>
      <td><code>${t.pk}</code></td>
      <td>${t.geom}</td>
      <td><span class="badge badge-high">${t.rows} rows</span></td>
    </tr>
  `).join("");
}

function renderStakeholders() {
  const tbody = document.getElementById("stakeholders-body");
  tbody.innerHTML = PROJECT_DATA.stakeholders.map(s => `
    <tr>
      <td><strong>${s.name}</strong></td>
      <td><span class="badge badge-moderate">${s.role}</span></td>
      <td>${s.usage}</td>
    </tr>
  `).join("");
}

function renderQueries() {
  const container = document.getElementById("queries-container");
  container.innerHTML = PROJECT_DATA.sqlQueries.map(q => `
    <div class="query-box">
      <h4>${q.id}: ${q.title}</h4>
      <p>${q.purpose}</p>
      <pre><code>${q.sql}</code></pre>
    </div>
  `).join("");
}

function initFilters() {
  const searchInput = document.getElementById("filter-search");
  const levelSelect = document.getElementById("filter-level");
  const slopeSelect = document.getElementById("filter-slope");

  const applyFilters = () => {
    const term = searchInput.value.toLowerCase();
    const level = levelSelect.value;
    const slope = slopeSelect.value;

    const filtered = PROJECT_DATA.assessmentsSample.filter(item => {
      const matchTerm = item.settlement.toLowerCase().includes(term) || item.district.toLowerCase().includes(term);
      const matchLevel = level === "ALL" || item.level === level;
      const matchSlope = slope === "ALL" || item.slopeClass === slope;
      return matchTerm && matchLevel && matchSlope;
    });

    renderAssessmentsTable(filtered);
  };

  searchInput.addEventListener("input", applyFilters);
  levelSelect.addEventListener("change", applyFilters);
  slopeSelect.addEventListener("change", applyFilters);
}

function renderAssessmentsTable(rows) {
  const tbody = document.getElementById("assessments-body");
  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:#64748b;">No matching records found.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map(r => {
    const badgeClass =
      r.level === "HighAccessibility" ? "badge-high" :
      r.level === "ModerateBarrier" ? "badge-moderate" : "badge-risk";

    return `
      <tr>
        <td><strong>${r.settlement}</strong></td>
        <td>${r.district}</td>
        <td>${r.type}</td>
        <td>${r.pop}</td>
        <td>${r.elevation} m</td>
        <td>${r.slope}° (${r.slopeClass})</td>
        <td>${r.distance.toLocaleString()} m</td>
        <td><span class="badge ${badgeClass}">${r.level}</span></td>
      </tr>
    `;
  }).join("");
}
