const $ = (s, root = document) => root.querySelector(s);
const main = $("#main"), tabs = $("#tabs"), panel = $("#panel"), search = $("#search");

// 모든 단원을 순서대로 펼친 목록. no 는 과목 번호(색을 정함), ch 는 장 번호
let ch = 0;
const ITEMS = TOC.flatMap((s, k) => s.groups.flatMap(g => {
  g.ch = ++ch;
  return g.items.map(i => ({ ...i, subject: s.subject, no: k + 1, group: g.name, ch: g.ch }));
}));
const DONE = ITEMS.filter(i => LESSONS[i.id]);

function el(tag, props = {}, ...children) {
  const n = Object.assign(document.createElement(tag), props);
  n.append(...children);
  return n;
}

// ---- 오답과 북마크 저장 (이 브라우저에만 저장됨) ----
function store(key) {
  const load = () => {
    try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; }
  };
  return {
    load,
    set(item, on) {
      const all = new Set(load());
      on ? all.add(item) : all.delete(item);
      try { localStorage.setItem(key, JSON.stringify([...all])); } catch {}
      drawCounts();
    },
  };
}
const wrong = store("linux-note-wrong");      // "단원:문제번호"
const solved = store("linux-note-solved");    // 맞힌 문제 "단원:문제번호"
const marks = store("linux-note-bookmark");   // "단원:소제목번호"
// 모의고사도 LESSONS 에 exam1, exam2 로 들어 있어서 오답 노트에 함께 모입니다.
const pairs = (s, list) => s.load().map(k => k.split(":")).filter(([id, n]) => LESSONS[id]?.[list][n]);

function drawCounts() {
  $("#go-mark").textContent = `북마크 ${pairs(marks, "sections").length}`;
  $("#go-wrong").textContent = `오답 ${pairs(wrong, "quiz").length}`;
}

// ---- 주소: #단원 또는 #단원/소제목번호 ----
function route() {
  const [id, sec] = location.hash.slice(1).split("/");
  return { id: id || "home", sec };
}

// ---- 위쪽 과목 메뉴 ----
let opened = 0; // 펼친 과목 번호. 0은 닫힘
TOC.forEach((s, k) => tabs.append(el("button", {
  type: "button", onclick() { openPanel(opened === k + 1 ? 0 : k + 1); },
}, el("span", { textContent: "리눅스 " }), s.subject.replace("리눅스 ", ""))));
const subjects = [...tabs.children];
const examTab = el("a", { href: "#exam", textContent: "기출문제" });
tabs.append(examTab);
function openPanel(no) {
  opened = no;
  subjects.forEach((b, k) => b.setAttribute("aria-expanded", k + 1 === no));
  panel.hidden = !no;
  if (!no) return;
  panel.dataset.s = no;
  const now = route().id;
  panel.replaceChildren(...TOC[no - 1].groups.map(g => el("div", {}, el("p", { textContent: g.name }),
    ...g.items.map(i => {
      const a = el("a", { href: "#" + i.id, textContent: i.title });
      if (i.id === now) a.setAttribute("aria-current", "page");
      return a;
    }))));
}

// 읽고 있는 소제목을 오른쪽 목록에 표시
function spy() {
  let n = -1;
  main.querySelectorAll(".sec").forEach((s, i) => { if (s.getBoundingClientRect().top < 180) n = i; });
  main.querySelectorAll(".toc a").forEach((a, i) => a.classList.toggle("now", i === n));
}

const penguin = cls => {
  const box = el("span", { className: cls });
  box.innerHTML = '<svg aria-hidden="true"><use href="#penguin"/></svg>';
  return box;
};

