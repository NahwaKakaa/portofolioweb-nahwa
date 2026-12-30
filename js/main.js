
let ac='#B6F23A';const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// semicolon particles
let t0=0;const c=document.getElementById('pt'),x=c.getContext('2d');let P=[],W,H,m={x:-999,y:-999};
function init(){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio,2);if(!r.width)return;W=r.width;H=r.height;c.width=W*d;c.height=H*d;
const o=document.createElement('canvas');o.width=W;o.height=H;const y=o.getContext('2d');const L2=W>900,hr=c.parentElement.querySelector('h1').getBoundingClientRect(),R=L2?Math.min(W*.12,H*.11):hr.height/6.1,X=W*(L2?.72:.76),A=L2?H*.28:hr.top-r.top+R,B=L2?H*.58:A+2.4*R;y.beginPath();y.arc(X,A,R,0,7);y.fill();y.beginPath();y.arc(X,B,R,0,7);y.fill();y.beginPath();y.moveTo(X+R,B);y.bezierCurveTo(X+R*1.1,B+R*1.5,X,B+R*2.4,X-R*.9,B+R*2.7);y.lineTo(X-R*1.1,B+R*2.1);y.bezierCurveTo(X-R*.2,B+R*1.7,X+R*.2,B+R*1.3,X,B+R*.6);y.fill();
const px=y.getImageData(0,0,o.width,o.height).data,g=L2?8:5;P=[];
for(let j=0;j<o.height;j+=g)for(let i=0;i<o.width;i+=g)if(px[(j*o.width+i)*4+3]>128)P.push({sx:Math.random()*W,sy:H*.2+Math.random()*H*.8,tx:i,ty:j,x:still?i:Math.random()*W,y:still?j:Math.random()*H,vx:0,vy:0,r:L2?2+Math.random()*2.4:1+Math.random()*1.7,k:Math.random()});
x.setTransform(d,0,0,d,0,0)}
function draw(t){if(scrollY>H*1.2){requestAnimationFrame(draw);return}x.clearRect(0,0,W,H);const sc=still?0:Math.min(1,scrollY/(H*.55));x.globalAlpha=1-sc*.65;for(const p of P){const dx=p.x-m.x,dy=p.y-m.y,q=Math.hypot(dx,dy);if(q<90&&q>0){p.vx+=dx/q*(90-q)*.06;p.vy+=dy/q*(90-q)*.06}
const K=still?.014:.0002+.014*Math.min(1,Math.max(0,(t-t0-500)/1800))**2;p.vx+=(p.tx+(p.sx-p.tx)*sc-p.x)*K;p.vy+=(p.ty+(p.sy-p.ty)*sc+(still?0:Math.sin(t/700+p.k*6)*3)-p.y)*K;p.vx*=.86;p.vy*=.86;p.x+=p.vx;p.y+=p.vy;
x.fillStyle=p.k>.88?'#F4F3EC':ac;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()}requestAnimationFrame(draw)}
document.fonts.load('800 100px I').then(()=>setTimeout(()=>{init();t0=performance.now();requestAnimationFrame(draw)},still?0:1600));let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;init()}});
const hz=c.parentElement;hz.onpointermove=hz.onpointerdown=e=>{const r=c.getBoundingClientRect();m={x:e.clientX-r.left,y:e.clientY-r.top}};hz.onpointerleave=hz.onpointerup=()=>m={x:-999,y:-999};
// builder
const D={Kafe:['Kopi Senja','Menu,Lokasi,Pesan','Ngopi enak, tempat nyaman.','Buka setiap hari.','Lihat menu','Kopi susu,Matcha,Roti bakar'],
Toko:['Toko Maju','Produk,Promo,Kontak','Belanja mudah dari rumah.','Katalog lengkap dengan harga.','Belanja sekarang','Produk baru,Terlaris,Promo'],
Organisasi:['Himpunan Kita','Profil,Program,Arsip','Satu arah, satu gerak.','Kabar dan program organisasi.','Lihat kegiatan','Program kerja,Pengurus,Publikasi'],
Portofolio:['Raka Studio','Karya,Tentang,Kontak','Karya yang bicara.','Kumpulan proyek pilihan.','Lihat karya','Desain,Foto,Proyek']};
const $=i=>document.getElementById(i);let type='Kafe';
function render(){const d=D[type],n=$('nm').value.trim()||d[0];$('nm').placeholder=d[0];$('brand').textContent=n;$('url').textContent=(n.toLowerCase().replace(/[^a-z0-9]/g,'')||'namamu')+'.com';
$('menu').textContent=d[1].replaceAll(',','   ');$('hl').textContent=d[2];$('sub').textContent=d[3];$('act').textContent=d[4];$('cards').replaceChildren(...d[5].split(',').map(t=>{const e=document.createElement('div');e.textContent=t;return e}))}
function chips(id,f){$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();[...$(id).children].forEach(k=>k.classList.toggle('on',k==b));f(b)}}
chips('tp',b=>{type=b.textContent;render()});chips('cl',b=>$('mock').style.setProperty('--a',b.dataset.c));chips('dv',b=>$('mock').classList.toggle('hp',b.textContent=='HP'));
$('nm').oninput=render;render();
$('send').onclick=()=>{const t='Halo, saya mau dibuatkan website '+type.toLowerCase()+' untuk '+$('brand').textContent+'.';open('https://instagram.com/pointdevs','_blank','noopener');
(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>$('note').textContent='Pesan tersalin. Tempel di DM.',()=>$('note').textContent='Tulis di DM: '+t)};
// tilt, spotlight, reveal, progress
if(!still){if(matchMedia('(hover:hover)').matches){document.querySelectorAll('.br:not(#mock),.p div').forEach(e=>{e.onpointermove=v=>{const r=e.getBoundingClientRect(),a=(v.clientX-r.left)/r.width-.5,b=(v.clientY-r.top)/r.height-.5;e.style.transform=`perspective(900px) rotateY(${a*9}deg) rotateX(${-b*9}deg)`};e.onpointerleave=()=>e.style.transform=''});
addEventListener('pointermove',v=>{document.body.style.setProperty('--mx',v.clientX+'px');document.body.style.setProperty('--my',v.clientY+'px')})}
const io=new IntersectionObserver(l=>l.filter(e=>e.isIntersecting).forEach((e,i)=>{const t=e.target;t.style.transitionDelay=i*.14+'s';t.classList.add('in');io.unobserve(t);setTimeout(()=>t.style.transitionDelay='',1400)}),{threshold:.12});
document.querySelectorAll('.head,.feat,.c,.also,.st,.p div,.build,.cta').forEach(e=>{e.classList.add('rv');io.observe(e)})}
addEventListener('scroll',()=>$('prog').style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%');

// feature toggles
$('ft').onclick=e=>{const b=e.target.closest('button');if(!b)return;e.preventDefault();b.classList.toggle('on');$('mock').classList.toggle('f-'+b.dataset.f)};
$('send').onclick=()=>{const f=[...$('ft').querySelectorAll('.on')].map(b=>b.textContent.toLowerCase());
const t='Halo, saya mau dibuatkan website '+type.toLowerCase()+' untuk '+$('brand').textContent+(f.length?', dengan '+f.join(', '):'')+'.';open('https://instagram.com/pointdevs','_blank','noopener');
(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>$('note').textContent='Pesan tersalin. Tempel di DM.',()=>$('note').textContent='Tulis di DM: '+t)};
// game
const L=['const usaha = "Kopi Senja"','const domain = "kopisenja.com"','let pengunjung = 0','const menu = ["kopi", "roti"]','website.online = true','website.cepat = true','console.log("siap")'];
let left,start,timer;
function newGame(){const pick=[...L.keys()].sort(()=>Math.random()-.5).slice(0,4);left=4;start=0;clearInterval(timer);$('score').textContent='sisa 4';$('msg').textContent='';
$('code').replaceChildren(...L.map((t,i)=>{const b=document.createElement('button'),bad=pick.includes(i);b.type='button';b.textContent=t+(bad?'':';');
b.onclick=()=>{if(!start){start=Date.now();timer=setInterval(()=>$('msg').textContent=((Date.now()-start)/1000).toFixed(1)+' detik',100)}
if(bad&&!b.classList.contains('ok')){b.textContent=t+';';b.classList.add('ok');$('score').textContent='sisa '+--left;if(!left){clearInterval(timer);$('msg').textContent='Beres dalam '+((Date.now()-start)/1000).toFixed(1)+' detik. Website online!'}}
else if(!bad){b.classList.remove('no');void b.offsetWidth;b.classList.add('no')}};return b}))}
$('again').onclick=newGame;newGame();
// accent picker
['#B6F23A','#FF8A3D','#5AA9FF','#C58BFF','#FF6F91'].forEach(h=>{const b=document.createElement('button');b.type='button';b.style.background=h;b.setAttribute('aria-label','Ganti warna '+h);b.onclick=()=>{document.documentElement.style.setProperty('--ac',h);ac=h};$('theme').append(b)});

// send simulator result straight to WhatsApp
$('send').onclick=()=>{const f=[...$('ft').querySelectorAll('.on')].map(b=>b.textContent.toLowerCase());
const t='Halo, saya mau dibuatkan website '+type.toLowerCase()+' untuk '+$('brand').textContent+(f.length?', dengan '+f.join(', '):'')+'.';
open('https://wa.me/6285171042204?text='+encodeURIComponent(t),'_blank','noopener')};
// floating WhatsApp
const wa=document.createElement('a');wa.id='float';wa.href='https://wa.me/6285171042204';wa.target='_blank';wa.rel='noopener';wa.textContent='Chat WhatsApp';document.body.append(wa);
// phone menu
const nav=document.querySelector('nav');$('burger').onclick=()=>nav.classList.toggle('open');nav.querySelector('div').onclick=()=>nav.classList.remove('open');
// zoom screenshots
const dlg=document.createElement('dialog');dlg.id='zoom';dlg.innerHTML='<img alt=""><button type=button>Tutup</button>';document.body.append(dlg);dlg.onclick=()=>dlg.close();
document.querySelectorAll('.br:not(#mock):not(.game) img,.phone img').forEach(i=>{i.tabIndex=0;i.onclick=()=>{dlg.firstChild.src=i.src;dlg.firstChild.alt=i.alt;dlg.showModal()};i.onkeydown=e=>{if(e.key=='Enter')i.onclick()}});

const up=document.createElement('button');up.id='up';up.type='button';up.textContent='↑';up.setAttribute('aria-label','Kembali ke atas');up.onclick=()=>scrollTo({top:0,behavior:still?'auto':'smooth'});document.body.append(up);
addEventListener('scroll',()=>{up.classList.toggle('show',scrollY>500);nav.classList.toggle('solid',scrollY>20)});

// scroll effects
if(!still){
document.querySelectorAll('.head h2,.cta h2').forEach(h=>h.innerHTML='<span class=ln><span>'+h.innerHTML+'</span></span>');
document.body.classList.add('sfx');
const cl=v=>Math.max(0,Math.min(1,v)),shots=[...document.querySelectorAll('.br:not(#mock):not(.game)')],st=[...document.querySelectorAll('.st')];
shots.forEach(e=>e.parentElement.style.perspective='1100px');
let q=0;const run=()=>{q=0;const vh=innerHeight,ph=innerWidth<760;
shots.forEach(e=>{const t=e.parentElement.getBoundingClientRect().top,k=1-cl((vh-t)/(vh*.65));e.style.rotate='x '+(k*(ph?12:28)).toFixed(2)+'deg';e.style.scale=(1-k*(ph?.04:.1)).toFixed(3)});
const top=document.querySelector('.steps').getBoundingClientRect().top,all=cl((vh*.9-top)/(vh*.5))*st.length;
st.forEach((e,i)=>{const f=ph?cl((vh*.85-e.getBoundingClientRect().top)/140):cl(all-i);e.style.setProperty('--f',f.toFixed(3));e.classList.toggle('lit',f>.15)})};
const ask=()=>{if(!q)q=requestAnimationFrame(run)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);run()}
