const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

// Menü
const burger=$('.burger'),menu=$('#menu');
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Menüyü kapat':'Menüyü aç')};
burger.onclick=()=>setMenu(!menu.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.top')||e.target.closest('#menu a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

// Alt çubuk: kapaktaki düğmeler görünürken gizli
new IntersectionObserver(([e])=>$('.mbar').classList.toggle('away',e.isIntersecting)).observe($('.hero .cta'));

// WhatsApp mesajı seçimlere göre canlı hazırlanır
let harita='';
function mesaj(){
  const s=['Merhaba, çekici lazım.','Durum: '+$('[name=durum]:checked').value],a=$('#arac').value.trim(),y=$('#yer').value.trim();
  if(a)s.push('Araç: '+a);
  if(y)s.push('Yer: '+y);
  if(harita)s.push('Konum: '+harita);
  s.push('Fiyatı öğrenebilir miyim?');
  const t=s.join('\n');
  $('#mesaj').textContent=t;
  $('#gonder').href='https://wa.me/905363730703?text='+encodeURIComponent(t);
}
$('#form').addEventListener('input',mesaj);
$('#form').addEventListener('submit',e=>e.preventDefault());
$$('[data-durum]').forEach(a=>a.addEventListener('click',()=>{$(`[name=durum][value="${a.dataset.durum}"]`).checked=true;mesaj()}));
$$('#ilceler button').forEach(b=>b.addEventListener('click',()=>{$('#yer').value=b.textContent;mesaj();$('#talep').scrollIntoView()}));
$('#konum').onclick=()=>{
  const d=$('#durumyazi');
  if(!navigator.geolocation){d.textContent="Tarayıcınız konum vermiyor. Konumu WhatsApp'tan gönderebilirsiniz.";return}
  d.textContent='Konum alınıyor…';
  navigator.geolocation.getCurrentPosition(p=>{harita=`https://maps.google.com/?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`;d.textContent='Konumunuz mesaja eklendi.';mesaj()},
    ()=>{d.textContent="Konum alınamadı. Konumu WhatsApp'tan gönderebilirsiniz."},{enableHighAccuracy:true,timeout:15000});
};
mesaj();

// Galeri
const serit=$('#serit'),adim=()=>serit.children[1].offsetLeft-serit.children[0].offsetLeft;
$('#geri').onclick=()=>serit.scrollBy({left:-adim(),behavior:'smooth'});
$('#ileri').onclick=()=>serit.scrollBy({left:adim(),behavior:'smooth'});
const kutu=$('#buyuk'),foto=kutu.querySelector('img');
$$('#serit button').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');foto.src=i.src;foto.alt=i.alt;kutu.showModal()}));
kutu.addEventListener('click',e=>{if(e.target!==foto)kutu.close()});
