const data = window.PORTFOLIO || {};
const $ = (id) => document.getElementById(id);
const setText = (id, value) => { if (value) $(id).textContent = value; };
setText("heroSummary", data.heroSummary);
setText("bioLead", data.bioLead);
setText("bioText", data.bioText);
$("year").textContent = new Date().getFullYear();

$("aboutFacts").innerHTML = (data.facts || []).map(([label,value]) =>
  `<div><div class="fact-label">${escapeHTML(label)}</div><div class="fact-value">${escapeHTML(value)}</div></div>`
).join("");

$("achievementList").innerHTML = (data.achievements || []).map(item =>
  `<article class="timeline-item"><div class="timeline-year">${escapeHTML(item.year || "")}</div><div><h3>${escapeHTML(item.title || "")}</h3><p>${escapeHTML(item.detail || "")}</p></div></article>`
).join("") || `<div class="empty-state">Achievements will appear here as they are added to data.js.</div>`;

$("certificateList").innerHTML = (data.certificates || []).length
  ? data.certificates.map(item => `<article class="certificate-card"><div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.issuer || "")} · ${escapeHTML(item.date || "")}</p></div>${item.file ? `<a href="${safeURL(item.file)}" target="_blank" rel="noopener">VIEW CERTIFICATE ↗</a>` : ""}</article>`).join("")
  : `<div class="empty-state">Your certificate collection will live here. Add each certificate in <code>data.js</code> and upload its file into the <code>assets</code> folder.</div>`;

$("projectList").innerHTML = (data.projects || []).map(item =>
  `<article class="project-card"><div class="project-top"><span class="project-number">${escapeHTML(item.number || "")} / PROJECT</span><span class="project-status">${escapeHTML(item.status || "")}</span></div><div><h3>${escapeHTML(item.title || "")}</h3><p>${escapeHTML(item.description || "")}</p><div class="project-tags">${(item.tags || []).map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div></div></article>`
).join("");

$("skillList").innerHTML = (data.skills || []).map(group =>
  `<div class="skill-group"><h3>${escapeHTML(group.group || "")}</h3><div class="skill-pills">${(group.items || []).map(item => `<span>${escapeHTML(item)}</span>`).join("")}</div></div>`
).join("");

if (data.cvFile) {
  $("cvButton").href = safeURL(data.cvFile);
  $("cvButton").textContent = "Download my CV ↗";
} else {
  $("cvButton").removeAttribute("href");
  $("cvButton").textContent = "CV coming soon";
  $("cvButton").classList.add("is-disabled");
  $("cvButton").setAttribute("aria-label", "CV not uploaded yet");
}
$("socialLinks").innerHTML = (data.socials || []).filter(s => s.url).map(s =>
  `<a href="${safeURL(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(s.label)} ↗</a>`
).join("") || `<span class="empty-state">Add your social profile URLs in data.js to show them here.</span>`;
if (data.email) $("emailLine").innerHTML = `Email: <a href="mailto:${escapeHTML(data.email)}">${escapeHTML(data.email)}</a>`;

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function safeURL(value) {
  const url = String(value || "");
  if (/^(https?:\/\/|assets\/)[a-zA-Z0-9._~:/?#\[\]@!$&'()*+,;=%-]+$/.test(url)) return url;
  return "#";
}
const toggle = $("menuToggle"), links = $("navLinks");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
}));
