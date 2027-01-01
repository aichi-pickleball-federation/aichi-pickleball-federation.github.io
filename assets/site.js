/* 全ページ共通。 */
/* スマホ用メニューの開け閉め */
(function(){
  var nav=document.getElementById('nav'),btn=document.getElementById('navBtn');
  if(!nav||!btn)return;
  function set(open){
    nav.classList.toggle('open',open);
    btn.setAttribute('aria-expanded',open);
    btn.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');
  }
  btn.addEventListener('click',function(){set(!nav.classList.contains('open'))});
  document.getElementById('navList').addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
  document.addEventListener('click',function(e){if(!nav.contains(e.target))set(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){set(false);btn.focus()}});
  window.matchMedia('(min-width:901px)').addEventListener('change',function(){set(false)});
})();
