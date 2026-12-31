const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

// WhatsApp mesajı seçimlere göre hazırlanır
let durum='Çalışmıyor',konum='',hizmet='';
function mesaj(){
  const y=$('#yer').value.trim();
  const t=['Merhaba, çekici ihtiyacım var.',hizmet&&'Hizmet: '+hizmet,'Durum: '+durum,y&&'Yer: '+y,konum&&'Konum: '+konum,'Fiyatı öğrenebilir miyim?'].filter(Boolean).join('\n');
  $('#pw').href='https://wa.me/905363730703?text='+encodeURIComponent(t);
}
function sec(d){durum=d;$$('.opt').forEach(o=>{const on=o.textContent===d;o.classList.toggle('on',on);o.setAttribute('aria-pressed',on)});mesaj()}
$$('.opt').forEach(o=>o.addEventListener('click',()=>{hizmet='';sec(o.textContent)}));
$$('[data-durum]').forEach(a=>a.addEventListener('click',()=>{hizmet=a.dataset.hizmet;sec(a.dataset.durum)}));
$('#yer').addEventListener('input',mesaj);
$$('#ilceler button').forEach(b=>b.addEventListener('click',()=>{$('#yer').value=b.textContent.replace(' çekici','');mesaj();$('#cagir').scrollIntoView()}));
$('#pl').addEventListener('click',()=>{
  const s=$('#ps');
  if(!navigator.geolocation){s.textContent="Tarayıcınız konum vermiyor. Konumu WhatsApp'tan gönderebilirsiniz.";return}
  s.textContent='Konum alınıyor…';
  navigator.geolocation.getCurrentPosition(p=>{konum=`https://maps.google.com/?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`;s.textContent='Konumunuz mesaja eklendi.';mesaj()},
    ()=>{s.textContent="Konum alınamadı. Konumu WhatsApp'tan gönderebilirsiniz."},{enableHighAccuracy:true,timeout:15000});
});
mesaj();

// Yuvarlak düğmeler: kapaktaki ya da formdaki düğmeler görünürken gizli
const gorunen=new Set(),io=new IntersectionObserver(es=>{es.forEach(e=>gorunen[e.isIntersecting?'add':'delete'](e.target));$('.float').classList.toggle('off',gorunen.size>0)});
[$('.hero .cta'),$('#pw')].filter(Boolean).forEach(x=>io.observe(x));

// Galeri
if($('#gal')){
const gal=$('#gal'),adim=()=>gal.children[1].offsetLeft-gal.children[0].offsetLeft,lb=$('#lb'),li=$('#li');
$('#gp').onclick=()=>gal.scrollBy({left:-adim(),behavior:'smooth'});
$('#gn').onclick=()=>gal.scrollBy({left:adim(),behavior:'smooth'});
$$('#gal button').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');li.src=i.src;li.alt=i.alt;lb.showModal()}));
lb.addEventListener('click',()=>lb.close());
}

// Google Ads: telefon ve WhatsApp tıklaması ayrı sayılır, sayfa yüklenince hiçbir şey gönderilmez.
// Aynı ziyarette aynı düğmeye tekrar basmak ikinci dönüşüm yazmaz.
const OLCUM={tel:'AW-18574602532/53H3CN3hsNkdEKTih5lF',wa:'AW-18574602532/VDqiCOvgstkdEKTih5lF'};
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="tel:"],a[href*="wa.me/"]');if(!a||typeof gtag!=='function')return;
  const tur=a.href.startsWith('tel:')?'tel':'wa',k='ag_'+tur;
  try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1')}catch(_){}
  gtag('event','conversion',{send_to:OLCUM[tur],transport_type:'beacon'});
});
