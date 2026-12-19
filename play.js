  /* Week 9 */
  renew(st, g, n){
    const W = 3, B = mix(g.people).map(([icon, who]) => ({icon, who, s:"old", rent:0, wear:0})), gone = [];
    let year = 1, acts = 2, money = 6, homes = 0, sel = -1, over = false;
    st.innerHTML = `${hud(["Year", ""], ["Money", ""], ["Homes", ""], ["Neighbours", ""])}<div class="gauge"><span class="face" aria-hidden="true">🏠</span><span class="gtrack" role="img" aria-label="Homes built"><b></b></span></div>${tiles(W, 9, "button", "big calm rn")}<p class="say" aria-live="polite">Choose a block. You can act on two blocks each year.</p><div class="acts"></div>`;
    const b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say"), panel = st.querySelector(".acts"), bar = st.querySelector(".gtrack b");
    const stay = () => B.filter(x => x.s === "old" || x.s === "kept").length;
    const dots = (k, max) => "●".repeat(Math.min(k, max)) + "○".repeat(Math.max(0, max - k));
    const look = {new:["🏢","New flats","#AFC3D6"], chain:["🏬","Chain store","#C9C2D8"], shut:["⛔","Closed, unsafe","#B9B4AE"]};
    const draw = () => {
      cells.forEach((c, i) => {
        const x = B[i], l = look[x.s];
        c.innerHTML = l ? `<span class="em">${l[0]}</span><small>${l[1]}</small>` : x.s === "kept" ? `<span class="em">${x.icon}🏠</span><small>${x.who}</small><small>Here to stay</small>` : `<span class="em">${x.icon}</span><small>${x.who}</small><small>Rent ${dots(x.rent, 2)}</small><small>Cracks ${dots(x.wear, 3)}</small>`;
        c.style.backgroundColor = l ? l[2] : x.s === "kept" ? "#9BDCAE" : x.rent >= 2 || x.wear >= 2 ? "#FFB27A" : "#F7DE9A";
        c.classList.toggle("sel", i === sel);
      });
      bar.style.width = Math.min(100, homes / g.homes * 100) + "%";
      set(st, "Year", `${Math.min(year, g.years)} of ${g.years}`); set(st, "Money", `$${money}`); set(st, "Homes", `${homes}/${g.homes}`); set(st, "Neighbours", `${stay()}/9`);
      const x = B[sel], o = (a, name, text, cost = 0) => `<button class="opt" data-a="${a}" ${money < cost ? "disabled style='opacity:.45'" : ""}>${name}<small>${text}</small></button>`;
      panel.innerHTML = over ? "" : (!x ? "" : x.s !== "old" ? "<p>This block is finished.</p>"
        : o("sell", "🏗️ Sell to a developer", "+$4, +40 homes. The neighbours leave, and rents rise next door.")
          + o("fix", "🔧 Repair it", "−$2. Rent marks and cracks go back to zero.", 2) + o("join", "🤝 Rebuild it with the residents", "−$4, +30 homes. They stay for good.", 4))
        + `<button class="opt" data-a="skip">⏭️ End the year now</button>`;
    };
    const finish = () => {
      const k = stay(), okHomes = homes >= g.homes, okPeople = k >= g.keep, got = [];
      if (okHomes && okPeople) got.push("both");
      if (!gone.length) got.push("all");
      if (B.filter(x => x.s === "kept").length >= 3) got.push("with");
      end(st, n, {score: homes + k * 20, got, stars: okHomes && okPeople ? 3 : okHomes || okPeople ? 1 : 0,
        title: okHomes && okPeople ? "New homes, same neighbours" : okHomes ? "The neighbours paid the price" : okPeople ? "The people waiting for homes paid" : "Everyone paid the price",
        text: `You built ${homes} homes and kept ${k} of 9 neighbours. ${gone.length ? `Gone: ${gone.join(", ").toLowerCase()}.` : "Nobody had to leave."} Some left without any decision from you, because rent spread from the block next door. That is how displacement often works.`});
    };
    const endYear = () => {
      const news = [], out = [];
      const crack = x => { if (x.s === "old" && ++x.wear >= 3) { x.s = "shut"; gone.push(x.who); news.push(`${x.icon} ${x.who}: closed, the building is unsafe.`); } };
      B.forEach((x, i) => { if (x.s === "old" && x.rent >= 2) { x.s = "chain"; gone.push(x.who); out.push(i); news.push(`${x.icon} ${x.who}: pushed out by the rent.`); } });
      out.forEach(i => near(i, W).forEach(j => { if (B[j].s === "old") B[j].rent++; }));
      B.forEach(x => { if (Math.random() < .3) crack(x); });
      let ev = "";
      if (year < g.years) {
        const [text, kind] = one(g.events);
        ev = text;
        if (kind === "storm") mix(B.filter(x => x.s === "old")).slice(0, 2).forEach(crack);
        else if (kind === "boom") B.forEach((x, i) => { if (x.s === "old" && near(i, W).some(j => B[j].s === "new")) x.rent++; });
        else if (kind === "tour") B.forEach(x => { if (x.s === "old" && x.rent) x.rent--; });
        else if (kind === "grant") money += 2;
        else if (kind === "press") money += 1;
      }
      if (news.length) { bad(); shake(b); } else good();
      say.innerHTML = `<strong>End of year ${year}.</strong> ${news.length ? news.join(" ") : "Nobody had to leave this year."}${ev ? `<span class="evc">📰 ${ev}</span>` : ""}`;
      year++; acts = 2; sel = -1;
      if (year > g.years) { over = true; draw(); later(b, 1800, finish); } else draw();
    };
    b.onclick = e => { const i = cellAt(cells, e); if (over || i < 0) return; sel = i; draw(); };
    panel.onclick = e => {
      const a = e.target.closest("[data-a]");
      if (!a || a.disabled || over) return;
      const act = a.dataset.a, x = B[sel];
      if (act === "skip") return endYear();
      if (!x || x.s !== "old") return;
      if (act === "sell") {
        gone.push(x.who);
        x.s = "new"; money += 4; homes += 40;
        near(sel, W).forEach(j => { if (B[j].s === "old") B[j].rent++; });
        say.textContent = "Sold. The neighbouring blocks feel it first.";
      } else if (act === "fix") { x.rent = 0; x.wear = 0; money -= 2; say.textContent = `${x.who}: repaired, and the rent is settled for now.`; }
      else { x.s = "kept"; money -= 4; homes += 30; say.textContent = `${x.who}: staying for good.`; }
      good(); sel = -1; acts--;
      if (acts) { say.textContent += " One more action this year."; draw(); } else endYear();
    };
    draw();
  },

  /* Week 10 */
  stall(st, g, n){
    const W = 7, H = 6, N = W * H, wall = Array(N).fill(0), warn = Array(N).fill(0), cust = Array(N).fill(0), face = Array(N).fill("");
    const FACES = ["🙋","👷","👵","🧑‍🎓","👨‍🔧","👩‍💼","🧒","👴"];
    let at = 17, to = -1, step = 0, t = 0, lives = 3, score = 0, served = 0, flyServed = 0, wait = 1.5, call = .5, said = 0, flyover = false, over = false;
    st.innerHTML = `${hud(["Year", 1998], ["Score", 0], ["Stalls", "🍢🍢🍢"])}<div class="tl" aria-hidden="true">${g.events.map(([y]) => `<i style="left:${(y - 1998) / 23 * 100}%"></i>`).join("")}<b></b></div><div class="fxw">${tiles(W, N, "i", "kt")}</div><p class="say" aria-live="polite">Get ready. Your stall is open.</p>`;
    const wrap = st.querySelector(".fxw"), b = st.querySelector(".board"), cells = [...b.children], say = st.querySelector(".say"), tl = st.querySelector(".tl b");
    const bottom = i => i >= W * (H - 1);
    const serve = () => {
      if (cust[at] <= 0) return;
      const fly = flyover && bottom(at), pts = fly ? 20 : 10;
      cust[at] = 0; served++; score += pts; if (fly) flyServed++;
      good(); fxAt(wrap, cells[at], `+${pts}`, fly ? "#7CF07C" : "#FFD23F");
    };
    /* The next step on the shortest open path, or -1 */
    const nextStep = goal => {
      const prev = {[at]:at}, q = [at];
      while (q.length) {
        const a = q.shift();
        if (a === goal) break;
        near(a, W, H).forEach(z => { if (!(z in prev) && wall[z] <= 0) { prev[z] = a; q.push(z); } });
      }
      if (goal === at || !(goal in prev)) return -1;
      let z = goal;
      while (prev[z] !== at) z = prev[z];
      return z;
    };
    const draw = () => cells.forEach((c, i) => {
      const s = i === at ? "🍢" : wall[i] > 0 ? "🚧" : cust[i] > 0 ? (cust[i] < 1.8 ? "😤" : face[i]) : warn[i] > 0 ? "⚠️" : "";
      const bg = i === at ? "#F7B24A" : warn[i] > 0 ? "#E8742A" : wall[i] > 0 ? "repeating-linear-gradient(45deg,#5B3A2E 0 7px,#74503F 7px 14px)" : flyover && bottom(i) ? "#2E8F62" : "#1D4263";
      if (c.textContent !== s) c.textContent = s;
      if (c.dataset.bg !== bg) { c.dataset.bg = bg; c.style.background = bg; }
    });
    const finish = year => {
      const won = lives > 0, got = [];
      if (won) score += lives * 20;
      if (won && lives === 3) got.push("three");
      if (flyServed >= 10) got.push("fly");
      if (served >= 40) got.push("busy");
      end(st, n, {score, got, title: won ? "Still trading in 2021" : `Your last stall closed in ${year}`,
        text: `You served ${served} customers${flyServed ? `, ${flyServed} of them under the flyover` : ""}. ${won ? "Now the Yue Man Square mall has opened, and you have to find a new corner." : "The Yue Man Square mall opened in 2021."} From announcement to mall took 23 years, through SARS and COVID, and people lived and worked inside that wait. The flyover space shows how a leftover corner can become a commons, at least for a while.`});
    };
    b.onpointerdown = e => { const i = cellAt(cells, e); if (i >= 0) to = i; };
    arrows(b, (dx, dy) => {
      if (over) return;
      const x = at % W + dx, y = Math.floor(at / W) + dy, i = y * W + x;
      if (x < 0 || x >= W || y < 0 || y >= H || wall[i] > 0) return;
      at = i; to = -1; serve();
    });
    draw();
    ready(wrap, () => loop(b, dt => {
      if (over) return;
      t += dt;
      const year = Math.min(2021, Math.floor(1998 + 23 * t / g.seconds)), slow = year === 2003 || year >= 2020;
      while (said < g.events.length && year >= g.events[said][0]) {
        const [y, text] = g.events[said++];
        say.innerHTML = `<strong>${y}.</strong> ${text}`;
        if (y === 2013) { flyover = true; great(); for (let i = W * (H - 1); i < N; i++) wall[i] = warn[i] = 0; fx(wrap, wrap.clientWidth / 2, wrap.clientHeight - 30, "🌉 Fly the Flyover!", "#7CF07C"); }
      }
      /* New hoardings */
      wait -= dt;
      if (wait <= 0) {
        const i = Math.random() < .3 ? at : Math.floor(Math.random() * N);
        if (wall[i] <= 0 && warn[i] <= 0 && !(flyover && bottom(i))) warn[i] = 1.3;
        wait = year < 2007 ? 1 : .6;
      }
      for (let i = 0; i < N; i++) {
        if (wall[i] > 0) wall[i] -= dt;
        if (cust[i] > 0) cust[i] -= dt;
        if (warn[i] > 0 && (warn[i] -= dt) <= 0) {
          if (i === at) { lives--; bad(); shake(wrap); fxAt(wrap, cells[i], "💥", "#FF5A4A"); say.textContent = "A hoarding came down on your stall."; }
          else { wall[i] = 6 + 6 * t / g.seconds; cust[i] = 0; }
        }
      }
      /* New customers */
      call -= dt;
      if (call <= 0) {
        const free = [...cust.keys()].filter(i => i !== at && wall[i] <= 0 && warn[i] <= 0 && cust[i] <= 0);
        if (cust.filter(v => v > 0).length < (slow ? 1 : 3) && free.length) { const k = one(free); cust[k] = 6; face[k] = one(FACES); }
        call = slow ? 1.4 : .7;
      }
      /* Walking */
      step -= dt;
      if (to >= 0 && step <= 0) {
        const z = nextStep(to);
        if (z < 0) to = -1; else { at = z; step = .12; serve(); }
      }
      tl.style.width = Math.min(100, t / g.seconds * 100) + "%";
      set(st, "Year", year); set(st, "Score", score); set(st, "Stalls", "🍢".repeat(lives) || "—");
      draw();
      if (!lives || t >= g.seconds) { over = true; later(b, 700, () => finish(year)); }
    }));
  },

  /* Week 11 */
  retell(st, g, n){
    const H = 380, CARD = 92, pool = mix(g.memories), up = [], lost = [];
    let t = 0, due = 0, points = 0, myth = false;
    st.innerHTML = `${hud(["Time", g.seconds], ["Remembered", 0], ["Score", 0])}<div class="board field mem"><div class="bg">${silhouette(11, 110)}</div><div class="floor">Forgotten</div></div>`;
    const f = st.querySelector(".field");
    const words = m => m.v[Math.min(m.v.length - 1, Math.floor(m.told / 2))];
    const show = m => { m.b.innerHTML = `<i aria-hidden="true">${m.em}</i>${words(m)}`; };
    const launch = () => {
      const [em, ...v] = pool.pop(), b = document.createElement("button");
      const lane = [0, 1, 2].sort((p, q) => up.filter(m => m.lane === p).length - up.filter(m => m.lane === q).length)[0];
      const m = {em, v, b, lane, y:0, vy:0, told:0, born:t, rot:(Math.random() - .5) * 7};
      b.className = "memo"; b.style.left = (1.5 + lane * 33) + "%"; show(m);
      press(b, () => {
        if (!up.includes(m)) return;
        const before = words(m);
        m.told++; m.vy = -125; show(m); beep(380 + m.told * 25);
        if (words(m) !== before) {
          fxAt(f, b, "It changed!", "#FF8AC8");
          if (words(m) === m.v[m.v.length - 1]) myth = true;
        }
      });
      f.append(b); up.push(m);
    };
    ready(f, () => {
      launch();
      loop(f, dt => {
        t += dt;
        if (t >= due && pool.length) { launch(); due += 6; }
        const pull = 24 + 44 * t / g.seconds;
        up.slice().forEach(m => {
          m.vy += pull * dt; m.y += m.vy * dt;
          if (m.y < 0) { m.y = 0; m.vy = 0; }
          m.b.style.transform = `translateY(${m.y.toFixed(1)}px) rotate(${m.rot.toFixed(1)}deg)`;
          m.b.style.zIndex = Math.round(m.y) + 2;
          m.b.classList.toggle("low", m.y > H * .5);
          if (m.y > H - CARD - 24) { fxAt(f, m.b, "Forgotten", "#FF5A4A"); m.b.remove(); up.splice(up.indexOf(m), 1); lost.push(m); bad(); shake(f); }
        });
        points += up.length * dt * 2;
        set(st, "Time", Math.max(0, Math.ceil(g.seconds - t))); set(st, "Remembered", up.length); set(st, "Score", Math.round(points));
        const allGone = !up.length && !pool.length;
        if (t < g.seconds && !allGone) return;
        const total = up.length + lost.length, changed = up.filter(m => words(m) !== m.v[0]), got = [];
        if (up.length >= 6) got.push("keeper");
        if (up.some(m => words(m) === m.v[0] && t - m.born >= 20)) got.push("true");
        if (myth) got.push("myth");
        end(st, n, {score: Math.round(points) + up.length * 25, got,
          title: `You kept ${up.length} of ${total} memories`,
          text: `${changed.slice(0, 4).map(m => `‘${m.v[0]}’ became ‘${words(m)}’.`).join(" ")} ${lost.length ? `Forgotten: ${lost.slice(0, 3).map(m => `‘${m.v[0]}’`).join(", ")}.` : "Nothing was forgotten."} A memory survives because people retell it, and retelling changes it. Collective memory is built, so it can also be argued over.`});
      });
    });
  },

  /* Week 12 */
  fund(st, g, n){
    const list = mix(g.bids), traps = list.filter(x => !x[4]).length;
    let i = 0, left = g.budget, right = 0, wrong = 0, spotted = 0;
    const show = () => {
      if (i === list.length || wrong === 3) {
        const got = [];
        if (right === list.length) got.push("clean");
        if (i === list.length && left >= 4) got.push("thrift");
        if (spotted === traps) got.push("spot");
        return end(st, n, {score: right * 100 + (wrong < 3 ? left * 10 : 0), got,
          title: wrong === 3 ? "You have been replaced" : right === list.length ? "Nobody fooled you" : "The fund is spent",
          text: `You judged ${right} of ${i} bids well and spotted ${spotted} of ${traps} artwashing bids. The useful question was often not who paid, or how good it looked, but who got to decide.`});
      }
      const [em, name, pitch, facts, ok, after] = list[i];
      st.innerHTML = `${hud(["Bid", `${i + 1} of ${list.length}`], ["Questions left", left], ["Mistakes", `${wrong} of 3`])}
        <div class="bid"><div class="bidh"><span class="bem" aria-hidden="true">${em}</span><div><small>Funding bid ${i + 1}</small><p class="askq">${name}</p></div></div><p>${pitch}</p><div class="facts"></div></div>
        <div class="qs">${g.asks.map((q, k) => `<button class="opt" data-q="${k}" ${left ? "" : "disabled style='opacity:.45'"}>❓ ${q}</button>`).join("")}</div>
        <div class="two"><button class="btn main" data-v="1">✅ Fund it</button><button class="btn" data-v="0">✋ Turn it down</button></div>`;
      const qs = st.querySelector(".qs"), two = st.querySelector(".two"), box = st.querySelector(".facts");
      qs.onclick = e => {
        const b = e.target.closest("[data-q]");
        if (!b || b.disabled || !left) return;
        const k = +b.dataset.q;
        left--; b.remove(); beep(440);
        box.insertAdjacentHTML("beforeend", `<p class="fact boing"><strong>${g.asks[k]}</strong> ${facts[k]}</p>`);
        set(st, "Questions left", left);
        if (!left) qs.querySelectorAll(".opt").forEach(x => { x.disabled = true; x.style.opacity = .45; });
      };
      two.onclick = e => {
        const b = e.target.closest("[data-v]");
        if (!b) return;
        const yes = b.dataset.v === "1", well = yes === !!ok;
        if (well) { right++; if (!ok) spotted++; great(); } else { wrong++; bad(); shake(st.querySelector(".bid")); }
        qs.remove(); two.remove();
        box.insertAdjacentHTML("beforeend", `<span class="stamp" style="color:${yes ? "#0B7A43" : "#B3261E"}">${yes ? "FUNDED" : "TURNED DOWN"}</span>`);
        st.insertAdjacentHTML("beforeend", `<p class="fb"><strong>${well ? "Good call." : "Not the best call."}</strong> ${after}</p>`);
        set(st, "Mistakes", `${wrong} of 3`);
        i++;
        add(st, i === list.length || wrong === 3 ? "See result" : "Next bid →", show);
      };
      focus(st);
    };
    show();
  },

  /* Week 14 */
  skyline(st, g, n){
    const names = g.thinkers.map(t => t[0]), LIMIT = 125;
    const clues = mix(g.thinkers.flatMap(([who, list]) => list.map(text => ({who, text})))).slice(0, g.rounds);
    let i = 0, y = 0, speed = 0, towers = 4, score = 0, streak = 0, best = 0, hits = 0, busy = true;
    st.innerHTML = `${hud(["Score", 0], ["Streak", 0], ["Clue", ""])}<div class="board field low sk"><div class="bg">${silhouette(14, 90)}</div><p class="drop"></p><div class="city">${[64, 92, 54, 80].map((h, k) => `<i style="height:${h}px;--nc:${NEON[k]}"></i>`).join("")}</div></div><div class="two"></div><p class="say" aria-live="polite"></p>`;
    const f = st.querySelector(".field"), drop = st.querySelector(".drop"), city = st.querySelector(".city"), two = st.querySelector(".two"), say = st.querySelector(".say");
    const next = () => {
      if (i === clues.length || !towers) {
        const got = [];
        if (towers === 4) got.push("intact");
        if (best >= 8) got.push("streak");
        if (hits === clues.length) got.push("all");
        return end(st, n, {score, got, title: towers === 4 ? "Not a brick out of place" : towers ? "The skyline still stands" : "The skyline is gone",
          text: `You matched ${hits} of ${clues.length} clues, with a best streak of ${best}, and saved ${towers} of 4 towers. These eight thinkers are tools for your presentation and essays. Pick the one who helps you see something new.`});
      }
      const q = clues[i];
      y = 0; busy = false;
      speed = LIMIT / (8.5 - 5 * i / clues.length);
      drop.classList.remove("hit"); drop.textContent = q.text; drop.style.transform = "translateY(0)";
      two.innerHTML = mix([q.who, ...mix(names.filter(x => x !== q.who)).slice(0, 3)]).map(x => `<button class="opt">${x}</button>`).join("");
      set(st, "Clue", `${i + 1} of ${clues.length}`);
    };
    two.onclick = e => {
      const b = e.target.closest("button");
      if (!b || b.disabled || busy || i >= clues.length) return;
      if (b.textContent === clues[i].who) {
        busy = true; hits++; streak++; best = Math.max(best, streak);
        const pts = 10 + Math.round(10 * (1 - Math.min(y, LIMIT) / LIMIT)) + Math.min(streak, 5) * 2;
        score += pts;
        b.classList.add("good"); drop.classList.add("hit"); say.textContent = ""; good();
        fxAt(f, drop, streak >= 3 ? `+${pts} 🔥${streak}` : `+${pts}`, "#7CF07C");
        i++; later(f, 420, next);
      } else { b.disabled = true; b.classList.add("bad"); streak = 0; speed *= 1.8; bad(); }
      set(st, "Score", score); set(st, "Streak", streak);
    };
    ready(f, () => {
      next();
      loop(f, dt => {
        if (busy) return;
        y += speed * dt;
        drop.style.transform = `translateY(${Math.min(y, LIMIT).toFixed(1)}px)`;
        if (y < LIMIT) return;
        busy = true; towers--; streak = 0; bad(); shake(f);
        city.children[towers].classList.add("gone");
        fx(f, f.clientWidth / 2, f.clientHeight - 60, "💥", "#FF5A4A");
        say.innerHTML = `‘${clues[i].text}’ was <strong>${clues[i].who}</strong>.`;
        set(st, "Streak", 0);
        i++; later(f, 1300, next);
      });
    });
  }
};

