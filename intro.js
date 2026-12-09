/* ==========================================================
   GIFTÉ 편지 봉투 인트로 (A Letter for You) — 눌러서 여는 방식
   - 처음에는 봉투가 멈춰서 기다림. 봉투를 누르거나(클릭·탭) Enter·Space를 눌러야 열림
   - 열기 = .intro에 is-open 클래스를 붙이는 것뿐. 색 반전과 움직임은 style.css가 담당
   - 끝나면 DOM에서 지우고, 잠가 둔 스크롤과 뒤쪽 페이지 조작을 되돌림
   - app.js와 독립. 이 파일을 못 불러오면 <head>의 안전장치가 3초 뒤 인트로를 치움
   ========================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var intro = document.getElementById('intro');
  if (!intro) return;

  // 이번 방문에 인트로를 쓰지 않으면 바로 치움
  if (!root.classList.contains('intro-on')) {
    intro.parentNode.removeChild(intro);
    return;
  }
  window.GIFTE_INTRO_READY = true;   // <head> 안전장치에 "봉투를 열 수 있음"을 알림

  var envelope = document.getElementById('introEnvelope');
  var skip = document.getElementById('introSkip');
  var state = 'waiting';             // waiting → opening → done (한 방향으로만 진행)
  var safety;

  // 인트로가 떠 있는 동안 뒤쪽 페이지는 클릭·탭 이동이 안 되게 (inert)
  var others = [];
  function setBackgroundInert(on) {
    if (on) {
      Array.prototype.forEach.call(document.body.children, function (el) {
        if (el === intro || el.tagName === 'SCRIPT' || el.inert) return;
        el.inert = true;
        others.push(el);
      });
    } else {
      others.forEach(function (el) { el.inert = false; });
      others = [];
    }
  }

  function finish() {
    if (state === 'done') return;
    state = 'done';
    clearTimeout(safety);
    document.removeEventListener('keydown', onKey);
    root.classList.remove('intro-on');   // 스크롤 잠금 해제 + 메인 문구 애니메이션 시작
    setBackgroundInert(false);
    if (intro.parentNode) intro.parentNode.removeChild(intro);
  }

  // 봉투 열기: 한 번만 실행 (연타·중복 이벤트는 무시)
  function open() {
    if (state !== 'waiting') return;
    state = 'opening';
    intro.classList.add('is-open');
    envelope.setAttribute('aria-disabled', 'true');
    // 애니메이션 이벤트가 오지 않는 환경(백그라운드 탭 등)에서도 반드시 닫힘
    safety = setTimeout(finish, 6500);
  }

  // 건너뛰기: 열기 전이든 여는 중이든 바로 짧게 페이드아웃
  function leave() {
    if (state === 'done' || intro.classList.contains('intro--leaving')) return;
    state = 'opening';
    intro.classList.add('intro--leaving');
    clearTimeout(safety);
    safety = setTimeout(finish, 400);
  }

  function onKey(e) { if (e.key === 'Escape') leave(); }

  // 마지막 페이드아웃(intro-out)이 끝나면 정리
  intro.addEventListener('animationend', function (e) {
    if (e.target === intro && e.animationName === 'intro-out') finish();
  });
  envelope.addEventListener('click', open);   // 마우스 클릭·터치 탭·Enter·Space 모두 click으로 들어옴
  skip.addEventListener('click', leave);
  document.addEventListener('keydown', onKey);

  // 이 파일은 인트로 바로 뒤에서 실행돼 아직 나머지 페이지가 없으므로, 문서를 다 읽은 뒤에 잠금
  document.addEventListener('DOMContentLoaded', function () { if (state !== 'done') setBackgroundInert(true); });
})();