// ---- 화면 ----
function drawHome() {
  const right = new Set(solved.load());
  const total = DONE.reduce((n, i) => n + LESSONS[i.id].quiz.length, 0);
  const got = pairs(solved, "quiz").filter(([id]) => !LESSONS[id].parts).length;
  main.append(el("div", { className: "hero" },
    el("div", {},
      el("h1", { textContent: "리눅스마스터 2급 노트" }),
      el("p", { textContent: `${DONE.length}개 단원을 읽고 문제 ${total}개로 확인하세요.` }),
      el("div", { className: "meter" }, el("i", { style: `width:${got / total * 100}%` })),
      el("p", { className: "small", textContent: `맞힌 문제 ${got} / ${total}` })),
    el("div", { className: "ice" }, penguin("p1"), penguin("p2"), penguin("p3"))));

  TOC.forEach((s, k) => {
    const wrap = el("div", { className: "subject" }, el("h2", { textContent: s.subject }));
    wrap.dataset.s = k + 1;
    const grid = el("div", { className: "grid" });
    for (const g of s.groups) {
      grid.append(el("div", { className: "tile" }, el("h3", { textContent: g.name }),
        ...g.items.map(i => {
          const all = LESSONS[i.id].quiz.length;
          const ok = LESSONS[i.id].quiz.filter((_, n) => right.has(`${i.id}:${n}`)).length;
          const mark = el("small", { textContent: ok === all ? "완료" : `${ok}/${all}`, title: "맞힌 문제" });
          if (ok === all) mark.className = "full";
          return el("a", { href: "#" + i.id }, el("span", { textContent: i.title }), mark);
        })));
    }
    wrap.append(grid);
    main.append(wrap);
  });

  const info = el("div", { className: "sheet" });
  info.innerHTML = `<h2>시험 정보</h2>
<table><tr><th>차수</th><th>방식</th><th>문항</th><th>시간</th><th>합격 기준</th></tr>
<tr><td>1차</td><td>온라인, 사지선다</td><td>50</td><td>60분</td><td>60점 이상</td></tr>
<tr><td>2차</td><td>필기, 사지선다</td><td>80</td><td>100분</td><td>60점 이상, 과목당 40% 미만은 과락</td></tr></table>
<p>2026년 12월 28일 확인. 접수 전에 <a href="https://www.ihd.or.kr/introducesubject1.do" target="_blank" rel="noopener">KAIT 자격 안내</a>에서 다시 확인하세요.</p>`;
  main.append(info);
}

function banner(title, text, ...more) {
  return el("div", { className: "banner" },
    el("div", {}, ...more, el("h1", { textContent: title }), el("p", { textContent: text })), penguin("peek"));
}

function drawLesson(item) {
  const lesson = LESSONS[item.id];
  main.append(banner(item.title, lesson.summary, el("p", { className: "crumb", textContent: item.group })));

  const body = el("div", { className: "body" });
  lesson.sections.forEach((s, n) => {
    const sec = el("section", { id: `sec-${n + 1}`, className: "sheet sec" });
    sec.innerHTML = s.html;
    sec.prepend(el("div", { className: "head" },
      el("h2", { textContent: s.title }), markButton(`${item.id}:${n}`, s.title)));
    body.append(sec);
  });
  const quiz = el("section", { id: "sec-quiz", className: "sec quizzes" }, el("h2", { textContent: "확인 문제" }));
  lesson.quiz.forEach((_, n) => quiz.append(quizCard(item.id, n, n + 1)));
  body.append(quiz);

  const at = DONE.indexOf(item);
  const step = (i, label) => {
    if (!i) return el("span");
    const a = el("a", { href: "#" + i.id }, el("small", { textContent: `${label} · ${i.group}` }), i.title);
    a.dataset.s = i.no;
    return a;
  };
  body.append(el("div", { className: "steps" }, step(DONE[at - 1], "이전"), step(DONE[at + 1], "다음")));

  const toc = el("details", { className: "toc", open: innerWidth > 1080 }, el("summary", { textContent: "이 단원의 내용" }),
    ...lesson.sections.map((s, n) => el("a", { href: `#${item.id}/${n + 1}`, textContent: s.title })),
    el("a", { href: `#${item.id}/quiz`, textContent: "확인 문제" }));
  main.append(el("div", { className: "columns" }, body, toc));
  if ($("#calc")) drawCalc($("#calc"));
}

function markButton(key, title) {
  const b = el("button", { type: "button", className: "mark" });
  b.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const show = () => {
    const on = marks.load().includes(key);
    b.setAttribute("aria-pressed", on);
    b.setAttribute("aria-label", `${title} 북마크`);
    b.title = on ? "북마크 해제" : "북마크";
  };
  b.onclick = () => { marks.set(key, !marks.load().includes(key)); show(); };
  show();
  return b;
}