/* Quiz */
function quiz(st, n){
  const list = QUIZ[n];
  let i = 0, hit = 0;
  const show = () => {
    if (i === list.length) {
      S.q[n] = Math.max(S.q[n] || 0, hit); save();
      st.innerHTML = `<div class="result"><p class="rank">${hit} of ${list.length}</p></div><p>${hit === list.length ? "All correct. You’re ready for next week." : "Look at the key ideas above, then try again."}</p><button class="btn" data-play="quiz">Try again</button>`;
      if (hit === list.length) { chime(); confetti(st); }
      return focus(st);
    }
    const [q, o, why] = list[i];
    st.innerHTML = `<p class="count">${i + 1} of ${list.length}</p><p class="askq">${q}</p>${mix(o).map(x => `<button class="opt">${x}</button>`).join("")}`;
    focus(st);
    const all = [...st.querySelectorAll(".opt")];
    all.forEach(b => b.onclick = () => {
      const right = b.textContent === o[0];
      if (right) { hit++; good(); } else bad();
      all.forEach(x => {
        x.disabled = true;
        if (x.textContent === o[0]) { x.classList.add("good"); x.textContent = "✓ " + x.textContent; }
        else if (x === b) { x.classList.add("bad"); x.textContent = "✕ " + x.textContent; }
      });
      st.insertAdjacentHTML("beforeend", `<p class="fb"><strong>${right ? "Correct." : "Not quite."}</strong> ${why}</p>`);
      i++;
      add(st, i === list.length ? "See score" : "Next", show);
    });
  };
  show();
}

