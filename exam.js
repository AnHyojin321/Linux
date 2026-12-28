// ---- 기출문제 메뉴: 공식 가답안 안내와 모의고사 ----
// 진행 중인 시험은 이 브라우저에 저장되어, 새로고침해도 이어서 풀 수 있습니다.
// { 시험: { order: [[단원, 문제번호], ...], picks: [고른 번호], end: 끝나는 시각, done: 채점했는지 } }
const EXAM_KEY = "linux-note-exam";
const EXAMS = [
  { id: "1", base: "exam1", random: false },
  { id: "2", base: "exam2", random: false },
  { id: "random1", base: "exam1", random: true },
  { id: "random2", base: "exam2", random: true },
];
const findExam = id => EXAMS.find(e => e.id === id);
const examColor = id => { const e = findExam(id); return e ? LESSONS[e.base].no : 0; };
const quizOf = ([id, n]) => LESSONS[id]?.quiz[n];

let memory = {}; // 저장이 막힌 브라우저에서 대신 사용
function examState(id) {
  try { memory = JSON.parse(localStorage.getItem(EXAM_KEY)) || {}; } catch {}
  const s = memory[id];
  return s?.order.every(quizOf) ? s : null;
}
function saveExam(id, state) {
  examState(id);
  state ? memory[id] = state : delete memory[id];
  try { localStorage.setItem(EXAM_KEY, JSON.stringify(memory)); } catch {}
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function startExam(e) {
  const base = LESSONS[e.base];
  let order = base.quiz.map((_, n) => [e.base, n]);
  if (e.random) {
    // 과목마다 정해진 수만큼, 모의고사와 단원별 확인 문제에서 섞어 뽑음
    order = base.parts.flatMap(([subject, count]) => {
      const units = ITEMS.filter(i => i.subject === subject).map(i => i.id);
      const pool = [
        ...base.quiz.flatMap((q, n) => units.includes(q.unit) ? [[e.base, n]] : []),
        ...units.flatMap(id => LESSONS[id].quiz.map((_, n) => [id, n])),
      ];
      return shuffle(pool).slice(0, count);
    });
  }
  saveExam(e.id, { order, picks: [], end: Date.now() + base.minutes * 60000, done: false });
  openExam(e);
}
function openExam(e) {
  location.hash = "exam/" + e.id;
  shown = null;
  draw();
}

// 과목별 맞힌 수와 합격 여부
function grade(e, state) {
  let from = 0;
  const parts = LESSONS[e.base].parts.map(([name, count]) => {
    let right = 0;
    for (let i = from; i < from + count; i++) if (state.picks[i] === quizOf(state.order[i]).answer) right++;
    from += count;
    return { name, count, right, low: right / count < 0.4 };
  });
  const right = parts.reduce((n, p) => n + p.right, 0);
  const score = Math.round(right / from * 1000) / 10;
  // 과락은 과목이 나뉜 2차에만 있음
  const failed = parts.length > 1 && parts.some(p => p.low);
  return { parts, right, total: from, score, failed, pass: score >= 60 && !failed };
}

function finishExam(e, state) {
  if (state.done) return;
  state.done = true;
  saveExam(e.id, state);
  state.order.forEach(([id, n], i) => {
    if (state.picks[i] == null) return; // 안 푼 문제는 오답 노트에 넣지 않음
    const ok = state.picks[i] === quizOf([id, n]).answer;
    wrong.set(`${id}:${n}`, !ok);
    if (ok) solved.set(`${id}:${n}`, true);
  });
}

let timer;
function drawExam(id) {
  clearInterval(timer);
  const e = findExam(id), state = e && examState(id);
  if (!state) return drawExamList();
  if (!state.done && Date.now() >= state.end) finishExam(e, state);
  state.done ? drawExamResult(e, state) : drawExamPaper(e, state);
}

function drawExamList() {
  main.append(banner("기출문제", "실제 시험과 같은 문항 수와 시간으로 모의고사를 풀어 보세요."));

  const official = el("div", { className: "sheet official" });
  official.innerHTML = `<h2>공식 기출은 공개되지 않아요</h2>
<p>KAIT는 <b>2021년 정기검정부터 문제를 공개하지 않고</b>, 2차 시험의 가답안(정답 번호)만 올립니다. 시험을 본 뒤 가채점할 때 쓰세요. (2026년 12월 28일 확인)</p>
<p>문제는 KAIT 소유이고 무단 이용이 금지되어 있어서, 아래에는 같은 형식으로 새로 쓴 문제를 넣었습니다.</p>
<p><a class="go" href="https://www.ihd.or.kr/guidequestion.do" target="_blank" rel="noopener">KAIT 가답안 보기</a></p>`;
  main.append(official);

  const group = (title, note, list) => {
    const grid = el("div", { className: "grid" });
    for (const e of list) grid.append(examTile(e));
    main.append(el("div", { className: "subject" }, el("h2", { textContent: title }), el("p", { textContent: note }), grid));
  };
  group("모의고사", "기출이 아니라 출제기준에 맞춰 새로 쓴 문제입니다.", EXAMS.filter(e => !e.random));
  group("무작위 모의고사", "모의고사와 단원별 확인 문제에서 섞어 뽑습니다. 새로 시작할 때마다 문제가 바뀝니다.", EXAMS.filter(e => e.random));
}

function examTile(e) {
  const base = LESSONS[e.base], state = examState(e.id);
  const running = state && !state.done && Date.now() < state.end;
  const button = (text, onclick, className = "") => el("button", { type: "button", textContent: text, onclick, className });
  const tile = el("div", { className: "tile exam" }, el("h3", { textContent: (e.random ? "무작위 " : "") + base.title }),
    el("p", { textContent: base.parts.map(([name, count]) => `${name} ${count}문항`).join(", ") }),
    el("p", { textContent: `제한 시간 ${base.minutes}분` }));
  const row = el("div", { className: "row" });
  if (running) {
    tile.append(el("p", { textContent: `푸는 중: ${state.picks.filter(p => p != null).length} / ${state.order.length}` }));
    row.append(button("이어서 풀기", () => openExam(e), "go"));
  } else if (state) {
    if (!state.done) finishExam(e, state);
    const g = grade(e, state);
    tile.append(el("p", { textContent: `지난 점수: ${g.score}점 (${g.pass ? "합격" : "불합격"})` }));
    row.append(button("다시 풀기", () => startExam(e), "go"), button("결과 보기", () => openExam(e)));
  } else row.append(button("시작하기", () => startExam(e), "go"));
  tile.append(row);
  tile.dataset.s = base.no;
  return tile;
}

// 과목 이름을 사이에 넣으면서 문제를 나열
function eachPart(e, box, make) {
  let i = 0;
  for (const [name, count] of LESSONS[e.base].parts) {
    box.append(el("h2", { className: "part", textContent: name }));
    for (const to = i + count; i < to; i++) box.append(make(i));
  }
}

function drawExamPaper(e, state) {
  const base = LESSONS[e.base], total = state.order.length;
  const body = el("div", { className: "body" }), bubbles = [];
  const clock = el("strong", { className: "clock" });
  const count = el("span");
  const submit = el("button", { type: "button", className: "go", textContent: "채점하기" });
  const left = () => total - state.picks.filter(p => p != null).length;
  let asked = false; // 안 푼 문제가 있다고 한 번 알렸는지
  const refresh = () => {
    count.textContent = `${total - left()} / ${total} 풀었음`;
    submit.textContent = "채점하기";
    asked = false;
  };
  submit.onclick = () => {
    if (left() && !asked) {
      asked = true;
      submit.textContent = `${left()}문제 남음. 그래도 채점`;
      return;
    }
    finishExam(e, state);
    openExam(e);
  };

  eachPart(e, body, i => {
    const q = quizOf(state.order[i]);
    const buttons = q.options.map((text, k) => {
      const b = el("button", { type: "button", onclick() {
        state.picks[i] = state.picks[i] === k ? null : k; // 다시 누르면 취소
        saveExam(e.id, state);
        show();
        refresh();
      } }, el("i", { textContent: k + 1 }), el("span", { textContent: text }));
      return b;
    });
    const bubble = el("button", { type: "button", textContent: i + 1, onclick() { card.scrollIntoView(); } });
    const show = () => {
      buttons.forEach((b, k) => b.setAttribute("aria-pressed", state.picks[i] === k));
      const on = state.picks[i] != null;
      bubble.classList.toggle("on", on);
      bubble.setAttribute("aria-label", `${i + 1}번 문제, ${on ? "풀었음" : "안 풀었음"}`);
    };
    const card = el("div", { className: "sheet quiz" }, ...question(q, i + 1), ...buttons);
    bubbles.push(bubble);
    show();
    return card;
  });

  const side = el("div", { className: "omr" }, el("div", { className: "status" }, clock, count, submit),
    el("div", { className: "bubbles" }, ...bubbles));
  main.append(el("h1", { className: "found", textContent: (e.random ? "무작위 " : "") + base.title }),
    el("div", { className: "columns" }, body, side));
  refresh();

  const tick = () => {
    if (!side.isConnected && side.dataset.ready) return clearInterval(timer); // 다른 화면으로 이동함
    side.dataset.ready = true;
    const s = Math.max(0, Math.ceil((state.end - Date.now()) / 1000));
    clock.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    clock.classList.toggle("hurry", s <= 300);
    if (!s) { finishExam(e, state); openExam(e); }
  };
  tick();
  timer = setInterval(tick, 1000);
}

function drawExamResult(e, state) {
  const g = grade(e, state);
  main.append(banner(`${g.score}점, ${g.pass ? "합격" : "불합격"}`,
    `${g.total}문제 중 ${g.right}문제를 맞혔습니다. ` + (g.pass ? "합격 기준을 넘었어요."
      : g.failed ? "정답률이 40%보다 낮은 과목이 있어 과락입니다." : "합격 기준은 60점입니다."),
    el("p", { className: "crumb", textContent: (e.random ? "무작위 " : "") + LESSONS[e.base].title })));

  // 틀린 문제가 많은 단원부터 복습 링크로 안내
  const miss = {};
  state.order.forEach(([id, n], i) => {
    const q = quizOf([id, n]);
    if (state.picks[i] !== q.answer) miss[q.unit ?? id] = (miss[q.unit ?? id] || 0) + 1;
  });
  const info = el("div", { className: "sheet summary" }, el("h2", { textContent: "과목별 결과" }));
  for (const p of g.parts) info.append(el("p", { textContent: `${p.name}: ${p.right} / ${p.count}${g.parts.length > 1 && p.low ? " (과락)" : ""}` }),
    el("div", { className: "meter" }, el("i", { style: `width:${p.right / p.count * 100}%` })));
  const weak = Object.entries(miss).sort((a, b) => b[1] - a[1]).slice(0, 5);
  if (weak.length) info.append(el("h2", { textContent: "먼저 복습할 단원" }), el("ul", {}, ...weak.map(([id, n]) => {
    const i = ITEMS.find(x => x.id === id);
    return el("li", {}, el("a", { href: "#" + id, textContent: `${i.group} / ${i.title}` }), ` ${n}문제 틀림`);
  })));
  const only = el("input", { type: "checkbox", onchange() { body.classList.toggle("only", only.checked); } });
  info.append(el("div", { className: "row" },
    el("button", { type: "button", className: "go", textContent: "다시 풀기", onclick() { startExam(e); } }),
    el("a", { href: "#exam", textContent: "시험 목록" }),
    el("label", {}, only, " 틀린 문제만 보기")));

  const body = el("div", { className: "answers" });
  eachPart(e, body, i => {
    const [id, n] = state.order[i], q = quizOf([id, n]), pick = state.picks[i];
    const unit = ITEMS.find(x => x.id === (q.unit ?? id));
    const ok = pick === q.answer;
    return el("div", { className: "sheet quiz" + (ok ? " ok" : "") }, ...question(q, i + 1),
      ...q.options.map((text, k) => el("button", { type: "button", disabled: true,
        className: k === q.answer ? "right" : k === pick ? "wrong" : "" },
        el("i", { textContent: k + 1 }), el("span", { textContent: text }))),
      el("p", { className: "result" }, (ok ? "정답입니다. " : pick == null ? "풀지 않았습니다. " : "오답입니다. ") + q.why + " ",
        el("a", { href: "#" + unit.id, textContent: `${unit.title} 단원 보기` })));
  });
  main.append(info, body);
}

draw();
