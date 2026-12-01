const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl = u => /^https?:\/\//i.test(u) ? u : "#";
const NAMES = {youtube:"YouTube", steam:"Steam", instagram:"Instagram", link:"Link"};
$("#y").textContent = new Date().getFullYear();

function linkHTML(l){
  const img = l.image ? `<img src="${esc(safeUrl(l.image))}" alt="" loading="lazy" referrerpolicy="no-referrer">` : "";
  return `<a class="lk" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener">${img}
    <div><b>${esc(l.title || NAMES[l.type])}</b><small>${esc(l.extra || l.desc || l.url)}</small></div>
    <span class="tag">${NAMES[l.type] || "Link"}</span></a>`;
}
function cardHTML(p){
  const first = (p.links || []).find(l => l.image);
  const av = p.avatar || (first && first.image) || "assets/logo.png";
  return `<article class="p"><div class="ph">
    <img class="av" src="${esc(safeUrl(av).replace("#","assets/logo.png"))}" alt="" referrerpolicy="no-referrer">
    <h3>${esc(p.name)}</h3></div>
    ${p.bio ? `<p class="bio">${esc(p.bio)}</p>` : ""}
    ${(p.links || []).map(linkHTML).join("")}</article>`;
}
fetch(CFG.dbUrl + "/partners.json").then(r => r.json()).then(d => {
  const arr = Object.values(d || {}).sort((a,b) => (a.createdAt||0) - (b.createdAt||0));
  $("#list").innerHTML = arr.length ? arr.map(cardHTML).join("") : `<div class="empty">Em breve novos parceiros.</div>`;
}).catch(() => $("#list").innerHTML = `<div class="empty">Não foi possível carregar os parceiros agora.</div>`);
