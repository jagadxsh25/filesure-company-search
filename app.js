
const PAGE_SIZE = 10;
let companies = [];
let currentPage = 1;
let currentMatches = [];

const $ = (id) => document.getElementById(id);
const searchInput = $("searchInput");
const stateFilter = $("stateFilter");
const statusFilter = $("statusFilter");

function normalize(value) {
  return String(value || "").toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
}

function levenshtein(a, b) {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let previous = Array.from({length: b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(current[j-1] + 1, previous[j] + 1,
        previous[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    }
    previous = current;
  }
  return previous[b.length];
}

function similarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.includes(b)) return 0.98;
  if (b.includes(a)) return 0.90;
  const distance = levenshtein(a, b);
  return 1 - distance / Math.max(a.length, b.length);
}

// Allow a small number of typing mistakes, while keeping short searches useful.
function allowedTypos(word) {
  if (word.length <= 3) return 1;
  if (word.length <= 7) return 2;
  return 3;
}

function wordMatches(queryWord, candidateWord) {
  if (!queryWord || !candidateWord) return false;
  if (candidateWord.includes(queryWord) || queryWord.includes(candidateWord)) return true;
  // Avoid fuzzy matching very short words; it creates too many unrelated results.
  if (queryWord.length < 4) return false;
  return levenshtein(queryWord, candidateWord) <= allowedTypos(queryWord);
}

function scoreCompany(company, rawQuery) {
  const q = normalize(rawQuery);
  if (!q) return 0;

  const nameFields = [company.name, ...(company.oldNames || [])].map(value =>
    String(value || "").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  );
  const cin = normalize(company.cin || "");

  // CIN searches should match the actual sequence, not a loosely similar number.
  if (/^[a-z0-9]+$/i.test(rawQuery.replace(/[\s-]/g, "")) && /[0-9]/.test(rawQuery)) {
    if (cin.includes(q)) return 1;
  }

  let best = 0;
  for (const words of nameFields) {
    const fullName = words.join("");
    if (fullName.includes(q)) best = Math.max(best, 0.99);

    const queryWords = rawQuery.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    if (!queryWords.length) continue;

    // Every typed word must match a word (or part of a word) in the company name.
    const scores = queryWords.map(rawWord => {
      const word = normalize(rawWord);
      let top = 0;
      for (const candidate of words) {
        if (candidate.includes(word)) top = Math.max(top, 1);
        else if (wordMatches(word, candidate)) {
          const distance = levenshtein(word, candidate);
          top = Math.max(top, 0.86 - distance * 0.08);
        }
      }
      return top;
    });
    if (scores.every(score => score > 0)) {
      const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
      best = Math.max(best, average);
    }
  }
  return best;
}

function populateStates() {
  [...new Set(companies.map(c => c.state))].sort().forEach(state => {
    const option = document.createElement("option");
    option.value = state;
    option.textContent = state;
    stateFilter.appendChild(option);
  });
}

function populateStatuses() {
  [...new Set(companies.map(c => c.status))].sort().forEach(status => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    statusFilter.appendChild(option);
  });
}

function getMatches() {
  const query = searchInput.value.trim();
  const state = stateFilter.value;
  const status = statusFilter.value;
  let list = companies.filter(c => (!state || c.state === state) && (!status || c.status === status));
  if (query) {
    list = list.map(c => ({company:c, score:scoreCompany(c, query)}))
      .filter(item => item.score >= 0.70)
      .sort((a,b) => b.score - a.score || a.company.name.localeCompare(b.company.name))
      .map(item => item.company);
  } else {
    list.sort((a,b) => a.name.localeCompare(b.name));
  }
  return list;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}

// Highlight exact typed fragments; for a typo-tolerant match, highlight the matched word.
function highlightCompanyName(name, rawQuery) {
  const queryWords = String(rawQuery || "").toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  if (!queryWords.length) return escapeHtml(name);

  return String(name).split(/([a-z0-9]+)/i).map(part => {
    if (!/[a-z0-9]/i.test(part)) return escapeHtml(part);
    const candidate = part.toLowerCase();
    let exactMatch = null;
    let fuzzyMatch = false;

    for (const rawWord of queryWords) {
      const word = normalize(rawWord);
      if (!word) continue;
      const index = candidate.indexOf(word);
      if (index !== -1 && (!exactMatch || word.length > exactMatch.word.length)) {
        exactMatch = { index, word };
      } else if (word.length >= 4 && wordMatches(word, candidate)) {
        fuzzyMatch = true;
      }
    }

    if (exactMatch) {
      const before = part.slice(0, exactMatch.index);
      const matched = part.slice(exactMatch.index, exactMatch.index + exactMatch.word.length);
      const after = part.slice(exactMatch.index + exactMatch.word.length);
      return `${escapeHtml(before)}<mark class="match-highlight">${escapeHtml(matched)}</mark>${escapeHtml(after)}`;
    }
    if (fuzzyMatch) return `<mark class="match-highlight match-fuzzy">${escapeHtml(part)}</mark>`;
    return escapeHtml(part);
  }).join("");
}
function initials(name) {
  return name.split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase();
}
function statusClass(status) {
  return status === "Active" ? "status-active" : status === "Strike Off" ? "status-strike" :
    status === "Under Process" ? "status-process" : status === "Amalgamated" ? "status-process" : status === "Under Liquidation" ? "status-strike" : "status-dormant";
}
function formatDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {day:"2-digit",month:"short",year:"numeric"});
}

