/* 모든 페이지 공통 동작 */
(function(){
  // 꼬리글 개인정보처리방침 안내
  var toast, timer;
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[data-form="privacy"]'); if(!a) return; e.preventDefault();
    if(!toast){ toast=document.createElement('div'); toast.className='toast'; toast.setAttribute('role','status'); document.body.appendChild(toast); }
    toast.textContent='개인정보처리방침 페이지는 다음 단계에서 연결됩니다.'; toast.hidden=false; clearTimeout(timer); timer=setTimeout(function(){ toast.hidden=true; },2800);
  });
  // 상품 페이지의 '목록으로': 분류를 골라 보던 중이면 그 목록으로
  var back=document.getElementById('back');
  if(back){ var kept=''; try{ kept=sessionStorage.getItem('mc-list')||''; }catch(e){} if(/^#[\w=&]+$/.test(kept)) back.href=back.getAttribute('href').replace(/#.*$/,'')+kept; }
  // 옆으로 넘기는 줄에 누를 것이 없으면 키보드로도 넘길 수 있게
  [].forEach.call(document.querySelectorAll('.swipe'),function(s){ if(s.scrollWidth>s.clientWidth+2&&!s.querySelector('a,button,summary')){ s.tabIndex=0; if(!/^[OU]L$/.test(s.tagName)) s.setAttribute('role','group'); s.setAttribute('aria-label','옆으로 넘겨 보기'); } });
})();
