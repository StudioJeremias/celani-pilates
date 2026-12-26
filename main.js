// WhatsApp do estúdio, só números com 55. Vazio = os botões levam ao Instagram.
const ZAP="5535991312083";
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],CALMO=matchMedia("(prefers-reduced-motion:reduce)").matches;
const PADRAO="Oi! Vi o site da Celani Pilates e quero marcar uma aula.";
const liga=(a,m)=>{if(ZAP)a.href="https://wa.me/"+ZAP+"?text="+encodeURIComponent(m);a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>liga(a,a.dataset.msg||PADRAO));

// Abertura: as duas figuras são riscadas juntas e a linha vira o C do nome
const tl=$(".topo__l");let rel;
const abre=()=>{clearTimeout(rel);tl.classList.remove("pronta","toca");void tl.offsetWidth;tl.classList.add("toca");rel=setTimeout(()=>tl.classList.add("pronta"),3500)};
if(CALMO)tl.classList.add("pronta");else{abre();tl.onclick=abre}
$(".topo__t").classList.add("v");
new IntersectionObserver(([e])=>$(".barra").classList.toggle("on",!e.isIntersecting),{rootMargin:"-120px 0px 0px"}).observe($(".topo"));
const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");ob.unobserve(e.target)}}),{threshold:.18});$$("[data-v]").forEach(e=>ob.observe(e));
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
