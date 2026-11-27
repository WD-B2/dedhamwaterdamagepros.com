(function(){
var b=document.getElementById('burger'),d=document.getElementById('mob-drawer');
if(b&&d){b.addEventListener('click',function(){var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});}
var dd=document.querySelectorAll('.dd');
dd.forEach(function(x){var btn=x.querySelector('button');if(!btn)return;btn.addEventListener('click',function(e){e.stopPropagation();var o=x.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});});
document.addEventListener('click',function(){dd.forEach(function(x){x.classList.remove('open');var btn=x.querySelector('button');if(btn)btn.setAttribute('aria-expanded','false');});});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){dd.forEach(function(x){x.classList.remove('open');});if(d&&d.classList.contains('open')){d.classList.remove('open');if(b)b.setAttribute('aria-expanded','false');}}});
window.addEventListener('resize',function(){if(window.innerWidth>768&&d){d.classList.remove('open');if(b)b.setAttribute('aria-expanded','false');}});
})();
