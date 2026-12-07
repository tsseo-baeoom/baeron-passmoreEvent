/* 서버 연결 전 확인용: 댓글은 이 브라우저에만 저장됩니다. */
(() => {
  const key = 'baeron-pass-comments-v1';
  const seeds = [
    ['Sundaylike03', '2027년 안에 사회복지사 2급 PASS가 목표예요!'],
    ['Sundaylike03', '퇴근 후 한 과목씩, 학사학위 취득 가보겠습니다.'],
    ['IDexpdHERE', '실습까지 무사히 패스하는 게 이번 목표예요.'],
    ['IDeHERE', '한국어교원 2급 PASS! 화이팅입니다!']
  ];
  let saved = [];
  try { const value = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(value)) saved = value.filter(x => Array.isArray(x) && x.every(v => typeof v === 'string')); } catch {}
  let current = 1;
  const size = 4;
  let timer;
  function notify(message) {
    const status = document.querySelector('.status');
    status.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(() => { status.textContent = ''; }, 4500);
  }
  function render() {
    const entries = [...saved, ...seeds];
    const pages = Math.max(1, Math.ceil(entries.length / size));
    current = Math.min(current, pages);
    document.querySelectorAll('[data-name="board"]').forEach(board => {
      const table = board.querySelector('[data-name="Table"]');
      if (!table) return;
      table.replaceChildren();
      entries.slice((current - 1) * size, current * size).forEach(([name, message]) => {
        const row = document.createElement('div');
        row.className = 'comment-row';
        [name, message].forEach(value => { const cell = document.createElement('span'); cell.textContent = value; row.append(cell); });
        table.append(row);
      });
      const count = board.querySelector('[data-name="PASS Comment Board"] > p');
      if (count) count.textContent = `총 ${entries.length}개의 PASS`;
      const nav = board.querySelector(':scope > [data-name="page number"]');
      if (!nav) return;
      nav.setAttribute('role', 'navigation');
      nav.setAttribute('aria-label', '댓글 페이지');
      nav.replaceChildren();
      function button(text, page, label, disabled = false) {
        const b = document.createElement('button'); b.type = 'button'; b.textContent = text;
        b.setAttribute('aria-label', label); b.disabled = disabled;
        if (page === current && /^\d+$/.test(text)) b.setAttribute('aria-current', 'page');
        b.addEventListener('click', () => { current = page; render(); }); nav.append(b);
      }
      button('‹', current - 1, '이전 페이지', current === 1);
      for (let p = 1; p <= pages; p++) button(String(p), p, `${p} 페이지`);
      button('›', current + 1, '다음 페이지', current === pages);
    });
  }
  document.querySelectorAll('[data-name="input box"]').forEach(box => {
    const field = document.createElement('textarea');
    field.placeholder = '(예) 미뤄온 학위 취득, 2027년엔 꼭 PASS하겠습니다';
    field.setAttribute('aria-label', '나의 PASS 목표'); field.maxLength = 500;
    box.replaceChildren(field);
    const link = box.parentElement.parentElement.querySelector('a');
    if (!link) return;
    link.removeAttribute('target'); link.setAttribute('role', 'button');
    link.addEventListener('click', event => {
      event.preventDefault();
      const text = field.value.trim();
      if (!text) { notify('PASS 목표를 입력해 주세요.'); field.focus(); return; }
      saved.unshift(['나의 PASS', text]);
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch { notify('저장 공간을 사용할 수 없어 현재 화면에만 표시합니다.'); }
      document.querySelectorAll('textarea').forEach(x => { x.value = ''; });
      current = 1; render(); notify('이 브라우저에 저장했습니다. 실제 이벤트 응모는 서버 연결 후 가능합니다.');
    });
  });
  document.querySelectorAll('[data-course-link]').forEach(link => {
    link.addEventListener('click', event => {
      // 원본 Figma 링크에 호스트가 없습니다. 실제 서비스 도메인 확인 후 연결하세요.
      event.preventDefault(); notify('과정 안내 주소는 실제 서비스 도메인 연결 후 이용할 수 있습니다.');
    });
  });
  document.querySelectorAll('[data-name="Hero"] img').forEach((img, i) => { img.alt = i ? '13년 연속 평가인정 기념 PASS & MORE. 특별 쿠폰과 신규 학습자 혜택, 실습 할인 이벤트' : ''; });
  const mobileHero = document.querySelector('.mobile img');
  if (mobileHero) mobileHero.alt = '배론 PASS & MORE. 특별 쿠폰과 신규 학습자 혜택, 실습 할인 이벤트';
  render();
})();
