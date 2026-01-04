/* 
  Resale Intelligence Academy — App Logic (no frameworks)
  - LocalStorage auth (code-based)
  - Progress tracking
  - Modules render (data-driven)
  - Checklist, Notes, Quiz, Scenario interactions
*/

const App = (() => {
  const LS = {
    auth: "ria_auth",
    consumed: "ria_consumed_codes",
    progress: "ria_progress",
    notes: "ria_notes",
    quiz: "ria_quiz",
    scenario: "ria_scenario",
    cert: "ria_cert"
  };

  // -----------------------------
  // Utilities
  // -----------------------------
  function $(sel, root=document){ return root.querySelector(sel); }
  function $all(sel, root=document){ return Array.from(root.querySelectorAll(sel)); }

  function safeJsonParse(s, fallback){
    try { return JSON.parse(s); } catch { return fallback; }
  }

  function getConsumedCodes(){
    return safeJsonParse(localStorage.getItem(LS.consumed), []);
  }
  function setConsumedCodes(list){
    localStorage.setItem(LS.consumed, JSON.stringify(list));
  }

  function setAuth(flag, code=null){
    localStorage.setItem(LS.auth, JSON.stringify({ ok: !!flag, code: code || null, ts: Date.now() }));
  }
  function getAuth(){
    return safeJsonParse(localStorage.getItem(LS.auth), { ok:false, code:null });
  }

  function logout(){
    localStorage.removeItem(LS.auth);
    window.location.href = "index.html";
  }

  function ensureArray(x){ return Array.isArray(x) ? x : []; }

  function clamp(n, min, max){ return Math.max(min, Math.min(max, n)); }

  function uid(){
    // Simple local identifier: timestamp + random (not security-critical)
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`.toUpperCase();
  }

  // -----------------------------
  // Progress model
  // We define "module completed" when:
  // - all checklist items checked
  // - quiz score >= 70%
  // Scenario is training; not required for completion but saved.
  // -----------------------------
  function getProgress(){
    return safeJsonParse(localStorage.getItem(LS.progress), {
      completedModules: {},    // { [moduleId]: true/false }
      checklist: {},           // { [moduleId]: { [idx]: true } }
      updatedAt: Date.now()
    });
  }

  function setProgress(p){
    p.updatedAt = Date.now();
    localStorage.setItem(LS.progress, JSON.stringify(p));
  }

  function getNotes(){
    return safeJsonParse(localStorage.getItem(LS.notes), {});
  }
  function setNotes(n){
    localStorage.setItem(LS.notes, JSON.stringify(n));
  }

  function getQuiz(){
    return safeJsonParse(localStorage.getItem(LS.quiz), {}); // { [moduleId]: { passed:boolean, pct:number, answers:[] } }
  }
  function setQuiz(q){
    localStorage.setItem(LS.quiz, JSON.stringify(q));
  }

  function getScenario(){
    return safeJsonParse(localStorage.getItem(LS.scenario), {}); // { [moduleId]: choiceIndex }
  }
  function setScenario(s){
    localStorage.setItem(LS.scenario, JSON.stringify(s));
  }

  function computeModuleCompletion(moduleId){
    const mod = DATA.modules.find(m => m.id === moduleId);
    if(!mod) return false;

    const prog = getProgress();
    const quiz = getQuiz();

    const checks = prog.checklist?.[moduleId] || {};
    const checklistDone = mod.checklist.every((_, idx) => checks[idx] === true);

    const quizPassed = !!(quiz[moduleId] && quiz[moduleId].passed);
    const done = checklistDone && quizPassed;

    if (done && !prog.completedModules[moduleId]) {
      prog.completedModules[moduleId] = true;
      setProgress(prog);
    }
    if (!done && prog.completedModules[moduleId]) {
      // Allow un-complete if user unchecks / fails (keeps state honest)
      prog.completedModules[moduleId] = false;
      setProgress(prog);
    }
    return done;
  }

  function computeOverallProgress(){
    const prog = getProgress();
    const quiz = getQuiz();

    const totalModules = DATA.modules.length;
    const doneModules = DATA.modules.filter(m => !!prog.completedModules[m.id]).length;

    // More granular percentage: count all checklist items + quizzes passed as items
    const totalChecklist = DATA.modules.reduce((sum, m) => sum + m.checklist.length, 0);
    const doneChecklist = DATA.modules.reduce((sum, m) => {
      const checks = prog.checklist?.[m.id] || {};
      const count = m.checklist.reduce((s, _, idx) => s + (checks[idx] ? 1 : 0), 0);
      return sum + count;
    }, 0);

    const totalQuizzes = DATA.modules.length;
    const doneQuizzes = DATA.modules.reduce((sum, m) => sum + ((quiz[m.id]?.passed) ? 1 : 0), 0);

    const totalItems = totalChecklist + totalQuizzes;
    const doneItems = doneChecklist + doneQuizzes;

    const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;

    return { pct, doneModules, totalModules, doneItems, totalItems };
  }

  function updateMiniProgress(){
    const bar = document.getElementById("miniProgress");
    if(!bar) return;
    const { pct } = computeOverallProgress();
    bar.style.width = `${pct}%`;
  }

  // -----------------------------
  // Auth
  // -----------------------------
  function initAuthPage(){
    const form = $("#authForm");
    const msg = $("#authMsg");
    const input = $("#accessCode");
    const resetBtn = $("#resetBtn");

    // If already logged in, redirect
    const auth = getAuth();
    if(auth.ok){
      window.location.href = "course.html";
      return;
    }

    resetBtn?.addEventListener("click", () => {
      localStorage.removeItem(LS.auth);
      localStorage.removeItem(LS.consumed);
      localStorage.removeItem(LS.progress);
      localStorage.removeItem(LS.notes);
      localStorage.removeItem(LS.quiz);
      localStorage.removeItem(LS.scenario);
      localStorage.removeItem(LS.cert);
      msg.className = "msg msg--good";
      msg.textContent = "Demo-Status zurückgesetzt. Du kannst erneut einen Code eingeben.";
      input.value = "";
      input.focus();
    });

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = (input.value || "").trim();
      msg.className = "msg";
      msg.textContent = "";

      if(code.length < 6){
        msg.className = "msg msg--warn";
        msg.textContent = "Bitte einen gültigen Code eingeben.";
        return;
      }

      const allowed = ensureArray(DATA.accessCodes);
      const consumed = getConsumedCodes();

      if(consumed.includes(code)){
        msg.className = "msg msg--bad";
        msg.textContent = "Dieser Code wurde in diesem Browser bereits verwendet. (Demo: Setze ggf. zurück.)";
        return;
      }

      if(!allowed.includes(code)){
        msg.className = "msg msg--bad";
        msg.textContent = "Code nicht erkannt. Prüfe Eingabe (Groß-/Kleinschreibung) oder nutze einen Demo-Code.";
        return;
      }

      // Success
      consumed.push(code);
      setConsumedCodes(consumed);
      setAuth(true, code);

      msg.className = "msg msg--good";
      msg.textContent = "Zugang aktiv. Du wirst weitergeleitet…";

      setTimeout(() => window.location.href = "course.html", 600);
    });
  }

  function requireAuth(){
    const auth = getAuth();
    if(!auth.ok){
      window.location.href = "index.html";
      return;
    }
    const logoutBtn = document.getElementById("logoutBtn");
    logoutBtn?.addEventListener("click", logout);
  }

  // -----------------------------
  // Dashboard
  // -----------------------------
  function initDashboard(){
    updateMiniProgress();

    const list = $("#moduleList");
    const progressBar = $("#progressBar");
    const progressPct = $("#progressPct");
    const modulesDone = $("#modulesDone");
    const modulesTotal = $("#modulesTotal");

    const { pct, doneModules, totalModules } = computeOverallProgress();

    if(progressBar) progressBar.style.width = `${pct}%`;
    if(progressPct) progressPct.textContent = String(pct);
    if(modulesDone) modulesDone.textContent = String(doneModules);
    if(modulesTotal) modulesTotal.textContent = String(totalModules);

    if(!list) return;

    const prog = getProgress();

    // Determine next module to continue
    const next = DATA.modules.find(m => !prog.completedModules[m.id]) || DATA.modules[DATA.modules.length - 1];
    const continueBtn = $("#continueBtn");
    if(continueBtn && next){
      continueBtn.href = `module${next.id}.html`;
    }

    list.innerHTML = DATA.modules.map(m => {
      const done = !!prog.completedModules[m.id];
      const statusClass = done ? "pill pill--done" : "pill pill--open";
      const statusText = done ? "Abgeschlossen" : "Offen";
      const href = `module${m.id}.html`;
      return `
        <article class="module-tile">
          <div class="module-tile__img">
            <img src="${m.img}" alt="" loading="lazy">
          </div>
          <div class="module-tile__body">
            <h3 class="module-tile__title">${escapeHtml(m.title)}</h3>
            <p class="module-tile__desc">${escapeHtml(m.desc)}</p>
            <div class="module-tile__meta">
              <span class="${statusClass}">${statusText}</span>
              <a class="btn btn--secondary" href="${href}">Öffnen</a>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Gate certificate button if not done (still allow page, but show state)
  }

  // -----------------------------
  // Module page
  // -----------------------------
  function initModulePage(){
    updateMiniProgress();

    const moduleId = parseInt(document.body.getAttribute("data-module") || "0", 10);
    const mod = DATA.modules.find(m => m.id === moduleId);
    if(!mod){
      window.location.href = "course.html";
      return;
    }

    // Header
    $("#moduleTag").textContent = `Modul ${moduleId} von ${DATA.modules.length}`;

    // Hero content
    $("#moduleTitle").textContent = mod.title;
    $("#moduleIntro").textContent = mod.intro;
    const img = $("#moduleImg");
    img.src = mod.img;
    img.alt = mod.title;

    // Render blocks
    const blocks = $("#contentBlocks");
    blocks.innerHTML = mod.blocks.map(b => `
      <div class="block">
        <div class="block__title">${escapeHtml(b.t)}</div>
        <p class="block__text">${escapeHtml(b.x)}</p>
      </div>
    `).join("");

    // Checklist
    const prog = getProgress();
    prog.checklist = prog.checklist || {};
    prog.checklist[moduleId] = prog.checklist[moduleId] || {};
    setProgress(prog); // ensure keys exist

    const checklistEl = $("#checklist");
    checklistEl.innerHTML = mod.checklist.map((text, idx) => {
      const checked = !!prog.checklist[moduleId][idx];
      return `
        <label class="check">
          <input type="checkbox" data-idx="${idx}" ${checked ? "checked" : ""} />
          <span class="check__label">${escapeHtml(text)}</span>
        </label>
      `;
    }).join("");

    checklistEl.addEventListener("change", (e) => {
      const cb = e.target;
      if(!(cb instanceof HTMLInputElement)) return;
      const idx = parseInt(cb.getAttribute("data-idx"), 10);
      const p = getProgress();
      p.checklist = p.checklist || {};
      p.checklist[moduleId] = p.checklist[moduleId] || {};
      p.checklist[moduleId][idx] = cb.checked;
      setProgress(p);
      refreshModuleStatus(moduleId);
      updateMiniProgress();
    });

    // Scenario
    const scenarioEl = $("#scenario");
    const scenarioState = getScenario();
    const selected = (scenarioState[moduleId] ?? null);

    scenarioEl.innerHTML = `
      <div class="scenario__q">${escapeHtml(mod.scenario.q)}</div>
      ${mod.scenario.choices.map((c, i) => `
        <div class="choice">
          <input type="radio" name="scenario" id="sc${i}" value="${i}" ${selected === i ? "checked" : ""} />
          <label for="sc${i}">${escapeHtml(c.a)}</label>
        </div>
      `).join("")}
      <div class="scenario__result" id="scenarioResult">${selected === null ? "Wähle eine Option, um Feedback zu sehen." : ""}</div>
    `;

    const scenarioResult = $("#scenarioResult");
    function renderScenarioFeedback(choiceIndex){
      const choice = mod.scenario.choices[choiceIndex];
      if(!choice) return;
      scenarioResult.innerHTML = `
        <div><strong>${choice.ok ? "Gute Entscheidung." : "Risikoreich."}</strong></div>
        <div>${escapeHtml(choice.why)}</div>
      `;
    }
    if(selected !== null) renderScenarioFeedback(selected);

    $all('input[name="scenario"]', scenarioEl).forEach(r => {
      r.addEventListener("change", () => {
        const ix = parseInt(r.value, 10);
        const s = getScenario();
        s[moduleId] = ix;
        setScenario(s);
        renderScenarioFeedback(ix);
      });
    });

    // Notes
    const notesEl = $("#notes");
    const notes = getNotes();
    notesEl.value = notes[moduleId] || "";

    $("#saveNotes").addEventListener("click", () => {
      const n = getNotes();
      n[moduleId] = notesEl.value || "";
      setNotes(n);
      showMsg("#notesMsg", "Notizen gespeichert.", "good");
    });

    $("#clearNotes").addEventListener("click", () => {
      notesEl.value = "";
      const n = getNotes();
      delete n[moduleId];
      setNotes(n);
      showMsg("#notesMsg", "Notizen gelöscht.", "warn");
    });

    // Quiz
    const quizForm = $("#quiz");
    const quizState = getQuiz();
    const prev = quizState[moduleId]?.answers || [];

    quizForm.innerHTML = mod.quiz.map((item, qIdx) => {
      const saved = prev[qIdx];
      return `
        <div class="q" data-q="${qIdx}">
          <div class="q__title">${escapeHtml(item.q)}</div>
          ${item.opts.map((opt, oIdx) => `
            <div class="opt">
              <input type="radio" name="q${qIdx}" id="q${qIdx}_o${oIdx}" value="${oIdx}" ${saved === oIdx ? "checked" : ""} />
              <label for="q${qIdx}_o${oIdx}">${escapeHtml(opt)}</label>
            </div>
          `).join("")}
        </div>
      `;
    }).join("");

    $("#quizSubmit").addEventListener("click", () => {
      const answers = mod.quiz.map((_, qIdx) => {
        const chosen = quizForm.querySelector(`input[name="q${qIdx}"]:checked`);
        return chosen ? parseInt(chosen.value, 10) : null;
      });

      // Save raw answers
      const q = getQuiz();
      q[moduleId] = q[moduleId] || {};
      q[moduleId].answers = answers;
      setQuiz(q);

      const unanswered = answers.filter(a => a === null).length;
      if(unanswered > 0){
        showMsg("#quizMsg", `Bitte beantworte alle Fragen (${unanswered} fehlen).`, "warn");
        return;
      }

      const correct = answers.reduce((sum, ans, idx) => sum + (ans === mod.quiz[idx].a ? 1 : 0), 0);
      const pct = Math.round((correct / mod.quiz.length) * 100);
      const passed = pct >= 70;

      q[moduleId].pct = pct;
      q[moduleId].passed = passed;
      q[moduleId].gradedAt = Date.now();
      setQuiz(q);

      showMsg("#quizMsg", passed
        ? `✅ Quiz bestanden (${pct}%). Modulabschluss wird jetzt geprüft…`
        : `❌ Quiz nicht bestanden (${pct}%). Lies die Kernideen nochmal und versuch es erneut.`, passed ? "good" : "bad"
      );

      refreshModuleStatus(moduleId);
      updateMiniProgress();

      // Move next link
      const nextBtn = $("#nextBtn");
      if(nextBtn){
        const nextId = clamp(moduleId + 1, 1, DATA.modules.length);
        nextBtn.href = (moduleId < DATA.modules.length) ? `module${nextId}.html` : "certificate.html";
        nextBtn.textContent = (moduleId < DATA.modules.length) ? "Nächstes Modul" : "Zum Zertifikat";
      }
    });

    // Initialize next button destination
    const nextBtn = $("#nextBtn");
    const nextId = clamp(moduleId + 1, 1, DATA.modules.length);
    nextBtn.href = (moduleId < DATA.modules.length) ? `module${nextId}.html` : "certificate.html";
    nextBtn.textContent = (moduleId < DATA.modules.length) ? "Nächstes Modul" : "Zum Zertifikat";

    refreshModuleStatus(moduleId);
  }

  function refreshModuleStatus(moduleId){
    const done = computeModuleCompletion(moduleId);
    const prog = getProgress();
    const quiz = getQuiz();
    const mod = DATA.modules.find(m => m.id === moduleId);

    const checks = prog.checklist?.[moduleId] || {};
    const checklistDoneCount = mod.checklist.reduce((s, _, idx) => s + (checks[idx] ? 1 : 0), 0);
    const checklistPct = Math.round((checklistDoneCount / mod.checklist.length) * 100);

    const quizPct = quiz[moduleId]?.pct ?? null;
    const quizPassed = !!quiz[moduleId]?.passed;

    const status = $("#moduleStatus");
    if(!status) return;

    if(done){
      status.className = "pill pill--done";
      status.textContent = `Status: Abgeschlossen ✅`;
    } else {
      status.className = "pill pill--open";
      status.textContent = `Status: Offen • Checkliste ${checklistPct}% • Quiz ${quizPct === null ? "—" : (quizPassed ? (quizPct + "% ✅") : (quizPct + "%"))}`;
    }
  }

  // -----------------------------
  // Certificate
  // -----------------------------
  function initCertificatePage(){
    updateMiniProgress();

    const statusEl = $("#certStatus");
    const msg = $("#certMsg");
    const renderBtn = $("#renderCertBtn");
    const printBtn = $("#printCertBtn");
    const nameInput = $("#studentName");

    const { doneModules, totalModules } = computeOverallProgress();
    const complete = doneModules === totalModules;

    statusEl.textContent = complete ? "Freigeschaltet ✅" : `Noch nicht freigeschaltet (${doneModules}/${totalModules} Module)`;
    statusEl.className = complete ? "kpi__value" : "kpi__value";
    renderBtn.disabled = !complete;

    $("#logoutBtn")?.addEventListener("click", logout);

    renderBtn.addEventListener("click", () => {
      msg.className = "msg";
      msg.textContent = "";
      const name = (nameInput.value || "").trim();
      if(name.length < 3){
        msg.className = "msg msg--warn";
        msg.textContent = "Bitte gib deinen Namen ein (mindestens 3 Zeichen).";
        return;
      }
      if(!complete){
        msg.className = "msg msg--bad";
        msg.textContent = "Zertifikat ist erst nach Abschluss aller Module verfügbar.";
        return;
      }

      const cert = safeJsonParse(localStorage.getItem(LS.cert), null) || { id: uid() };
      cert.name = name;
      cert.date = new Date().toLocaleDateString("de-DE", { year:"numeric", month:"long", day:"2-digit" });
      cert.createdAt = Date.now();
      localStorage.setItem(LS.cert, JSON.stringify(cert));

      $("#certName").textContent = name;
      $("#certDate").textContent = cert.date;
      $("#certId").textContent = cert.id;

      const certEl = $("#certificate");
      certEl.setAttribute("aria-hidden", "false");

      msg.className = "msg msg--good";
      msg.textContent = "Zertifikat erstellt. Du kannst es jetzt drucken oder als PDF speichern.";
      printBtn.disabled = false;
    });

    printBtn.addEventListener("click", () => {
      window.print();
    });

    // If cert already exists, preload
    const saved = safeJsonParse(localStorage.getItem(LS.cert), null);
    if(saved && saved.name){
      nameInput.value = saved.name;
      $("#certName").textContent = saved.name;
      $("#certDate").textContent = saved.date || "—";
      $("#certId").textContent = saved.id || "—";
      $("#certificate").setAttribute("aria-hidden", "false");
      printBtn.disabled = false;
    }
  }

  // -----------------------------
  // UI helpers
  // -----------------------------
  function showMsg(sel, text, kind){
    const el = $(sel);
    if(!el) return;
    el.className = "msg" + (kind ? ` msg--${kind}` : "");
    el.textContent = text;
  }

  function escapeHtml(str){
    return String(str)
      .replaceAll("&","&amp;")
      .replaceAll("<","&lt;")
      .replaceAll(">","&gt;")
      .replaceAll('"',"&quot;")
      .replaceAll("'","&#039;");
  }

  return {
    initAuthPage,
    requireAuth,
    initDashboard,
    initModulePage,
    initCertificatePage
  };
})();
