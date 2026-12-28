/* ============================================================
   창업·구매 문의 팝업 (모든 페이지 공통)
   - "창업 문의", "창업 문의하기", "구매 문의하기" 버튼을 누르면 팝업이 열립니다.
   - 버튼에 data-about="머신 이름"을 넣으면 그 머신의 "가격 문의"로 접수됩니다. (캡슐머신 페이지)
   - 접수 연결: 아래 FORM 설정에 구글 설문지 주소와 항목 ID를 넣으면
     팝업에서 보낸 내용이 설문지(= 구글 시트)로 자동 저장됩니다.
   - 알림 메일: 접수와 동시에 MAIL 설정의 주소(elkyy@naver.com)로 메일이 갑니다.
     (무료 메일 전달 서비스 Web3Forms 사용 — key 는 elkyy@naver.com 으로 받은 접속 키)
   ============================================================ */
(function () {
  'use strict';

  var FORM = {
    /* 구글 설문지 "미디어캡슐 창업 문의"의 formResponse 주소 */
    action: 'https://docs.google.com/forms/d/e/1FAIpQLScoQHkmNGn8AVeGNozVSdDCfmLgEmWlBgMudRt-3vhLdqgWLQ/formResponse',
    /* 설문지 각 질문의 항목 ID (휴대폰 번호 / 성함 또는 회사명 / 문의 종류 / 문의 페이지) */
    fields: { phone: 'entry.1053297654', name: 'entry.1740194914', type: 'entry.349837658', page: 'entry.1700384703' }
  };
  /* 문의 알림 메일 — 문의가 들어올 때마다 이 주소로 휴대폰 번호·성함이 담긴 메일이 바로 갑니다. */
  var MAIL = { to: 'elkyy@naver.com', endpoint: 'https://api.web3forms.com/submit', key: '377603d0-1314-4296-adb9-e9a12af36108' };
  /* claude.ai 미리보기 주소에서는 보안 제한으로 뒤에서 조용히 보내는 방식이 막혀 있어,
     구글 설문지의 '응답이 기록되었습니다' 페이지를 새 창으로 열어 접수합니다.
     실제 호스팅(자체 도메인)에 올리면 새 창 없이 조용히 전송됩니다. */
  var PREVIEW_HOST = /(^|\.)claudeusercontent\.com$|(^|\.)claude\.ai$/.test(location.hostname);

  /* 색·모양은 site.css 와 같은 값 (파란 무늬 띠, 흰 판, 분홍 단추 — 캡슐머신 페이지는 --iq 로 파란 단추) */
  var UI = ((document.currentScript && document.currentScript.src) || '').replace(/[^\/]*$/, '') + 'images/ui/';
  var CSS = [
    '.iq-modal{position:fixed;inset:0;z-index:70;display:grid;place-items:center;padding:16px;padding-bottom:max(16px,env(safe-area-inset-bottom,0px))}',
    '.iq-modal[hidden]{display:none}',
    '.iq-backdrop{position:absolute;inset:0;background:rgba(10,37,80,.72)}',
    '.iq-box{position:relative;width:min(460px,100%);max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto;-webkit-overflow-scrolling:touch;padding:0 28px 26px;border-radius:24px;background:#fff;color:#14181D;font-family:"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;font-size:16px;line-height:1.55;word-break:keep-all;outline:none}',
    '.iq-top{height:60px;margin:0 -28px 24px;border-bottom:6px solid #0A2550;background:#004F9D url(%%UI%%doodle.svg) 30% 40%/620px auto}',
    '.iq-close{position:absolute;z-index:1;top:7px;right:10px;width:42px;height:42px;border:0;background:#fff;border-radius:50%;cursor:pointer;color:#14181D;display:grid;place-items:center;padding:0}',
    '.iq-close:hover{background:#EAF3FC}',
    '.iq-close:focus-visible,.iq-submit:focus-visible,.iq-link:focus-visible{outline:3px solid #E73062;outline-offset:2px}',
    '.iq-close svg{width:20px;height:20px}',
    '.iq-view[hidden]{display:none}',
    '.iq-title{margin:0 0 20px;font-size:18px;font-weight:700;line-height:1.45;letter-spacing:-.01em;color:#3F454D}',
    '.iq-title em{display:block;margin-top:2px;font-style:normal;font-size:24px;font-weight:900;letter-spacing:-.03em;color:#14181D}',
    '.iq-form{display:grid;gap:16px}',
    '.iq-field{display:grid;gap:7px}',
    '.iq-field label{font-weight:700}',
    '.iq-input{display:block;width:100%;min-width:0;height:54px;box-sizing:border-box;border:2px solid #AEB9C6;border-radius:12px;padding:0 16px;font:inherit;font-size:16px;color:#14181D;background:#fff;-webkit-appearance:none;appearance:none}',
    '.iq-input::placeholder{color:#767F8A;opacity:1}',
    '.iq-input:focus{outline:none;border-color:#004F9D;box-shadow:0 0 0 3px #BBD9F4}',
    '.bad .iq-input{border-color:#C21636}',
    '.iq-err{display:none;color:#C21636;font-size:15px;font-weight:700}',
    '.bad>.iq-err{display:block}',
    '.iq-agree{display:grid;gap:6px;margin-top:4px;padding:15px 16px;border:2px solid #14181D;border-radius:14px}',
    '.iq-check{display:flex;align-items:center;gap:10px;cursor:pointer;min-height:28px}',
    '.iq-check input{width:21px;height:21px;accent-color:#004F9D;margin:0;flex:none;cursor:pointer}',
    '.iq-check b{color:#D01E50;margin-right:3px}',
    '.iq-row2{display:flex;justify-content:space-between;align-items:center;gap:10px;padding-left:31px;color:#3F454D}',
    '.iq-link{border:0;background:none;font:inherit;font-weight:700;color:#004F9D;text-decoration:underline;text-decoration-thickness:2px;text-decoration-color:#7EB2E6;text-underline-offset:4px;cursor:pointer;padding:8px 10px;margin:-8px -10px;border-radius:8px;flex:none}',
    '.iq-submit{display:block;width:100%;box-sizing:border-box;border:0;border-radius:99px;background:var(--iq,#D01E50);color:#fff;font:inherit;font-size:18px;font-weight:700;padding:16px 22px;line-height:1.25;cursor:pointer;margin-top:4px;text-align:center;text-decoration:none}',
    '.iq-submit:hover{background:var(--iq-d,#AE1540)}',
    '.iq-submit[disabled]{opacity:.6;cursor:default}',
    '.iq-submit-link[hidden]{display:none}',
    '.iq-fail{display:none;margin:0;color:#C21636;font-size:15px;font-weight:700;text-align:center}',
    '.iq-fail.show{display:block}',
    '.iq-title2{margin:0 0 14px;font-size:22px;font-weight:900;line-height:1.35;letter-spacing:-.02em}',
    '.iq-terms{border-radius:14px;padding:16px 18px;font-size:15px;display:grid;gap:12px;max-height:46vh;overflow:auto;background:#EEF2F6;line-height:1.65}',
    '.iq-terms p{margin:0;color:#3F454D}',
    '.iq-terms dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:8px 14px}',
    '.iq-terms dt{font-weight:700;white-space:nowrap}',
    '.iq-terms dd{margin:0}',
    '[data-view="consent"] .iq-submit,.iq-done .iq-submit{margin-top:18px}',
    '.iq-done{text-align:center}',
    '.iq-done svg{width:78px;height:78px;margin:4px auto 14px;display:block}',
    '.iq-done h2{margin:0 0 6px;font-size:25px;font-weight:900;line-height:1.3;letter-spacing:-.02em}',
    '.iq-done p{margin:0;color:#3F454D}',
    '.iq-done .iq-note{margin:14px 0 0;font-size:14px;color:#59616B}',
    '@media (max-width:480px){.iq-box{padding:0 20px 20px;border-radius:20px}.iq-top{height:54px;margin:0 -20px 20px}.iq-close{top:4px;width:40px;height:40px}.iq-title em{font-size:21px}.iq-title{font-size:16px;margin-bottom:16px}.iq-form{gap:13px}}',
    '@media (max-width:360px){.iq-title em{font-size:19px}}'
  ].join('\n').replace('%%UI%%', UI);

  var CLOSE_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  var HTML = [
    '<div class="iq-backdrop" data-iq-close></div>',
    '<div class="iq-box" role="dialog" aria-modal="true" aria-labelledby="iq-title" tabindex="-1">',
    '  <button class="iq-close" type="button" aria-label="닫기" data-iq-close>' + CLOSE_SVG + '</button>',
    '  <div class="iq-top" aria-hidden="true"></div>',

    '  <div class="iq-view" data-view="form">',
    '    <h2 class="iq-title" id="iq-title">연락처를 남겨주시면<em>담당자가 신속하게 연락드릴게요.</em></h2>',
    '    <form class="iq-form" id="iq-form" novalidate>',
    '      <div class="iq-field" data-field="phone">',
    '        <label for="iq-phone">휴대폰 번호</label>',
    '        <input class="iq-input" id="iq-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="010-0000-0000" maxlength="13">',
    '        <span class="iq-err">휴대폰 번호를 정확히 입력해 주세요.</span>',
    '      </div>',
    '      <div class="iq-field" data-field="name">',
    '        <label for="iq-name">성함 또는 회사명</label>',
    '        <input class="iq-input" id="iq-name" name="name" type="text" autocomplete="name" placeholder="예: 홍길동, ○○상사" maxlength="40">',
    '        <span class="iq-err">성함 또는 회사명을 입력해 주세요.</span>',
    '      </div>',
    '      <div class="iq-agree" data-field="agree">',
    '        <label class="iq-check"><input type="checkbox" id="iq-agree" name="agree"><span><b>필수</b> 필수 항목에 모두 동의합니다.</span></label>',
    '        <div class="iq-row2"><span>개인정보 수집·이용 동의</span><button type="button" class="iq-link" data-iq-view="consent">보기</button></div>',
    '        <span class="iq-err">개인정보 수집·이용에 동의해 주세요.</span>',
    '      </div>',
    '      <button class="iq-submit" id="iq-submit" type="submit">문의하기</button>',
    '      <a class="iq-submit iq-submit-link" id="iq-submit-link" href="#" target="_blank" rel="noopener" role="button" hidden>문의하기</a>',
    '      <p class="iq-fail" id="iq-fail">전송에 실패했어요. 잠시 후 다시 시도해 주세요.</p>',
    '    </form>',
    '  </div>',

    '  <div class="iq-view" data-view="consent" hidden>',
    '    <h2 class="iq-title2" id="iq-consent-title">개인정보 수집·이용 동의</h2>',
    '    <div class="iq-terms">',
    '      <p>(주)미디어캡슐은 문의 상담을 위해 아래와 같이 개인정보를 수집·이용합니다.</p>',
    '      <dl>',
    '        <dt>수집 항목</dt><dd>휴대폰 번호, 성함 또는 회사명</dd>',
    '        <dt>이용 목적</dt><dd>문의 내용 확인, 상담 연락, 창업·설치 안내</dd>',
    '        <dt>보유 기간</dt><dd>문의 접수일로부터 1년 보관 후 지체 없이 파기 (관계 법령에 따라 보존이 필요한 경우 해당 기간까지 보관)</dd>',
    '      </dl>',
    '      <p>개인정보 수집·이용 동의를 거부할 수 있습니다. 다만 동의하지 않으시면 문의 접수와 상담 연락이 어렵습니다.</p>',
    '    </div>',
    '    <div class="iq-terms" data-lang="en" hidden>',
    '      <p>Media Capsule Co., Ltd. collects and uses the personal information below to respond to your inquiry.</p>',
    '      <dl>',
    '        <dt>Items</dt><dd>Phone number, name or company name</dd>',
    '        <dt>Purpose</dt><dd>Confirming your inquiry and contacting you for consultation</dd>',
    '        <dt>Retention</dt><dd>Kept for 1 year from the date of inquiry, then deleted without delay (or longer where required by law)</dd>',
    '      </dl>',
    '      <p>You may refuse consent; however, without it we cannot receive your inquiry or contact you.</p>',
    '    </div>',
    '    <button class="iq-submit" type="button" data-iq-view="form">확인</button>',
    '  </div>',

    '  <div class="iq-view iq-done" data-view="done" hidden>',
    '    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="30" fill="#EAF3FC"/><path d="M20 33l8 8 16-18" stroke="#004F9D" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    '    <h2 id="iq-done-title">문의가 접수됐어요</h2>',
    '    <p>남겨주신 연락처로 담당자가 빠르게 연락드릴게요.</p>',
    '    <button class="iq-submit" type="button" data-iq-close>확인</button>',
    '    <p class="iq-note" id="iq-note" hidden>※ 실제 접수 연결(구글 설문지 등)은 다음 단계에서 이어집니다.</p>',
    '    <p class="iq-note" id="iq-preview-note" hidden>새로 열린 창에 "응답이 기록되었습니다"가 보이면 정상 접수된 것입니다.</p>',
    '  </div>',
    '</div>'
  ].join('\n');

  var modal, box, form, phone, name, agree, submitBtn, failMsg;
  var state = { type: 'business', about: '', standalone: false, prevFocus: null };

  function $(sel, root) { return (root || modal).querySelector(sel); }

  function build() {
    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    modal = document.createElement('div');
    modal.className = 'iq-modal';
    modal.id = 'iq-modal';
    modal.hidden = true;
    modal.innerHTML = HTML;
    document.body.appendChild(modal);

    box = $('.iq-box'); form = $('#iq-form'); phone = $('#iq-phone'); name = $('#iq-name');
    agree = $('#iq-agree'); submitBtn = $('#iq-submit'); failMsg = $('#iq-fail');
    if (!FORM.action) $('#iq-note').hidden = false;

    modal.addEventListener('click', function (e) {
      var t = e.target.closest('[data-iq-close],[data-iq-view]');
      if (!t) return;
      if (t.hasAttribute('data-iq-close')) { close(); return; }
      var v = t.getAttribute('data-iq-view');
      if (v === 'form' && state.standalone) { close(); return; }
      showView(v);
    });
    modal.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key !== 'Tab') return;
      var items = box.querySelectorAll('button:not([disabled]),input:not([disabled]),[tabindex="0"]');
      var list = [];
      for (var i = 0; i < items.length; i++) if (items[i].offsetParent !== null) list.push(items[i]);
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === box)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    phone.addEventListener('input', function () { phone.value = formatPhone(phone.value); clearBad('phone'); syncLink(); });
    name.addEventListener('input', function () { clearBad('name'); syncLink(); });
    agree.addEventListener('change', function () { clearBad('agree'); syncLink(); });
    form.addEventListener('submit', onSubmit);

    /* 미리보기 주소에서는 '문의하기'가 진짜 링크(새 창)로 동작해야 하므로 버튼을 링크로 바꿔 보여줍니다. */
    if (PREVIEW_HOST && FORM.action) {
      submitBtn.hidden = true;
      submitLink = $('#iq-submit-link');
      submitLink.hidden = false;
      submitLink.addEventListener('click', function (e) {
        if (!validate()) { e.preventDefault(); return; }
        submitLink.href = submitUrl();   /* 클릭 직전 최신 값으로 */
        setTimeout(function () {
          form.reset(); syncLink();
          $('#iq-preview-note').hidden = false;
          showView('done');
        }, 0);
      });
    }
  }

  var submitLink = null;

  function validate() {
    var digits = phone.value.replace(/\D/g, '');
    var badPhone = setBad('phone', !(digits.length >= 9 && digits.length <= 11 && digits.charAt(0) === '0'));
    var badName = setBad('name', name.value.trim() === '');
    var badAgree = setBad('agree', !agree.checked);
    if (badPhone) { phone.focus(); return false; }
    if (badName) { name.focus(); return false; }
    if (badAgree) { agree.focus(); return false; }
    return true;
  }

  function currentPayload() {
    return {
      phone: phone.value,
      name: name.value.trim(),
      type: state.type === 'purchase' ? '구매 문의' : '창업 문의',
      about: state.about,
      /* 설문지의 '문의 종류'는 정해진 값만 받을 수 있어, 어떤 머신의 가격 문의인지는 '문의 페이지' 칸 앞에 적습니다. */
      page: (state.about ? '[' + state.about + ' 가격 문의] ' : '') + (document.title || '') + ' · ' + location.href.replace(/[?#].*$/, '')
    };
  }

  function submitUrl() {
    return FORM.action + '?' + encode(currentPayload()).toString() + '&submit=Submit';
  }

  /* 링크 주소를 입력값에 맞춰 항상 최신으로 유지 (값이 유효할 때만 실제 주소) */
  function syncLink() {
    if (!submitLink) return;
    var digits = phone.value.replace(/\D/g, '');
    var ok = digits.length >= 9 && digits.length <= 11 && digits.charAt(0) === '0' && name.value.trim() !== '' && agree.checked;
    submitLink.href = ok ? submitUrl() : '#';
  }

  function formatPhone(v) {
    var d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length < 4) return d;
    if (d.slice(0, 2) === '02') {
      if (d.length <= 5) return d.slice(0, 2) + '-' + d.slice(2);
      if (d.length <= 9) return d.slice(0, 2) + '-' + d.slice(2, 5) + '-' + d.slice(5);
      return d.slice(0, 2) + '-' + d.slice(2, 6) + '-' + d.slice(6, 10);
    }
    if (d.length <= 7) return d.slice(0, 3) + '-' + d.slice(3);
    if (d.length <= 10) return d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
    return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
  }

  function setBad(key, bad) { var el = $('[data-field="' + key + '"]'); if (el) el.classList.toggle('bad', !!bad); return !!bad; }
  function clearBad(key) { setBad(key, false); }

  function showView(v) {
    var views = modal.querySelectorAll('.iq-view');
    for (var i = 0; i < views.length; i++) views[i].hidden = views[i].getAttribute('data-view') !== v;
    box.setAttribute('aria-labelledby', v === 'consent' ? 'iq-consent-title' : v === 'done' ? 'iq-done-title' : 'iq-title');
    if (v === 'consent') {
      var en = state.standalone && document.documentElement.lang === 'en';
      var terms = modal.querySelectorAll('.iq-terms');
      for (var j = 0; j < terms.length; j++) terms[j].hidden = (terms[j].getAttribute('data-lang') === 'en') !== en;
      $('#iq-consent-title').textContent = en ? 'Consent to Collection and Use of Personal Information' : '개인정보 수집·이용 동의';
      $('[data-view="consent"] .iq-submit').textContent = en ? 'OK' : '확인';
    }
    box.scrollTop = 0;
    if (v === 'form') {
      if (window.matchMedia('(min-width:768px)').matches) { (phone.value ? name : phone).focus(); } else { box.focus(); }
    } else {
      box.focus();
    }
  }

  function setTitle() {
    var h = $('#iq-title'), em = document.createElement('em');
    h.textContent = state.about ? state.about + ' 가격 문의' : '연락처를 남겨주시면';
    em.textContent = state.about ? '연락처를 남겨주시면 신속하게 안내드릴게요.' : '담당자가 신속하게 연락드릴게요.';
    h.appendChild(em);
  }

  function open(type, view, about) {
    state.type = type || 'business';
    state.about = about || '';
    setTitle();
    state.standalone = view === 'consent';
    state.prevFocus = document.activeElement;
    failMsg.classList.remove('show');
    $('#iq-preview-note').hidden = true;
    syncLink();
    modal.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    showView(view || 'form');
  }

  function close() {
    modal.hidden = true;
    document.documentElement.style.overflow = '';
    if (state.prevFocus && state.prevFocus.focus) { try { state.prevFocus.focus(); } catch (e) {} }
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    var payload = currentPayload();
    failMsg.classList.remove('show');

    /* 미리보기 주소: Enter 키로 제출된 경우 — 링크를 대신 눌러 새 창으로 접수 */
    if (PREVIEW_HOST && FORM.action) {
      submitLink.href = submitUrl();
      submitLink.click();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = '접수 중…';
    send(payload).then(function () {
      form.reset();
      showView('done');
    }, function () {
      failMsg.classList.add('show');
    }).then(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = '문의하기';
    });
  }

  function encode(data) {
    var body = new URLSearchParams();
    for (var k in FORM.fields) if (FORM.fields[k] && data[k] !== undefined) body.append(FORM.fields[k], data[k]);
    return body;
  }

  /* 구글 설문지에 저장 */
  function sendForm(data) {
    if (!FORM.action) return Promise.resolve(false);
    return fetch(FORM.action, { method: 'POST', mode: 'no-cors', body: encode(data) })
      .then(function () { return true; }, function () { return false; });
  }

  /* 알림 메일 (Web3Forms → MAIL.to) */
  function sendMail(data) {
    if (!MAIL.key || PREVIEW_HOST) return Promise.resolve(false);
    var when = '';
    try { when = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' }); } catch (e) { when = String(new Date()); }
    var body = {
      access_key: MAIL.key,
      subject: '[홈페이지 ' + (data.about ? '가격 문의 · ' + data.about : data.type) + '] ' + data.name + ' ' + data.phone,
      from_name: '미디어캡슐 홈페이지'
    };
    body['문의 종류'] = data.about ? '가격 문의' : data.type;
    if (data.about) body['문의한 머신'] = data.about;
    body['휴대폰 번호'] = data.phone;
    body['성함 또는 회사명'] = data.name;
    body['보낸 페이지'] = data.page;
    body['접수 시각'] = when;
    return fetch(MAIL.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) {
      return r.json().then(function (j) { return !!(j && j.success); }, function () { return r.ok; });
    }, function () { return false; });
  }

  /* 둘 중 하나라도 되면 접수 완료로 봄 */
  function send(data) {
    return Promise.all([sendForm(data), sendMail(data)]).then(function (r) {
      if (!r[0] && !r[1]) throw new Error('send failed');
    });
  }

  function closeMobileNav() {
    var nav = document.getElementById('nav'), btn = document.getElementById('menu-btn');
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      if (btn) {
        btn.setAttribute('aria-expanded', 'false');
        var p = btn.querySelector('path');
        if (p) p.setAttribute('d', 'M4 7h16M4 12h16M4 17h16');
      }
    }
  }

  function init() {
    if (!document.body || !window.fetch || !window.Promise || !Element.prototype.closest) return;
    build();
    /* 캡처 단계에서 가로채어, 기존 안내 토스트보다 먼저 처리합니다. */
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('a,button') : null;
      if (!t || modal.contains(t)) return;
      var df = t.getAttribute('data-form');
      var href = t.getAttribute('href') || '';
      if (df === 'business' || df === 'purchase') {
        e.preventDefault(); e.stopPropagation();
        closeMobileNav();
        open(df, null, t.getAttribute('data-about'));
      } else if (/#contact$/.test(href)) {
        e.preventDefault();
        closeMobileNav();
        open(/구매/.test(t.textContent) ? 'purchase' : 'business');
      } else if (df === 'privacy' && t.closest('.agree')) {
        e.preventDefault(); e.stopPropagation();
        open('business', 'consent');
      }
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