// 문제 글. code 가 있으면 터미널처럼 보여 줌
function question(q, number) {
  const p = el("p", { className: "q", textContent: `${number}. ${q.q}` });
  return q.code ? [p, el("pre", { textContent: q.code })] : [p];
}

function quizCard(id, n, number) {
  const q = LESSONS[id].quiz[n];
  const result = el("p", { className: "result" });
  result.setAttribute("role", "status");
  const buttons = q.options.map((text, i) => el("button", {
    type: "button",
    onclick() {
      const ok = i === q.answer;
      buttons.forEach((b, j) => {
        b.disabled = true;
        if (j === q.answer) b.classList.add("right");
        else if (j === i) b.classList.add("wrong");
      });
      result.textContent = (ok ? "정답입니다. " : `오답입니다. 정답은 ${q.answer + 1}번입니다. `) + q.why;
      wrong.set(`${id}:${n}`, !ok);
      if (ok) solved.set(`${id}:${n}`, true);
    },
  }, el("i", { textContent: i + 1 }), el("span", { textContent: text })));
  return el("div", { className: "sheet quiz" }, ...question(q, number), ...buttons, result);
}

function drawWrong() {
  const list = pairs(wrong, "quiz");
  main.append(banner("오답 노트", list.length
    ? "틀린 문제입니다. 다시 맞히면 목록에서 빠집니다."
    : "틀린 문제가 없습니다. 확인 문제나 모의고사를 풀면 틀린 문제가 여기에 모입니다."));
  list.forEach(([id, n], i) => main.append(quizCard(id, +n, i + 1)));
}

function card(i, n, title, text = "") {
  const a = el("a", { className: "card", href: `#${i.id}/${n + 1}` },
    el("small", { textContent: `${i.group} / ${i.title}` }), el("strong", { textContent: title }));
  if (text) a.append(el("span", { textContent: text }));
  a.dataset.s = i.no;
  return a;
}

function drawMarks() {
  const list = pairs(marks, "sections");
  main.append(banner("북마크", list.length
    ? "다시 보려고 표시한 내용입니다."
    : "북마크가 없습니다. 소제목 오른쪽의 책갈피를 누르면 여기에 모입니다."));
  for (const [id, n] of list) {
    const i = ITEMS.find(x => x.id === id);
    main.append(card(i, +n, LESSONS[id].sections[n].title));
  }
}

function drawSearch(word) {
  const w = word.toLowerCase();
  main.append(el("h1", { className: "found", textContent: `"${word}" 검색 결과` }));
  let count = 0;
  for (const i of DONE) {
    LESSONS[i.id].sections.forEach((s, n) => {
      const text = plain(s);
      const at = text.toLowerCase().indexOf(w);
      if (at < 0 && !s.title.toLowerCase().includes(w)) return;
      count++;
      const from = Math.max(0, at - 30);
      main.append(card(i, n, s.title, text.slice(from, from + 110) + "..."));
    });
  }
  if (!count) main.append(el("p", { textContent: "찾은 내용이 없습니다. 다른 말로 검색해 보세요." }));
}
// 태그를 뺀 본문. 한 번 만든 것은 다시 사용
function plain(s) {
  return s.text ??= new DOMParser().parseFromString(s.html.replace(/<\/(td|th|p|tr)>/g, "$& "), "text/html")
    .body.textContent.replace(/\s+/g, " ").trim();
}

// ---- 권한 계산기 ----
function drawCalc(box) {
  const who = ["소유자", "그룹", "그 외"], bits = [["r", 4], ["w", 2], ["x", 1]];
  let mode = 0o644;
  const out = el("output");
  const show = () => {
    const sym = [6, 3, 0].map(sh => bits.map(([c, v]) => (mode >> sh) & v ? c : "-").join("")).join("");
    out.textContent = `chmod ${mode.toString(8).padStart(3, "0")}   ${sym}`;
  };
  who.forEach((name, i) => {
    const row = el("div", { className: "row" }, el("b", { textContent: name }));
    for (const [c, v] of bits) {
      const bit = v << (6 - i * 3);
      const input = el("input", { type: "checkbox", checked: !!(mode & bit), onchange() { mode ^= bit; show(); } });
      input.setAttribute("aria-label", `${name} ${c}`);
      row.append(el("label", {}, input, ` ${c} (${v})`));
    }
    box.append(row);
  });
  box.append(out);
  show();
}