/* Cards on each week's page */
function card(n, kind){
  const w = week(n), g = GAMES[n];
  if (kind === "quiz") {
    const closed = QUIZ_OPENS_ON_LECTURE_DAY && today < w.lecture;
    const title = n === 14 ? "After class: the whole course" : "After class: quick quiz";
    const best = S.q[n] === undefined ? "" : ` Your best score is ${S.q[n]} of ${QUIZ[n].length}.`;
    return `<section class="play quiz" data-n="${n}" style="--c:${color(w)}"><div class="phead"><span class="pic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7l2 2 3-4M4 16l2 2 3-4M13 7h7M13 16h7"/></svg></span><div><h3>${title}</h3><p>${QUIZ[n].length} questions, just for practice.${best}</p></div></div>
      <div class="stage" tabindex="-1">${closed ? "<p>Opens on the day of the lecture.</p>" : '<button class="btn main" data-play="quiz">Start quiz</button>'}</div></section>`;
  }
  const have = S.st[n] || [], sb = S.stars[n] || 0;
  const best = S.best[n] === undefined ? "" : `<p class="pbest">Your best: <strong>${S.best[n]} ${g.unit}</strong> <b>${"★".repeat(sb)}</b>${"☆".repeat(3 - sb)}</p>`;
  return `<section class="play game" data-n="${n}" style="--c:${color(w)}">
    <div class="cover">${silhouette(n * 13, 92)}<div class="ttl"><small>Week ${n} · Before class</small><h3>${g.title}</h3></div><span class="ico" aria-hidden="true">${g.icon}</span><div class="tg">${g.tags.map(x => `<span>${x}</span>`).join("")}</div></div>
    <div class="pbody"><p>${g.desc}</p>${best}<ul class="stk" aria-label="Stickers">${g.stickers.map(([id, em, name, how]) => `<li class="${have.includes(id) ? "" : "no"}" title="${how}"><i aria-hidden="true">${em}</i>${name}</li>`).join("")}</ul>
    <div class="stage" tabindex="-1"><p class="how">${g.how}</p><div class="btns"><button class="btn main" data-play="game">▶ Play</button><button class="btn" data-sound>${soundWord()}</button></div></div></div></section>`;
}
const plainWeek = weekHTML;
weekHTML = n => {
  let h = plainWeek(n);
  if (GAMES[n]) h = h.replace("</ul>", x => x + card(n, "game"));
  if (QUIZ[n]) h = h.replace('<div class="pager">', x => card(n, "quiz") + x);
  return h;
};

