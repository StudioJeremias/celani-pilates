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

// Siga a linha: a ponta anda pelo contorno até onde o dedo está, com velocidade máxima
const q=$("#quadro"),pt=$("#ponta"),eixo=$("#eixo"),b1=$(".d-b1"),par=$(".par"),rec=$("#recado"),VX=66,VY=26,VW=262,TOT=eixo.getTotalLength(),TB=b1.getTotalLength(),N=700,P=Array.from({length:N+1},(_,i)=>{const p=eixo.getPointAtLength(TOT*i/N);return[p.x,p.y]});
const VEL=82; // unidades do desenho por segundo
let s=0,alvo=0,dedo=null,auto=false,raf=0,ult=0,tempo=0,feito=false,dica="";
const diz=t=>{if(t!=dica){dica=t;rec.textContent=t}};
const poe=()=>{const i=Math.min(N,s/TOT*N),a=Math.floor(i),b=Math.min(N,a+1),f=i-a,x=P[a][0]+(P[b][0]-P[a][0])*f,y=P[a][1]+(P[b][1]-P[a][1])*f,k=q.clientWidth/VW,u=s/TOT;
pt.style.transform=`translate(${(x-VX)*k}px,${(y-VY)*k}px)`;$(".d-f1").style.strokeDashoffset=s?1-u:1.02;b1.style.strokeDashoffset=s?1-u:1.02;const z=b1.getPointAtLength(TB*u);par.setAttribute("cx",z.x);par.setAttribute("cy",z.y);pt.setAttribute("aria-valuenow",Math.round(u*100))};
const mira=()=>{const r=q.getBoundingClientRect(),k=VW/r.width,x=(dedo[0]-r.left)*k+VX,y=(dedo[1]-r.top)*k+VY,i0=Math.round(s/TOT*N),jan=Math.round(62/TOT*N);let m=1e9,j=i0;
for(let i=Math.max(0,i0-12);i<=Math.min(N,i0+jan);i++){const d=Math.hypot(P[i][0]-x,P[i][1]-y)+Math.abs(i-i0)*.012;if(d<m){m=d;j=i}}
if(m>30){alvo=s;diz(j-i0>jan*.6?"Mais devagar. A linha espera por você.":"Volte para perto do ponto e siga o contorno.")}else{alvo=j/N*TOT;diz(alvo-s>34?"Mais devagar. A linha espera por você.":s<TOT*.5?"Isso. Continue no seu ritmo.":"Quase lá. Leve até a mão que apoia.")}
if(j>=N-5&&m<30)alvo=TOT};
const anda=t=>{const dt=Math.min(.05,(t-ult)/1000);ult=t;if(auto)alvo=TOT;else if(dedo)mira();const d=alvo-s,v=VEL*dt;if(dedo||auto){s+=Math.max(-v,Math.min(v,d*(auto?1:Math.min(1,dt*14))));tempo+=dt}
poe();if(s>=TOT-.6)return acaba();if(dedo||auto)raf=requestAnimationFrame(anda);else raf=0};
const vai=()=>{q.classList.add("anda");if(!raf){ult=performance.now();raf=requestAnimationFrame(anda)}};
const resto=(v,ms)=>["f2","b2","f3"].forEach((k,i)=>{const e=$(".d-"+k);e.style.transition=CALMO||!ms?"none":`stroke-dashoffset ${ms}ms ease-in-out ${i==2?0:300}ms`;e.style.strokeDashoffset=v});
const conta=()=>{const a=$("[name=aula]:checked").value,n=Math.max(1,Math.round(tempo)),aula=a?"uma aula de "+a:"uma aula";$("#seg").textContent=n;$("#seg").nextSibling.textContent=(n==1?" segundo":" segundos")+(feito=="auto"?" para a linha inteira":" de controle");
liga($("#manda"),feito=="auto"?`Oi! Vi o site da Celani Pilates e quero marcar ${aula}.`:`Oi! No site da Celani Pilates eu segui a linha inteira em ${n} ${n==1?"segundo":"segundos"}, com controle. Quero marcar ${aula}.`)};
const acaba=()=>{raf=0;s=TOT;poe();feito=auto?"auto":"mao";auto=false;dedo=null;q.classList.remove("seg","anda");q.classList.add("feito");resto(0,1100);diz(feito=="auto"?"Uma linha só, da mão que sobe à mão que apoia.":"Você foi até o fim, no controle.");conta();$("#fim").hidden=false;$("#como").hidden=true;$("#sozinha").textContent="Fazer de novo"};
const zera=()=>{s=alvo=tempo=0;feito=auto=false;dedo=null;q.classList.remove("feito","anda","seg");resto(1.02,0);$("#fim").hidden=true;$("#como").hidden=false;$("#sozinha").textContent="Ver a linha se desenhar";poe();diz("Segure o ponto e comece quando quiser.")};
pt.addEventListener("pointerdown",e=>{if(feito||e.button)return;e.preventDefault();pt.setPointerCapture(e.pointerId);auto=false;dedo=[e.clientX,e.clientY];q.classList.add("seg");vai()});
pt.addEventListener("pointermove",e=>{if(dedo&&!feito)dedo=[e.clientX,e.clientY]});
const larga=()=>{if(!dedo)return;dedo=null;alvo=s;q.classList.remove("seg");diz("Pausa. Segure o ponto para continuar de onde parou.")};
pt.addEventListener("pointerup",larga);pt.addEventListener("pointercancel",larga);pt.addEventListener("lostpointercapture",larga);
pt.addEventListener("keydown",e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(!d||feito)return;e.preventDefault();q.classList.add("anda");s=alvo=Math.max(0,Math.min(TOT,s+d*TOT/40));tempo+=.4;poe();if(s>=TOT-.6)acaba()});
$("#sozinha").onclick=()=>{if(feito)return zera();if(auto)return;if(CALMO){auto=true;tempo=TOT/VEL;return acaba()}s=0;tempo=0;auto=true;diz("A linha vai no tempo dela.");vai()};
$$("[name=aula]").forEach(i=>i.onchange=conta);
addEventListener("resize",poe);poe();
