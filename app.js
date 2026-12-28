import { TOPICS } from './data.js';
import {
  loadState,
  saveState,
  scheduleSRS,
  getDueSRSItems,
  recordMistake,
  resolveMistakeAttempt
} from './srs.js';

const mainView = document.getElementById('main-view');
const headerStatus = document.getElementById('header-status');
const badgeSrs = document.getElementById('badge-srs');
const badgeMistakes = document.getElementById('badge-mistakes');

let state = loadState();
let currentTab = 'learn';
let activeSession = null;

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

function speakSpanish(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'es-ES';
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

function updateBadges() {
  const dueCount = getDueSRSItems(state, TOPICS).length;
  const errCount = state.mistakes.length;

  badgeSrs.textContent = dueCount;
  badgeSrs.classList.toggle('hidden', dueCount === 0);

  badgeMistakes.textContent = errCount;
  badgeMistakes.classList.toggle('hidden', errCount === 0);

  headerStatus.textContent = `${state.completedTopics.length}/${TOPICS.length} Themen`;
}

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentTab = btn.dataset.tab;
    activeSession = null;
    document.querySelectorAll('.nav-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

function render() {
  updateBadges();
  if (activeSession) {
    renderSession();
    return;
  }
  if (currentTab === 'learn') renderLearnHome();
  else if (currentTab === 'srs') renderSrsHome();
  else renderMistakesHome();
}

function renderLearnHome() {
  const nextTopic = TOPICS.find((t) => !state.completedTopics.includes(t.id)) || TOPICS[0];
  mainView.innerHTML = `
    <div class="card">
      <div class="pill">Dein roter Faden</div>
      <h2 style="margin:10px 0 6px;">Nächstes Thema: ${nextTopic.title}</h2>
      <p style="margin:0 0 14px; color:var(--muted);">${nextTopic.subtitle}</p>
      <button class="btn btn-primary" id="start-next">Jetzt starten</button>
    </div>
    <div style="font-weight:700; font-size:0.95rem; color:var(--muted); margin-top:4px;">Alle Alltagsthemen</div>
    ${TOPICS.map((t, i) => {
      const done = state.completedTopics.includes(t.id);
      return `
        <div class="card topic-card" data-topic="${t.id}">
          <div>
            <h3>${i + 1}. ${t.title}</h3>
            <p>${t.subtitle}</p>
          </div>
          <span class="pill">${done ? '✓ Fertig' : 'Start'}</span>
        </div>
      `;
    }).join('')}
  `;

  document.getElementById('start-next').onclick = () => startTopic(nextTopic.id);
  document.querySelectorAll('.topic-card').forEach((el) => {
    el.onclick = () => startTopic(el.dataset.topic);
  });
}

function startTopic(topicId) {
  const topic = TOPICS.find((t) => t.id === topicId);
  activeSession = {
    mode: 'topic',
    topic,
    step: 0, // 0: vocab, 1: sentences, 2: grammar, 3: dialog
    index: 0,
    answered: false,
    feedback: null
  };
  render();
}

function renderSession() {
  if (activeSession.mode === 'srs') {
    renderSrsSession();
    return;
  }
  if (activeSession.mode === 'mistakes') {
    renderMistakeSession();
    return;
  }

  const { topic, step, index } = activeSession;
  const stepNames = ['1. Bild-Vokabeln', '2. Einfache Sätze', '3. Basis-Grammatik', '4. Mini-Dialog'];
  const progressHtml = `
    <div class="step-bar">
      ${[0, 1, 2, 3].map((s) => `<div class="step-seg ${s <= step ? 'done' : ''}"></div>`).join('')}
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
      <span style="font-size:0.85rem; font-weight:700; color:var(--primary);">${stepNames[step]}</span>
      <button id="exit-session" style="border:none; background:none; color:var(--muted); font-size:0.85rem; cursor:pointer;">Beenden ✕</button>
    </div>
  `;

  if (step === 0) {
    const item = topic.vocab[index];
    mainView.innerHTML = `
      ${progressHtml}
      <div class="card">
        <div class="vocab-visual">
          <div class="vocab-icon">${item.icon}</div>
          <div class="vocab-scene">${item.scene}</div>
        </div>
        <div class="word-es">${item.es}</div>
        <div class="word-de">${item.de}</div>
        <div class="btn-row">
          <button class="btn btn-soft" id="btn-speak">🔊 Anhören</button>
          <button class="btn btn-primary" id="btn-next">Weiter</button>
        </div>
      </div>
    `;
    speakSpanish(item.es);
    document.getElementById('btn-speak').onclick = () => speakSpanish(item.es);
    document.getElementById('btn-next').onclick = () => {
      scheduleSRS(state, item.id, 3);
      advanceTopicStep(topic.vocab.length);
    };
  } else if (step === 1) {
    const item = topic.sentences[index];
    const masked = item.es.replace(item.blank, '_____');
    const isTyping = index % 2 === 1;
    mainView.innerHTML = `
      ${progressHtml}
      <div class="card">
        <div style="font-size:0.85rem; color:var(--muted); margin-bottom:6px;">${isTyping ? 'Tippe das fehlende Wort ein:' : 'Wähle das fehlende Wort:'}</div>
        <div class="word-es" style="font-size:1.3rem;">${masked}</div>
        <div class="word-de">${item.de}</div>
        <button class="btn btn-soft" id="btn-speak" style="margin-bottom:12px;">🔊 Satz anhören</button>
        ${isTyping
          ? `<div style="display:flex; flex-direction:column; gap:10px; margin:14px 0;">
               <input id="type-input" type="text" placeholder="Spanisches Wort eintippen…" autocomplete="off" style="width:100%; padding:14px; border-radius:12px; border:1px solid var(--border); background:var(--bg); color:var(--text); font-size:1rem;" ${activeSession.answered ? 'disabled' : ''} />
               ${!activeSession.answered ? `<button class="btn btn-primary" id="btn-check-type">Prüfen</button>` : ''}
             </div>`
          : `<div class="options-list">
               ${item.options.map((opt) => `<button class="btn opt-btn" data-val="${opt}">${opt}</button>`).join('')}
             </div>`
        }
        ${activeSession.feedback ? `<div class="feedback-box ${activeSession.feedback.ok ? 'feedback-ok' : 'feedback-err'}">${activeSession.feedback.msg}</div>` : ''}
        ${activeSession.answered ? `<button class="btn btn-primary" id="btn-next" style="margin-top:12px;">Weiter</button>` : ''}
      </div>
    `;
    document.getElementById('btn-speak').onclick = () => speakSpanish(item.es);
    const evaluateSentence = (val) => {
      if (activeSession.answered) return;
      const ok = val.trim().toLowerCase() === item.blank.toLowerCase();
      activeSession.answered = true;
      if (ok) {
        activeSession.feedback = { ok: true, msg: `Richtig! „${item.es}“` };
        speakSpanish(item.es);
      } else {
        activeSession.feedback = { ok: false, msg: `Nicht ganz. Richtig ist: „${item.blank}“` };
        recordMistake(state, {
          id: item.id,
          topicId: topic.id,
          topicTitle: topic.title,
          type: 'Satz',
          prompt: masked,
          expected: item.blank,
          given: val,
          why: `Vollständiger Satz: „${item.es}“ (${item.de})`
        });
      }
      render();
    };
    if (isTyping && !activeSession.answered) {
      const input = document.getElementById('type-input');
      input.focus();
      document.getElementById('btn-check-type').onclick = () => evaluateSentence(input.value);
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') evaluateSentence(input.value);
      });
    } else {
      document.querySelectorAll('.opt-btn').forEach((btn) => {
        btn.onclick = () => evaluateSentence(btn.dataset.val);
      });
    }
    if (activeSession.answered) {
      document.getElementById('btn-next').onclick = () => advanceTopicStep(topic.sentences.length);
    }
  } else if (step === 2) {
    const item = topic.grammar[index];
    mainView.innerHTML = `
      ${progressHtml}
      <div class="card">
        <div style="font-size:0.85rem; color:var(--muted); margin-bottom:6px;">Basis-Grammatik</div>
        <div class="word-es" style="font-size:1.3rem;">${item.prompt}</div>
        <div class="word-de">${item.translation}</div>
        <div class="options-list">
          ${item.options.map((opt) => `<button class="btn opt-btn" data-val="${opt}">${opt}</button>`).join('')}
        </div>
        ${activeSession.feedback ? `<div class="feedback-box ${activeSession.feedback.ok ? 'feedback-ok' : 'feedback-err'}"><strong>${activeSession.feedback.ok ? 'Richtig!' : 'Nicht ganz.'}</strong><br/>Warum? ${item.why}</div>` : ''}
        ${activeSession.answered ? `<button class="btn btn-primary" id="btn-next" style="margin-top:12px;">Weiter</button>` : ''}
      </div>
    `;
    document.querySelectorAll('.opt-btn').forEach((btn) => {
      btn.onclick = () => {
        if (activeSession.answered) return;
        const ok = btn.dataset.val === item.answer;
        activeSession.answered = true;
        activeSession.feedback = { ok };
        if (!ok) {
          recordMistake(state, {
            id: item.id,
            topicId: topic.id,
            topicTitle: topic.title,
            type: 'Grammatik',
            prompt: item.prompt,
            expected: item.answer,
            given: btn.dataset.val,
            why: item.why
          });
        }
        render();
      };
    });
    if (activeSession.answered) {
      document.getElementById('btn-next').onclick = () => advanceTopicStep(topic.grammar.length);
    }
  } else if (step === 3) {
    const item = topic.dialog[index];
    mainView.innerHTML = `
      ${progressHtml}
      <div class="card">
        <div style="font-size:0.85rem; color:var(--muted);">${item.speaker} fragt:</div>
        <div class="word-es" style="font-size:1.3rem;">${item.es}</div>
        <div class="word-de">${item.de}</div>
        <button class="btn btn-soft" id="btn-speak" style="margin-bottom:12px;">🔊 Frage anhören</button>
        <div style="background:var(--bg); padding:12px; border-radius:12px; font-size:0.9rem; margin-bottom:12px;">
          <strong>Antwort-Idee:</strong> ${item.hint}
        </div>
        <button class="btn btn-primary" id="btn-mic" style="margin-bottom:10px;">🎤 Jetzt sprechen</button>
        <div id="speech-result" style="font-size:0.9rem; color:var(--muted); text-align:center; min-height:22px;"></div>
        <button class="btn" id="btn-next" style="margin-top:10px;">Weiter</button>
      </div>
    `;
    speakSpanish(item.es);
    document.getElementById('btn-speak').onclick = () => speakSpanish(item.es);
    document.getElementById('btn-mic').onclick = () => startSpeechRecognition(item.target);
    document.getElementById('btn-next').onclick = () => advanceTopicStep(topic.dialog.length);
  }

  document.getElementById('exit-session').onclick = () => {
    activeSession = null;
    render();
  };
}