document.addEventListener("click", e => {
  if (e.target.closest("[data-sound]")) {
    S.sound = !S.sound; save(); good();
    document.querySelectorAll("[data-sound]").forEach(x => x.textContent = soundWord());
    return;
  }
  const b = e.target.closest("[data-play]");
  if (!b) return;
  const box = b.closest(".play"), st = box.querySelector(".stage"), n = +box.dataset.n;
  if (!st.dataset.on) {
    st.dataset.on = "1";
    /* Dragging inside a game should not close the week sheet on phones */
    ["touchstart", "touchend"].forEach(t => st.addEventListener(t, x => x.stopPropagation(), {passive:true}));
  }
  if (b.dataset.play === "quiz") { quiz(st, n); return; }
  PLAY[GAMES[n].type](st, GAMES[n], n);
  st.scrollIntoView({block:"center"});
});

/* The sticker collection on the home page */
function notebook(){
  const wd = document.querySelector(".widgets");
  if (!wd) return;
  let box = document.getElementById("notebook");
  if (!box) {
    box = document.createElement("a");
    box.id = "notebook"; box.className = "w plain nbk"; box.href = "#weeks";
    const m = wd.querySelector(".mapcard");
    if (m) m.after(box); else wd.append(box);
  }
  const ks = Object.keys(GAMES), all = ks.flatMap(k => GAMES[k].stickers.map(s => [k, s]));
  const has = (k, s) => (S.st[k] || []).includes(s[0]);
  const got = all.filter(([k, s]) => has(k, s)).length, stars = ks.reduce((a, k) => a + (S.stars[k] || 0), 0);
  const rank = [[0, "Newcomer"], [3, "Commuter"], [9, "Flâneur"], [18, "Ethnographer"], [30, "Urbanist"]].filter(r => got >= r[0]).pop()[1];
  box.innerHTML = `<h2>Your city collection</h2><p class="small">${got} of ${all.length} stickers · ${stars} of ${ks.length * 3} stars · Rank: <strong>${rank}</strong></p><div class="nbrow" aria-hidden="true">${all.map(([k, s]) => `<i class="${has(k, s) ? "" : "no"}" title="Week ${k}: ${s[2]}">${s[1]}</i>`).join("")}</div>`;
}

/* Show progress in the list of weeks */
function marks(){
  document.querySelectorAll("#weeklist a").forEach(a => {
    const s = a.querySelector("small"), n = +a.dataset.n;
    if (!s) return;
    if (!s.dataset.base) s.dataset.base = s.textContent;
    const game = S.best[n] !== undefined ? `, game ${S.stars[n] || 0}/3 stars` : S.g[n] ? ", game played" : "";
    s.textContent = s.dataset.base + game + (S.q[n] !== undefined && QUIZ[n] ? `, quiz ${S.q[n]}/${QUIZ[n].length}` : "");
  });
  notebook();
}
marks();

/* Mention the next game on the home page */
if (next && GAMES[next.w.n]) {
  const b = $("next").querySelector(".btns");
  if (b) b.insertAdjacentHTML("beforebegin", `<p style="margin-top:8px">Before class, play ${GAMES[next.w.n].icon} <a href="#week-${next.w.n}">${GAMES[next.w.n].title}</a></p>`);
}
route();
})();
