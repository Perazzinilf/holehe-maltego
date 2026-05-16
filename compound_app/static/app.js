/* ── State ── */
let rows = [];      // { id, name, status, data, source }
let rowId = 0;

/* ── DOM refs ── */
const tbody   = document.getElementById("compounds-body");
const addBtn  = document.getElementById("add-btn");
const empty   = document.getElementById("empty-state");
const overlay = document.getElementById("modal-overlay");
const mClose  = document.getElementById("modal-close");

addBtn.addEventListener("click", addRow);
mClose.addEventListener("click", closeModal);
overlay.addEventListener("click", e => { if (e.target === overlay) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

function addRow() {
  const id = ++rowId;
  rows.push({ id, name: "", status: "empty", data: null, source: null });
  render();
  // Focus the new input
  requestAnimationFrame(() => {
    const inp = document.getElementById(`input-${id}`);
    if (inp) inp.focus();
  });
}

function removeRow(id) {
  rows = rows.filter(r => r.id !== id);
  render();
}

function render() {
  empty.classList.toggle("hidden", rows.length > 0);
  tbody.innerHTML = "";
  rows.forEach(row => tbody.appendChild(buildRow(row)));
}

function buildRow(row) {
  const tr = document.createElement("tr");
  tr.id = `row-${row.id}`;

  if (row.status === "empty" || row.status === "input") {
    // Input state
    tr.innerHTML = `
      <td colspan="5">
        <input
          id="input-${row.id}"
          class="name-input"
          type="text"
          placeholder="Type compound name and press Enter…"
          value="${escHtml(row.name)}"
        />
      </td>
      <td><button class="remove-btn" title="Remove">✕</button></td>`;
    tr.querySelector(".name-input").addEventListener("keydown", e => {
      if (e.key === "Enter") triggerLookup(row.id, e.target.value);
    });
    tr.querySelector(".name-input").addEventListener("input", e => {
      rows.find(r => r.id === row.id).name = e.target.value;
    });
    tr.querySelector(".remove-btn").addEventListener("click", () => removeRow(row.id));

  } else if (row.status === "loading") {
    tr.innerHTML = `
      <td><span class="compound-name">${escHtml(row.name)}</span></td>
      <td colspan="4"><span class="cell-loading">⏳ Looking up…</span></td>
      <td></td>`;

  } else if (row.status === "error") {
    tr.innerHTML = `
      <td><span class="compound-name">${escHtml(row.name)}</span></td>
      <td colspan="4"><span class="cell-error">⚠ ${escHtml(row.error)}</span></td>
      <td>
        <button class="btn-icon" title="Edit">✏</button>
        <button class="remove-btn" title="Remove">✕</button>
      </td>`;
    tr.querySelector(".btn-icon").addEventListener("click", () => editRow(row.id));
    tr.querySelector(".remove-btn").addEventListener("click", () => removeRow(row.id));

  } else if (row.status === "done") {
    const d = row.data;
    const sourceTag = row.source === "ai"
      ? `<span class="source-ai">AI</span>`
      : `<span class="source-db">DB</span>`;

    // Solubility summary (top 2 entries)
    const solEntries = Object.entries(d.solubility || {}).slice(0, 2);
    const solHtml = solEntries.map(([k, v]) =>
      `<div><strong>${escHtml(k)}:</strong> ${escHtml(v)}</div>`
    ).join("") || "<span class='cell-loading'>—</span>";

    // Best solvents (top 3)
    const solvents = (d.best_solvents || []).slice(0, 3);
    const solvHtml = solvents.length
      ? `<div class="solvent-pills">${solvents.map(s =>
          `<span class="solvent-pill">${escHtml(s.solvent)}</span>`
        ).join("")}</div>`
      : "—";

    // Freebase summary
    const fb = d.freebasing || {};
    const fbBase = fb.base && fb.base !== "N/A"
      ? `<span class="freebase-base">${escHtml(fb.base)}</span>`
      : `<span class="freebase-na">Not applicable</span>`;

    tr.innerHTML = `
      <td>
        <div class="compound-name">${escHtml(d.name || row.name)}</div>
        ${sourceTag}
      </td>
      <td style="font-size:0.78rem;color:var(--text-muted)">${escHtml(d.iupac || "—")}</td>
      <td style="font-size:0.82rem">${solHtml}</td>
      <td>${solvHtml}</td>
      <td>${fbBase}</td>
      <td style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">
        <button class="detail-btn">Detail</button>
        <button class="btn-icon" title="Edit">✏</button>
        <button class="remove-btn" title="Remove">✕</button>
      </td>`;

    tr.querySelector(".detail-btn").addEventListener("click", () => openModal(row));
    tr.querySelector(".btn-icon").addEventListener("click", () => editRow(row.id));
    tr.querySelector(".remove-btn").addEventListener("click", () => removeRow(row.id));
  }

  return tr;
}

function editRow(id) {
  const row = rows.find(r => r.id === id);
  if (!row) return;
  row.status = "input";
  row.data = null;
  render();
  requestAnimationFrame(() => {
    const inp = document.getElementById(`input-${id}`);
    if (inp) { inp.focus(); inp.select(); }
  });
}

async function triggerLookup(id, name) {
  const trimmed = name.trim();
  if (!trimmed) return;
  const row = rows.find(r => r.id === id);
  if (!row) return;

  row.name = trimmed;
  row.status = "loading";
  render();

  try {
    const res = await fetch("/api/lookup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ compound: trimmed }),
    });
    const json = await res.json();
    if (!res.ok || json.error) {
      row.status = "error";
      row.error = json.error || "Lookup failed";
    } else {
      row.status = "done";
      row.data = json.data;
      row.source = json.source;
    }
  } catch (e) {
    row.status = "error";
    row.error = "Network error";
  }
  render();
}

/* ── Modal ── */
function openModal(row) {
  const d = row.data;
  document.getElementById("modal-title").textContent = d.name || row.name;
  document.getElementById("modal-iupac").textContent = d.iupac || "";

  // Solubility table
  const solTable = document.getElementById("modal-solubility");
  solTable.innerHTML = Object.entries(d.solubility || {})
    .map(([k, v]) => `<tr><td>${escHtml(k)}</td><td>${escHtml(v)}</td></tr>`)
    .join("") || "<tr><td colspan='2'>No data</td></tr>";

  // Solvents table
  const svTable = document.getElementById("modal-solvents");
  svTable.innerHTML = (d.best_solvents || [])
    .map(s => `<tr><td>${escHtml(s.solvent)}</td><td>${escHtml(s.note || "")}</td></tr>`)
    .join("") || "<tr><td colspan='2'>No data</td></tr>";

  // Freebase
  const fb = d.freebasing || {};
  document.getElementById("modal-freebase").innerHTML = `
    <div class="fb-label">Recommended Base</div>
    <div class="fb-value highlight">${escHtml(fb.base || "N/A")}</div>
    <div class="fb-label" style="margin-top:10px">Procedure</div>
    <div class="fb-value">${escHtml(fb.procedure || "N/A")}</div>
    <div class="fb-label" style="margin-top:10px">Notes</div>
    <div class="fb-value">${escHtml(fb.note || "")}</div>`;

  // Notes
  const pka = d.pka ? `pKa: ${d.pka} — ` : "";
  document.getElementById("modal-notes").textContent = pka + (d.notes || "");

  // Source
  document.getElementById("modal-source").textContent =
    row.source === "ai" ? "Source: Claude AI (claude-opus-4-7)" : "Source: Curated database";

  overlay.classList.remove("hidden");
}

function closeModal() {
  overlay.classList.add("hidden");
}

/* ── Utility ── */
function escHtml(str) {
  if (str == null) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ── Init: add one empty row ── */
addRow();