function startSpeechRecognition(target) {
  const out = document.getElementById('speech-result');
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    out.textContent = 'Spracherkennung in diesem Browser nicht verfügbar – einfach laut mitsprechen!';
    return;
  }
  const rec = new SpeechRecognition();
  rec.lang = 'es-ES';
  out.textContent = 'Ich höre zu…';
  rec.onresult = (e) => {
    const transcript = e.results[0][0].transcript;
    const match = transcript.toLowerCase().includes(target.toLowerCase().split(' ')[0]);
    out.innerHTML = match
      ? `<span style="color:var(--primary); font-weight:600;">Verstanden: „${transcript}“ ✓</span>`
      : `Verstanden: „${transcript}“ – probiere es gern noch einmal!`;
  };
  rec.onerror = () => {
    out.textContent = 'Mikrofon nicht verfügbar oder abgebrochen.';
  };
  rec.start();
}

function advanceTopicStep(len) {
  activeSession.answered = false;
  activeSession.feedback = null;
  if (activeSession.index + 1 < len) {
    activeSession.index += 1;
  } else if (activeSession.step < 3) {
    activeSession.step += 1;
    activeSession.index = 0;
  } else {
    if (!state.completedTopics.includes(activeSession.topic.id)) {
      state.completedTopics.push(activeSession.topic.id);
      saveState(state);
    }
    activeSession = null;
  }
  render();
}