let shown = null; // 지금 그려진 화면
function draw() {
  const word = search.value.trim();
  const { id, sec } = route();
  const item = DONE.find(i => i.id === id);
  const view = word ? "search:" + word : id === "exam" ? `exam/${sec}` : id;
  if (view !== shown) {
    shown = view;
    main.replaceChildren();
    if (word) drawSearch(word);
    else if (id === "wrong") drawWrong();
    else if (id === "bookmark") drawMarks();
    else if (id === "exam") drawExam(sec);
    else if (item) drawLesson(item);
    else drawHome();
    // 표를 감싸서 둥근 테두리와 가로 스크롤을 줌
    main.querySelectorAll("table").forEach(t => {
      const box = el("div", { className: "table" });
      t.replaceWith(box);
      box.append(t);
    });
    // 과목마다 정해진 색을 화면 전체에 적용
    document.body.dataset.s = word ? 0 : item?.no ?? (id === "exam" ? examColor(sec) : 0);
    subjects.forEach((b, k) => b.classList.toggle("on", !word && item?.no === k + 1));
    examTab.classList.toggle("on", !word && id === "exam");
    drawCounts();
    scrollTo(0, 0);
  }
  if (!word && sec) $(`#sec-${CSS.escape(sec)}`)?.scrollIntoView();
  spy();
}

search.addEventListener("input", draw);
// 링크를 누르면 검색을 끝내고 이동. 지금과 같은 주소여도 동작하게 함
document.addEventListener("click", e => {
  if (!e.target.closest('a[href^="#"]')) return;
  search.value = "";
  openPanel(0);
  setTimeout(draw);
});
window.addEventListener("hashchange", () => { search.value = ""; draw(); });
window.addEventListener("scroll", spy, { passive: true });

// ---- 단어를 드래그하고 우클릭하면 나오는 메뉴 ----
// 다른 AI를 쓰려면 이 주소만 바꾸면 됩니다. 질문이 주소 끝에 붙습니다.
const AI_URL = "https://www.google.com/search?udm=50&q=";
const menu = el("div", { id: "menu", hidden: true });
menu.setAttribute("role", "menu");
document.body.append(menu);
const closeMenu = () => { menu.hidden = true; };

function aiLink(word) {
  const item = ITEMS.find(i => i.id === route().id);
  const topic = item ? ` (${item.group} 단원)` : "";
  const q = `리눅스에서 "${word}"의 뜻과 사용 예를 리눅스마스터 2급 수험생에게 쉽게 설명해 줘${topic}`;
  return AI_URL + encodeURIComponent(q);
}

main.addEventListener("contextmenu", e => {
  const word = getSelection().toString().replace(/\s+/g, " ").trim();
  if (!word || word.length > 100) return closeMenu(); // 고른 글자가 없으면 원래 메뉴
  e.preventDefault();
  const short = word.length > 20 ? word.slice(0, 20) + "..." : word;
  // 팝업 창은 브라우저가 막을 수 있어서, 새 탭으로 열리는 일반 링크를 사용
  const ai = el("a", { href: aiLink(word), target: "_blank", rel: "noopener",
    textContent: `AI 검색: ${short}`, onclick: closeMenu });
  const copy = el("button", { type: "button", textContent: "복사",
    onclick() { document.execCommand("copy"); closeMenu(); } });
  for (const x of [ai, copy]) x.setAttribute("role", "menuitem");
  menu.replaceChildren(ai, copy);
  menu.hidden = false;
  menu.style.left = Math.max(8, Math.min(e.clientX, innerWidth - menu.offsetWidth - 8)) + "px";
  menu.style.top = Math.max(8, Math.min(e.clientY, innerHeight - menu.offsetHeight - 8)) + "px";
});
// 메뉴를 눌러도 드래그한 부분이 풀리지 않게 함
menu.addEventListener("mousedown", e => e.preventDefault());
document.addEventListener("mousedown", e => {
  if (!menu.contains(e.target)) closeMenu();
  if (!panel.contains(e.target) && !tabs.contains(e.target)) openPanel(0);
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeMenu(); openPanel(0); } });
window.addEventListener("scroll", closeMenu);
window.addEventListener("blur", closeMenu);

// 첫 화면은 exam.js 끝에서 그립니다.
