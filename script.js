const WA=CONFIG.whatsapp,products=CONFIG.products;
let cart=JSON.parse(localStorage.getItem("sweetAtelierTJCart")||"[]").filter(i=>products.some(p=>p.id===i.id)),filter="all",query="";const $=s=>document.querySelector(s),fmt=n=>n.toLocaleString("en-US")+" "+CONFIG.currency;
function save(){localStorage.setItem("sweetAtelierTJCart",JSON.stringify(cart));renderCart()}
function renderProducts(){let a=products.filter(p=>(filter==="all"||p.cat===filter)&&(`${p.name} ${p.desc}`).toLowerCase().includes(query.toLowerCase()));if($('#sort').value==='low')a.sort((x,y)=>x.price-y.price);if($('#sort').value==='high')a.sort((x,y)=>y.price-x.price);$('#products').innerHTML=a.map(p=>`<article class="product-card"><div class="product-image">${p.tag?`<span class="tag">${p.tag}</span>`:''}<img loading="lazy" src="${p.img}" alt="${p.name}"><button class="add" data-add="${p.id}" aria-label="Илова ба сабад">+</button></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.desc}</p></div><span class="price">${fmt(p.price)}</span></div></article>`).join('');$('#empty').hidden=!!a.length;document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{let x=cart.find(i=>i.id===+b.dataset.add);x?x.qty++:cart.push({id:+b.dataset.add,qty:1});save();toast('Ба сабад илова шуд ✓')})}
function renderCart(){let count=cart.reduce((n,x)=>n+x.qty,0),sum=cart.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);$('#cart-count').textContent=count;$('#total').textContent=fmt(sum);$('#cart-items').innerHTML=cart.length?cart.map(x=>{let p=products.find(y=>y.id===x.id);return `<div class="cart-row"><img src="${p.img}" alt="${p.name}"><div><h4>${p.name}</h4><small>${fmt(p.price)} / адад</small><div class="qty"><button data-qty="${p.id}" data-step="-1">−</button>${x.qty}<button data-qty="${p.id}" data-step="1">+</button><button class="remove" data-remove="${p.id}">Ҳазф</button></div></div><strong>${fmt(p.price*x.qty)}</strong></div>`}).join(''):'<div class="cart-empty">Сабади шумо ҳоло холӣ аст.<br><br>Як ширинии дӯстдошта интихоб кунед ♡</div>';document.querySelectorAll('[data-qty]').forEach(b=>b.onclick=()=>{let x=cart.find(i=>i.id===+b.dataset.qty);x.qty+=+b.dataset.step;if(x.qty<1)cart=cart.filter(i=>i.id!==x.id);save()});document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart=cart.filter(i=>i.id!==+b.dataset.remove);save()})}
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2100)}
function close(){['#shade','#drawer','#checkout-modal','#searchbox'].forEach(s=>$(s).classList.remove('show','open'))}function openCart(){$('#shade').classList.add('show');$('#drawer').classList.add('open')}
$('#filters').onclick=e=>{let b=e.target.closest('[data-filter]');if(!b)return;filter=b.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x===b));renderProducts()};$('#sort').onchange=renderProducts;
$('#cart-open').onclick=openCart;$('#cart-close').onclick=close;$('#continue').onclick=close;$('#shade').onclick=close;$('#menu-open').onclick=()=>$('#nav').classList.toggle('open');$('#nav').querySelectorAll('a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));
$('#checkout').onclick=()=>{if(!cart.length){toast('Аввал торт интихоб кунед');return}$('#checkout-modal').classList.add('open')};$('#modal-close').onclick=()=>$('#checkout-modal').classList.remove('open');
function checkoutMessage(d){let lines=cart.map(x=>{let p=products.find(y=>y.id===x.id);return `• ${p.name} × ${x.qty} — ${fmt(p.price*x.qty)}`}),sum=cart.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);return `Салом, Sweet Atelier TJ! Мехоҳам фармоиш диҳам:\n${lines.join('\n')}\n\nҶамъ: ${fmt(sum)}\nНом: ${d.name}\nТелефон: ${d.phone}\nСуроға: ${d.address}\nШарҳ: ${d.note||'—'}`}
$('#checkout-form').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));window.open(`https://wa.me/${WA}?text=${encodeURIComponent(checkoutMessage(d))}`,'_blank','noopener')};
$('#custom-order').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target)),m=`Салом, Sweet Atelier TJ! Фармоиши инфиродӣ:\nНом: ${d.name}\nТелефон: ${d.phone}\nМазза: ${d.flavor}\nАндоза: ${d.size}\nСана: ${d.date||'Муайян нест'}\nТавсиф: ${d.details||'Маслиҳат мехоҳам'}`;window.open(`https://wa.me/${WA}?text=${encodeURIComponent(m)}`,'_blank','noopener')};
$('#search-open').onclick=()=>$('#searchbox').classList.add('open');$('#search-close').onclick=close;$('#search').oninput=e=>{query=e.target.value;filter='all';document.querySelectorAll('[data-filter]').forEach(x=>x.classList.toggle('active',x.dataset.filter==='all'));renderProducts()};document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(x=>io.observe(x));renderProducts();renderCart();

const t=new Date();$('#custom-order [name=date]').min=new Date(t-t.getTimezoneOffset()*6e4).toISOString().slice(0,10);

if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const box=$('#products');let card=null;
  const reset=()=>{if(card){card.style.transform='';card=null}};
  box.addEventListener('pointermove',e=>{const c=e.target.closest('.product-card');if(c!==card)reset();if(!c)return;card=c;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(800px) rotateY(${x*10}deg) rotateX(${-y*10}deg) translateY(-6px)`});
  ['pointerleave','pointerup','pointercancel'].forEach(t=>box.addEventListener(t,reset));
}

document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a=>a.href=`https://wa.me/${WA}`);
document.querySelectorAll('a[href^="tel:"]').forEach(a=>{a.href='tel:'+CONFIG.phone.replace(/[^\d+]/g,'');a.textContent=CONFIG.phone});
$('.contact small').textContent=`${CONFIG.city} · ${CONFIG.hours}`;

$('#info-list').innerHTML=[
  ['Телефон',CONFIG.phone],
  ['Суроға',CONFIG.city],
  ['Вақти кор',CONFIG.hours],
  ['Фармоиш','Тавассути WhatsApp'],
  ['Расонидан','Нарх ҳангоми тасдиқи фармоиш муайян мешавад'],
  ['Нарх',`аз ${fmt(Math.min(...products.map(p=>p.price)))}`]
].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