function renderSrsHome() {
  const due = getDueSRSItems(state, TOPICS);
  mainView.innerHTML = `
    <div class="card">
      <div class="pill">Intelligente Wiederholung (SRS)</div>
      <h2 style="margin:10px 0 6px;">Heute fällig: ${due.length} Karten</h2>
      <p style="margin:0 0 14px; color:var(--muted);">Wörter werden genau dann abgefragt, wenn du sie kurz davor bist zu vergessen.</p>
      ${due.length > 0
        ? `<button class="btn btn-primary" id="start-srs">Wiederholung starten</button>`
        : `<div class="feedback-box feedback-ok">Alles erledigt für heute!</div>`
      }
    </div>
  `;
  if (due.length > 0) {
    document.getElementById('start-srs').onclick = () => {
      activeSession = { mode: 'srs', items: due, index: 0, revealed: false };
      render();
    };
  }
}

function renderSrsSession() {
  const item = activeSession.items[activeSession.index];
  mainView.innerHTML = `
    <div class="card">
      <div style="display:flex; justify-content:space-between; font-size:0.85rem; color:var(--muted); margin-bottom:10px;">
        <span>${item.topicTitle}</span>
        <span>${activeSession.index + 1} / ${activeSession.items.length}</span>
      </div>
      <div class="vocab-visual">
        <div class="vocab-icon">${item.icon}</div>
      </div>
      <div class="word-es">${item.es}</div>
      ${activeSession.revealed
        ? `<div class="word-de">${item.de}</div>
           <div class="btn-row">
             <button class="btn btn-danger" id="srs-again">Nochmal</button>
             <button class="btn btn-soft" id="srs-good">Gut</button>
             <button class="btn btn-primary" id="srs-easy">Leicht</button>
           </div>`
        : `<button class="btn btn-primary" id="srs-reveal">Lösung zeigen</button>`
      }
    </div>
  `;
  if (!activeSession.revealed) {
    speakSpanish(item.es);
    document.getElementById('srs-reveal').onclick = () => {
      activeSession.revealed = true;
      render();
    };
  } else {
    const next = (q) => {
      scheduleSRS(state, item.id, q);
      if (activeSession.index + 1 < activeSession.items.length) {
        activeSession.index += 1;
        activeSession.revealed = false;
      } else {
        activeSession = null;
      }
      render();
    };
    document.getElementById('srs-again').onclick = () => next(1);
    document.getElementById('srs-good').onclick = () => next(3);
    document.getElementById('srs-easy').onclick = () => next(5);
  }
}

