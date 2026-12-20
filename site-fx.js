(function(){
  var bar=document.createElement('div');bar.id='bar';document.body.appendChild(bar);
  var hd=document.querySelector('header');
  function s(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;
    bar.style.transform='scaleX('+(m>0?h.scrollTop/m:0)+')';if(hd)hd.classList.toggle('small',h.scrollTop>40)}
  addEventListener('scroll',s,{passive:true});s();
  var els=[].slice.call(document.querySelectorAll('h1,h2,section p,.hero-side,.card,.item,.chip,.profile-photo')).filter(function(e){return !e.closest('header')});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  els.forEach(function(e,k){e.classList.add('reveal');e.style.setProperty('--i',k%4);io.observe(e)});
})();
