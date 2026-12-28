/* 상품·모음 페이지 공통 동작: 메뉴, '목록으로' 버튼 */
(function(){
  var btn=document.getElementById('menu-btn'), nav=document.getElementById('nav');
  if(btn&&nav) btn.addEventListener('click',function(){ var open=nav.classList.toggle('open'); btn.setAttribute('aria-expanded',open?'true':'false'); btn.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기'); });
  var back=document.getElementById('back');
  if(back){ var kept=''; try{ kept=sessionStorage.getItem('mc-list')||''; }catch(e){} if(/^#[\w=&]+$/.test(kept)) back.href='../toys.html'+kept; }   // 분류를 골라 보던 중이면 그 목록으로
  var toast, timer;
  document.addEventListener('click',function(e){   // 꼬리글 개인정보처리방침 — 다른 페이지와 같은 안내
    var a=e.target.closest&&e.target.closest('a[data-form="privacy"]'); if(!a) return; e.preventDefault();
    if(!toast){ toast=document.createElement('div'); toast.className='toast'; toast.setAttribute('role','status'); document.body.appendChild(toast); }
    toast.textContent='개인정보처리방침 페이지는 다음 단계에서 연결됩니다.'; toast.hidden=false; clearTimeout(timer); timer=setTimeout(function(){ toast.hidden=true; },2800);
  });
})();
