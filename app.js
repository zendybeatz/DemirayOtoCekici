const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

// Mobil menü
const menu=$('.menu'),nav=$('#menu');
const setMenu=open=>{nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Menüyü kapat':'Menüyü aç')};
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('.header'))setMenu(false)});

// Alttaki arama çubuğu: ana düğmeler ekrandayken gizli
const bar=$('.mobile-actions');
new IntersectionObserver(([e])=>bar.classList.toggle('away',e.isIntersecting)).observe($('.hero .actions'));

// İlçe ve hizmet seçimi formu doldurur
$$('#districts button').forEach(b=>b.addEventListener('click',()=>{
  $$('#districts button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $('#location').value=b.textContent;
  if(matchMedia('(max-width:899px)').matches)$('#talep').scrollIntoView();
}));
$$('[data-service]').forEach(a=>a.addEventListener('click',()=>{$('#service').value=a.dataset.service}));
$('#talep').addEventListener('submit',e=>{
  e.preventDefault();
  const text=`Merhaba Demiray Oto Kurtarma, çekici talebim var.\nKonum: ${$('#location').value.trim()}\nHizmet: ${$('#service').value}\nAraç / Açıklama: ${$('#detail').value.trim()||'Belirtilmedi'}`;
  window.open('https://wa.me/905363730703?text='+encodeURIComponent(text),'_blank','noopener,noreferrer');
});

// Fotoğraf büyütme
const box=$('#lightbox'),big=box.querySelector('img');
$$('#gallery button').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');big.src=i.src;big.alt=i.alt;box.showModal()}));
box.addEventListener('click',e=>{if(e.target!==big)box.close()});