function renderMistakesHome() {
  const mistakes = state.mistakes;
  mainView.innerHTML = `
    <div class="card">
      <div class="pill">Mein Fehlerbuch</div>
      <h2 style="margin:10px 0 6px;">${mistakes.length} offene Fehler</h2>
      <p style="margin:0 0 14px; color:var(--muted);">Alle gemachten Fehler werden hier gesammelt. Löse einen Fehler 2× sicher, um ihn abzuhaken.</p>
      ${mistakes.length > 0
        ? `<button class="btn btn-primary" id="start-mistakes">Fehler jetzt wiederholen</button>`
        : `<div class="feedback-box feedback-ok">Keine offenen Fehler – super!</div>`
      }
    </div>
    ${mistakes.map((m) => `
      <div class="card">
        <div style="font-size:0.8rem; color:var(--muted); margin-bottom:4px;">${m.topicTitle} · ${m.type}</div>
        <div style="font-weight:700; margin-bottom:4px;">${m.prompt}</div>
        <div style="font-size:0.9rem; color:var(--primary); margin-bottom:6px;">Richtig: <strong>${m.expected}</strong></div>
        <div style="font-size:0.85rem; color:var(--muted);">${m.why}</div>
      </div>
    `).join('')}
  `;
  if (mistakes.length > 0) {
    document.getElementById('start-mistakes').onclick = () => {
      activeSession = { mode: 'mistakes', items: [...mistakes], index: 0, revealed: false };
      render();
    };
  }
}

function renderMistakeSession() {
  const m = activeSession.items[activeSession.index];
  mainView.innerHTML = `
    <div class="card">
      <div style="font-size:0.85rem; color:var(--muted); margin-bottom:8px;">Fehler wiederholen (${activeSession.index + 1}/${activeSession.items.length})</div>
      <div class="word-es" style="font-size:1.25rem;">${m.prompt}</div>
      ${activeSession.revealed
        ? `<div class="feedback-box feedback-ok" style="margin-bottom:12px;">
             <strong>Richtig:</strong> ${m.expected}<br/>
             <span>${m.why}</span>
           </div>
           <div class="btn-row">
             <button class="btn btn-danger" id="m-wrong">Noch unsicher</button>
             <button class="btn btn-primary" id="m-ok">Gewusst ✓</button>
           </div>`
        : `<button class="btn btn-primary" id="m-reveal">Antwort prüfen</button>`
      }
    </div>
  `;
  if (!activeSession.revealed) {
    document.getElementById('m-reveal').onclick = () => {
      activeSession.revealed = true;
      render();
    };
  } else {
    const finish = (ok) => {
      resolveMistakeAttempt(state, m.id, ok);
      if (activeSession.index + 1 < activeSession.items.length) {
        activeSession.index += 1;
        activeSession.revealed = false;
      } else {
        activeSession = null;
      }
      render();
    };
    document.getElementById('m-wrong').onclick = () => finish(false);
    document.getElementById('m-ok').onclick = () => finish(true);
  }
}

render();