function render() {
  currentMatches = getMatches();
  const query = searchInput.value.trim();
  const total = currentMatches.length;
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE));
  currentPage = Math.min(currentPage, pageCount);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = currentMatches.slice(start, start + PAGE_SIZE);

  $("resultCount").textContent = total.toLocaleString("en-IN");
  $("resultSummary").textContent = query
    ? `Showing the closest matches for “${query}”.`
    : "Browse the company directory or narrow your results with filters.";
  $("emptyState").hidden = total !== 0;
  $("results").hidden = total === 0;
  $("pagination").hidden = total === 0;
  $("pagination").innerHTML = "";

  if (total === 0) {
    $("results").innerHTML = "";
    return;
  }

  $("results").innerHTML = pageItems.map(c => `
    <article class="company-card">
      <div class="company-main">
        <div class="company-avatar">${escapeHtml(initials(c.name))}</div>
        <div><div class="company-name">${highlightCompanyName(c.name, query)}</div>
          <div class="company-cin">CIN · ${escapeHtml(c.cin)}</div>
          ${c.oldNames?.length ? `<div class="old-name">Formerly: ${escapeHtml(c.oldNames.join(", "))}</div>` : ""}\n          <div class="old-name">Paid-up capital: ₹${Number(c.paidUpCapitalInr || 0).toLocaleString("en-IN")}</div>
        </div>
      </div>
      <div class="state-meta"><div class="meta-label">REGISTERED STATE</div><div class="meta-value">${escapeHtml(c.state)}</div></div>
      <div class="date-meta"><div class="meta-label">INCORPORATED</div><div class="meta-value">${formatDate(c.incorporationDate)}</div></div>
      <div class="status-meta"><div class="meta-label">STATUS</div><span class="status-pill ${statusClass(c.status)}">${escapeHtml(c.status)}</span></div>
      <div class="row-arrow" aria-hidden="true">›</div>
    </article>`).join("");

  const pagination = $("pagination");
  const prev = document.createElement("button");
  prev.className = "page-button"; prev.textContent = "‹"; prev.disabled = currentPage === 1;
  prev.setAttribute("aria-label","Previous page");
  prev.onclick = () => {currentPage--; render();};
  pagination.appendChild(prev);
  const first = Math.max(1, Math.min(currentPage - 2, pageCount - 4));
  for (let p = first; p <= Math.min(pageCount, first + 4); p++) {
    const button = document.createElement("button");
    button.className = "page-button" + (p === currentPage ? " active" : "");
    button.textContent = p; button.setAttribute("aria-label",`Page ${p}`);
    button.onclick = () => {currentPage = p; render();};
    pagination.appendChild(button);
  }
  const next = document.createElement("button");
  next.className = "page-button"; next.textContent = "›"; next.disabled = currentPage === pageCount;
  next.setAttribute("aria-label","Next page");
  next.onclick = () => {currentPage++; render();};
  pagination.appendChild(next);
}

function runSearch() { currentPage = 1; render(); }
function resetAll() {
  searchInput.value = ""; stateFilter.value = ""; statusFilter.value = "";
  $("clearSearch").hidden = true; currentPage = 1; render(); searchInput.focus();
}
function downloadCsv() {
  const headers = ["Company Name","CIN","State","Status","Incorporation Date","Previous Names","Paid-up Capital (INR)"];
  const rows = currentMatches.map(c => [c.name,c.cin,c.state,c.status,c.incorporationDate,(c.oldNames||[]).join("; "),c.paidUpCapitalInr]);
  const csv = [headers,...rows].map(row => row.map(value => `"${String(value ?? "").replace(/"/g,'""')}"`).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], {type:"text/csv;charset=utf-8;"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = "filesure-company-search-results.csv";
  document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
}

async function init() {
  try {
    const response = await fetch("data/companies.json");
    if (!response.ok) throw new Error("Could not load company records.");
    companies = await response.json();
    populateStates();
    populateStatuses();
    render();
  } catch (error) {
    $("results").innerHTML = `<div class="empty-state"><h3>We couldn't load the sample company list</h3><p>Open this project through a local web server, rather than directly opening the HTML file. See README for simple instructions.</p></div>`;
    $("resultSummary").textContent = "Company data could not be loaded.";
    $("pagination").hidden = true;
  }
}

$("searchButton").addEventListener("click", runSearch);
searchInput.addEventListener("keydown", event => { if (event.key === "Enter") runSearch(); });
searchInput.addEventListener("input", () => {
  $("clearSearch").hidden = !searchInput.value;
  currentPage = 1;
  render();
});
$("clearSearch").addEventListener("click", () => {searchInput.value=""; $("clearSearch").hidden=true; runSearch(); searchInput.focus();});
stateFilter.addEventListener("change", runSearch);
statusFilter.addEventListener("change", runSearch);
$("resetFilters").addEventListener("click", resetAll);
$("emptyReset").addEventListener("click", resetAll);
$("downloadButton").addEventListener("click", downloadCsv);
document.querySelectorAll(".hint-chip").forEach(button => button.addEventListener("click", () => {
  searchInput.value = button.dataset.query; $("clearSearch").hidden = false; runSearch();
}));
init();
