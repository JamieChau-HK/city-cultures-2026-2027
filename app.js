/* =====================================================================
   CUS3322 City Cultures: Canva slides, teacher mode and app install
   ===================================================================== */

/* Leave REPO empty on GitHub Pages: the site works it out by itself.
   Only fill it in, e.g. "jamiechau-hk/city-cultures", if teacher mode asks. */
const APP_SETTINGS = { REPO: "", BRANCH: "main" };

if (typeof document === "undefined") {
  /* ---- Background part: keeps a copy of the course for offline use ---- */
  const STORE = "cus3322-v1";
  self.addEventListener("install", e => {
    self.skipWaiting();
    e.waitUntil(caches.open(STORE).then(s => Promise.allSettled(["./", "play.js", "app.js"].map(f => s.add(f)))));
  });
  self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
  self.addEventListener("fetch", e => {
    const u = new URL(e.request.url), base = new URL("./", self.location).pathname;
    if (e.request.method !== "GET" || u.origin !== self.location.origin || !u.pathname.startsWith(base)) return;
    if (!/^(index\.html|play\.js|app\.js|manifest\.json|icon\.png|slides\/week-\d+\.txt)?$/.test(u.pathname.slice(base.length))) return;
    /* Always try the newest version first; use the saved copy only when offline */
    e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(STORE).then(s => s.put(u.pathname, copy))); }
      return r;
    }).catch(() => caches.match(u.pathname).then(r => r || Response.error())));
  });
} else {
(() => {

/* ---- Styles ---- */
document.head.append(Object.assign(document.createElement("style"), {textContent: `
.slides{background:var(--card);border-radius:20px;padding:18px;margin-top:18px}
.pane .slides{background:var(--bg)}
.slides h3{margin:0 0 10px;font-size:19px}
.slides .btn{margin-top:12px}
.deck{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:var(--fill)}
.deck iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.soft{color:var(--ink2);font-size:16px}
.tbox{margin-top:16px;padding:16px;border-radius:16px;border:2px dashed var(--tint)}
.tbox label{display:block;font-weight:600;margin-bottom:8px}
.tbox textarea{display:block;width:100%;min-height:84px;padding:11px;border-radius:12px;border:1px solid var(--sep);background:var(--card);color:var(--ink);font:inherit;font-size:16px}
.tbox .deck{margin-top:14px}
.tbox p{margin-top:10px}
.wide{grid-column:1/-1}
.checks{margin-top:12px}
.checks li{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;border-top:1px solid var(--sep)}
.checks a,.checks button{color:var(--tint);font-weight:600;text-decoration:underline}
.w .btns+p,.w h2+p{margin-top:6px}
`}));

/* ---- Small helpers ---- */
const read = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const write = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
const repo = (() => {
  if (APP_SETTINGS.REPO) return APP_SETTINGS.REPO;
  const host = location.hostname;
  if (!host.endsWith(".github.io")) return "";
  const first = location.pathname.split("/")[1];
  return `${host.split(".")[0]}/${first && !first.includes(".") ? first : host}`;
})();
const gh = path => `https://github.com/${repo}/${path}`;
const newFile = (name, text) => gh(`new/${APP_SETTINGS.BRANCH}?filename=${encodeURIComponent(name)}&value=${encodeURIComponent(text)}`);
const there = file => fetch(file, {method:"HEAD", cache:"no-cache"}).then(r => r.ok).catch(() => false);
let teacher = read("cus3322-teacher") === "1";

/* ---- Canva links ---- */
function canva(text){
  const t = text.replace(/&#x2F;|&#47;/gi, "/").replace(/&amp;/gi, "&");
  const m = t.match(/canva\.com\/design\/([\w-]+)(?:\/([\w-]+))?\/(view|watch|edit)/i);
  if (m && m[3].toLowerCase() !== "edit") return {url:`https://www.canva.com/design/${m[1]}${m[2] ? "/" + m[2] : ""}/${m[3].toLowerCase()}`};
  if (m) return {error:"This is your private editing link, so students can’t open it. In Canva, choose Share, See all, Embed, and copy the smart embed link."};
  if (/canva\.link\//i.test(t)) return {error:"Short Canva links can’t be shown on a website. In Canva, choose Share, See all, Embed, and copy the smart embed link."};
  return {error:"No Canva link found. Paste the smart embed link or the HTML embed code from Canva."};
}
const deck = (u, n) => `<div class="deck"><iframe src="${u}?embed" title="Week ${n} slides" loading="lazy" allow="fullscreen" allowfullscreen></iframe></div>`;

/* ---- Slides box on each week ---- */
const fileName = n => `slides/week-${n}.txt`;
const getSlides = n => fetch(fileName(n), {cache:"no-cache"})
  .then(r => r.ok ? r.text() : "").then(t => canva(t).url || "").catch(() => "");

function teacherBox(box, n, current){
  const t = document.createElement("div");
  t.className = "tbox";
  t.innerHTML = `<label for="cv${n}">${current ? "Change the slides" : "Add your Canva slides"}</label>
    <textarea id="cv${n}" placeholder="Paste the Canva link or embed code"></textarea>
    <button class="btn main">Preview</button>${current && repo ? ` <a class="btn" target="_blank" rel="noopener" href="${gh(`delete/${APP_SETTINGS.BRANCH}/${fileName(n)}`)}">Remove slides</a>` : ""}
    <div class="out" aria-live="polite"></div>`;
  const out = t.querySelector(".out");
  t.querySelector("button").onclick = () => {
    const c = canva(t.querySelector("textarea").value);
    if (c.error) { out.innerHTML = `<p>${c.error}</p>`; return; }
    if (!repo) { out.innerHTML = `${deck(c.url, n)}<p>To publish, fill in REPO at the top of app.js first.</p>`; return; }
    if (!current) {
      out.innerHTML = `${deck(c.url, n)}<p>Can you see your slides? Then publish them. GitHub opens with everything filled in: press <strong>Commit changes</strong>.</p>
        <a class="btn main" target="_blank" rel="noopener" href="${newFile(fileName(n), c.url + "\n")}">Publish week ${n} slides</a>
        <p class="soft">Students see them after a minute or two.</p>`;
      return;
    }
    out.innerHTML = `${deck(c.url, n)}<p>Can you see your slides? Copy the new link, then open GitHub, delete the old link, paste the new one and press <strong>Commit changes</strong>.</p>
      <button class="btn">Copy new link</button> <a class="btn main" target="_blank" rel="noopener" href="${gh(`edit/${APP_SETTINGS.BRANCH}/${fileName(n)}`)}">Open GitHub</a>
      <p class="soft">${c.url}</p>`;
    out.querySelector("button").onclick = async e => {
      try { await navigator.clipboard.writeText(c.url); e.target.textContent = "Copied"; }
      catch (err) { e.target.textContent = "Copy the link shown below"; }
    };
  };
  box.append(t);
}

function fillSlides(n){
  getSlides(n).then(u => document.querySelectorAll(`.slides[data-w="${n}"]`).forEach(box => {
    box.innerHTML = `<h3>Slides</h3>${u
      ? `${deck(u, n)}<a class="btn" href="${u}" target="_blank" rel="noopener">Open full screen</a>`
      : '<p class="soft">Slides are not posted yet.</p>'}`;
    if (teacher) teacherBox(box, n, u);
  }));
}
const weekBefore = weekHTML;
weekHTML = n => {
  let h = weekBefore(n);
  const w = WEEKS.find(x => x.n === n);
  if (w && w.lecture) {
    h = h.replace("</ul>", x => `${x}<section class="slides" data-w="${n}"><h3>Slides</h3><p class="soft">Loading…</p></section>`);
    setTimeout(() => fillSlides(n), 0);
  }
  return h;
};

/* ---- App set-up ---- */
const head = (tag, data) => document.head.append(Object.assign(document.createElement(tag), data));
head("link", {rel:"manifest", href:"manifest.json"});
head("link", {rel:"apple-touch-icon", href:"icon.png"});
head("meta", {name:"mobile-web-app-capable", content:"yes"});
head("meta", {name:"apple-mobile-web-app-capable", content:"yes"});
head("meta", {name:"apple-mobile-web-app-title", content:"City Cultures"});
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("app.js").catch(() => {});

const MANIFEST = JSON.stringify({
  name:"City Cultures CUS3322", short_name:"City Cultures", id:"./", start_url:"./", scope:"./",
  display:"standalone", background_color:"#F2F2F7", theme_color:"#2468B8",
  icons:[{src:"icon.png", sizes:"512x512", type:"image/png"}]
}, null, 2) + "\n";

function downloadIcon(){
  const c = document.createElement("canvas"), x = c.getContext("2d");
  c.width = c.height = 512;
  const sky = x.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#2468B8"); sky.addColorStop(1, "#A9D8F5");
  x.fillStyle = sky; x.fillRect(0, 0, 512, 512);
  [[92,236,"#F7B24A"],[206,120,"#F2836B"],[320,186,"#7CCB92"]].forEach(([left, top, fill]) => {
    x.fillStyle = fill; x.fillRect(left, top, 100, 512 - top);
    x.fillStyle = "rgba(255,255,255,.75)";
    for (let y = top + 26; y < 440; y += 48) { x.fillRect(left + 20, y, 22, 22); x.fillRect(left + 58, y, 22, 22); }
  });
  x.fillStyle = "#12394A"; x.fillRect(0, 452, 512, 60);
  c.toBlob(b => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b); a.download = "icon.png";
    document.body.append(a); a.click(); a.remove();
  }, "image/png");
}

/* ---- Teacher mode card on Home ---- */
const widgets = document.querySelector(".widgets");
async function teacherCard(){
  const old = document.getElementById("teach");
  if (old) old.remove();
  if (!teacher) return;
  const box = document.createElement("div");
  box.className = "w wide"; box.id = "teach";
  box.innerHTML = `<h2>Teacher mode</h2><p>Open any lecture week to add or change its Canva slides.</p>
    ${repo ? `<p class="soft">Connected to ${repo}</p>` : "<p>I can’t tell which GitHub repository this is. Fill in REPO at the top of app.js.</p>"}
    <ul class="checks"><li>Checking the files…</li></ul>
    <div class="btns"><a class="btn main" href="#weeks">Go to weeks</a><button class="btn">Turn off teacher mode</button></div>`;
  box.querySelector("button").onclick = () => { teacher = false; write("cus3322-teacher", null); teacherCard(); route(); };
  widgets.prepend(box);
  const games = /data-play/.test(weekBefore(1));
  const [playFile, manifest, icon] = await Promise.all([there("play.js"), there("manifest.json"), there("icon.png")]);
  const link = (href, text) => repo ? `<a target="_blank" rel="noopener" href="${href}">${text}</a>` : "Missing";
  const list = box.querySelector(".checks");
  list.innerHTML = `
    <li><span>Games and quizzes</span>${games ? "Ready" : playFile ? "The file is there but not working" : link(newFile("play.js", ""), "Missing. Add play.js")}</li>
    <li><span>App file</span>${manifest ? "Ready" : link(newFile("manifest.json", MANIFEST), "Create it")}</li>
    <li><span>App icon</span>${icon ? "Ready" : `<span><button>Download icon</button>, then ${link(gh("upload/" + APP_SETTINGS.BRANCH), "upload it")}</span>`}</li>`;
  const dl = list.querySelector("button");
  if (dl) dl.onclick = downloadIcon;
}
function checkTeacher(){
  if (location.hash !== "#teacher") return;
  teacher = true; write("cus3322-teacher", "1");
  history.replaceState(null, "", "#home");
  teacherCard(); route(); scrollTo(0, 0);
}
addEventListener("hashchange", checkTeacher);

/* ---- Install card for students ---- */
const installed = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
const apple = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
function installCard(text, action){
  if (installed || read("cus3322-noinstall") || document.getElementById("install")) return;
  const box = document.createElement("div");
  box.className = "w wide"; box.id = "install";
  box.innerHTML = `<h2>Keep this course on your phone</h2><p>${text}</p><div class="btns">${action ? '<button class="btn main">Install app</button>' : ""}<button class="btn" data-x>Not now</button></div>`;
  box.querySelector("[data-x]").onclick = () => { write("cus3322-noinstall", "1"); box.remove(); };
  if (action) box.querySelector(".main").onclick = async () => { await action(); box.remove(); };
  document.getElementById("next").after(box);
}
addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  installCard("Install City Cultures to open it like any other app.", () => e.prompt());
});
if (apple) installCard("Tap the Share button, then <strong>Add to Home Screen</strong>. If you came here from the Moodle app, open this page in Safari first. Do this before you start, because the app keeps its own progress.");

teacherCard();
checkTeacher();
route();
})();
}
