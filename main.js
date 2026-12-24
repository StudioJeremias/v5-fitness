{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const wa=t=>"https://wa.me/5582993336913?text="+encodeURIComponent(t),pad="Olá! Vi o site da V5 Fitness e quero saber como começar a treinar.",liga=(a,t)=>{a.href=wa(t);a.target="_blank";a.rel="noopener"};
$$("[data-wa]").forEach(a=>liga(a,pad));$("[data-year]").textContent=new Date().getFullYear();
// títulos: cada palavra sobe de trás de uma linha
const pal=el=>{const w=el.textContent.trim().split(/\s+/);el.dataset.w="";el.replaceChildren(...w.flatMap((x,i)=>{const o=document.createElement("span"),n=document.createElement("span");o.className="w";o.style.setProperty("--i",i);n.textContent=x;o.append(n);return i?[" ",o]:[o]}))};$$("h2").forEach(pal);
// menu
const nav=$(".nav"),bg=$(".nav__burger"),abre=v=>{nav.classList.toggle("open",v);bg.setAttribute("aria-expanded",v);bg.setAttribute("aria-label",v?"Fechar menu":"Abrir menu")};bg.onclick=()=>abre(!nav.classList.contains("open"));$$(".nav__mobile a").forEach(a=>a.onclick=()=>abre(false));
// horário de Rio Largo, com as datas especiais do fim do ano (post da academia)
const N={0:[8,14],1:[5,23],2:[5,23],3:[5,23],4:[5,23],5:[5,23],6:[8,18]},E={"2026-12-24":[8,18],"2026-12-31":[8,18],"2026-12-25":null,"2027-01-01":null},D=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const fmt=new Intl.DateTimeFormat("sv-SE",{timeZone:"America/Maceio",dateStyle:"short",timeStyle:"short"}),dia=(s,k)=>{const d=new Date(s+"T12:00Z");d.setUTCDate(d.getUTCDate()+k);const i=d.toISOString().slice(0,10),w=d.getUTCDay();return{w,h:i in E?E[i]:N[w]}};
const hora=()=>{const[s,t]=fmt.format(new Date()).split(" "),h=+t.slice(0,2)+t.slice(3,5)/60,{w,h:o}=dia(s,0),on=!!o&&h>=o[0]&&h<o[1];let e,f;
if(on)e=`até as ${o[1]}h de hoje`;else if(o&&h<o[0])e=`abre hoje às ${o[0]}h`;
if(on||e)f=o[0]==5?"Às 5h já tem treino.":w==6?"Sábado também tem treino.":w==0?"Domingo também tem treino.":"Hoje tem treino.";
else{let k=1,p;while(!(p=dia(s,k)).h)k++;const q=k==1?"amanhã":D[p.w];e=`abre ${q} às ${p.h[0]}h`;f=`${q[0].toUpperCase()+q.slice(1)}, às ${p.h[0]}h, tem treino.`}
document.body.classList.toggle("on",on);$("[data-est]").textContent=on?"Aberta agora":"Fechada agora";$("[data-status]").textContent=e;$("[data-status2]").textContent=on?`Aberta agora, ${e}`:e[0].toUpperCase()+e.slice(1);
const F=$("[data-frase]");if(F.dataset.t!=f){F.textContent=f;F.dataset.t=f;pal(F)}
$("[data-aviso]").textContent=s<="2027-01-01"?"No fim do ano: 24 e 31/12, das 8h às 18h. Fechada em 25/12 e 01/01.":"Em feriados, confirme o horário pelo WhatsApp.";
$$(".sem li").forEach(l=>{const x=+l.dataset.d==w;l.classList.toggle("hoje",x);l.classList.toggle("fechada",x&&!o);const r=x?o:N[+l.dataset.d],c=l.querySelector(".col span"),[a1,b1]=l.querySelectorAll("em"),z=r||[5,23];c.style.top=(z[0]-5)/18*100+"%";c.style.height=(z[1]-z[0])/18*100+"%";a1.textContent=r?r[0]+"h":"Folga";b1.textContent=r?r[1]+"h":"";l.querySelector(".agora")?.remove();if(x&&on){const a=document.createElement("i");a.className="agora";a.style.top=(h-5)/18*100+"%";l.querySelector(".col").append(a)}})};
hora();setInterval(hora,6e4);
// cinco motivos: o quinto é de quem escreve
const seu=$("#seu"),ops=$$(".lista button"),soma=()=>{const m=ops.filter(b=>b.getAttribute("aria-pressed")=="true").map(b=>b.dataset.m),x=seu.value.trim();$(".seu").classList.toggle("cheio",!!x);if(x)m.push(x);const n=["Nenhum motivo marcado","Um motivo","Dois motivos","Três motivos","Quatro motivos","Cinco motivos"][m.length];$("[data-conta]").textContent=m.length?`${n}: ${m.join(", ")}.`:`${n}. Escolha pelo menos um.`;liga($("[data-soma]"),m.length?`Olá! Vi o site da V5 Fitness. Quero treinar por: ${m.join(", ")}. Como faço para começar?`:pad)};
ops.forEach(b=>b.onclick=()=>{b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!="true");soma()});seu.oninput=soma;soma();
// logo do menu e WhatsApp aparecem quando a logo grande sai
new IntersectionObserver(([e])=>{nav.classList.toggle("s",!e.isIntersecting);$(".wa").classList.toggle("off",e.isIntersecting)},{rootMargin:"-70px 0px 0px"}).observe($(".topo__l"));
// cada bloco entra uma vez
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,conta=b=>{const n=+b.dataset.n,t0=performance.now(),q=t=>{const k=Math.min(1,Math.max(0,(t-t0)/900));b.textContent=(n*(1-(1-k)**3)).toFixed(1).replace(".",",");if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const olho=new IntersectionObserver(es=>es.forEach(({isIntersecting:v,target:e})=>{if(!v)return;olho.unobserve(e);e.classList.add("v");if(!calmo)e.querySelectorAll("[data-n]").forEach(conta)}),{threshold:.15,rootMargin:"0px 0px -5% 0px"});$$("[data-v],[data-w],.fim").forEach(e=>olho.observe(e));}
