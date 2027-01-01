/* 下層ページ共通：.rv の付いた箱を、画面に入ったときに1回だけ浮かび上がらせる */
(function(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
  var els=[].slice.call(document.querySelectorAll('.rv')),vh=innerHeight;
  document.documentElement.classList.add('js');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:0,rootMargin:'0px 0px -10% 0px'});
  els.forEach(function(el){if(el.getBoundingClientRect().top<vh*0.9)el.classList.add('in');else io.observe(el);});
})();
