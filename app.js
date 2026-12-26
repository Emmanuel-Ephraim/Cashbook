const $=i=>document.getElementById(i);
let s={income:5000,save:2000,saved:0,target:48000,months:24,cats:[["🏠 Rent",1000],["🍲 Food",900],["🚌 Transport",400],["💡 Utilities",300],["📱 Data",150],["🛍️ Other",150]],tx:[]};
try{const d=JSON.parse(localStorage.getItem('cediflow'));if(d&&d.cats)s=d}catch(e){}
const f=n=>(n<0?'-':'')+'GH₵'+Math.abs(n).toLocaleString('en-GH',{maximumFractionDigits:2});
const key=d=>d.getFullYear()+'-'+(d.getMonth()+1);
const el=(tag,text,cls)=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
function render(){
 const tx=s.tx.filter(t=>t.m===key(new Date())),spent=tx.reduce((a,t)=>a+t.a,0),left=s.income-s.save-spent,planned=s.cats.reduce((a,c)=>a+c[1],0);
 $('month').textContent=new Date().toLocaleDateString('en-GB',{month:'long',year:'numeric'});
 $('left').textContent=f(left);
 $('status').textContent=planned+s.save>s.income?'⚠️ Your plan is over income by '+f(planned+s.save-s.income):left<0?'⚠️ You have overspent':'✅ Spent '+f(spent)+', saving '+f(s.save);
 $('cats').replaceChildren(...s.cats.flatMap(([n,b])=>{const u=tx.filter(t=>t.c===n).reduce((a,t)=>a+t.a,0),r=el('div','','row'),bar=el('div','','bar'),i=el('i','');r.append(el('span',n),el('small',f(u)+' of '+f(b)));i.style.width=Math.min(100,b?u/b*100:u?100:0)+'%';if(u>b)i.style.background='#d1432f';bar.append(i);return[r,bar]}));
 $('tx').replaceChildren(...(tx.length?tx.slice().reverse().map(t=>{const r=el('p','','row'),x=el('button','✖');x.setAttribute('aria-label','Delete');x.onclick=()=>{if(x.textContent==='✖'){x.textContent='Delete?';return}s.tx.splice(s.tx.indexOf(t),1);render()};r.append(el('span',t.c+' '+t.n),el('b',f(t.a)),x);return r}):[el('small','No spending recorded yet.')]));
 const p=s.saved+s.save*s.months;$('proj').textContent=f(p);$('projnote').textContent='after '+s.months+' months. You have '+f(s.saved)+' of '+f(s.target)+' now.';
 $('pbar').style.width=Math.min(100,s.target?s.saved/s.target*100:0)+'%';
 try{localStorage.setItem('cediflow',JSON.stringify(s))}catch(e){alert('Could not save on this phone')}
}
function setup(){
 $('cat').replaceChildren(...s.cats.map(c=>el('option',c[0])));
 document.querySelectorAll('[data-k]').forEach(i=>{i.value=s[i.dataset.k];i.oninput=()=>{s[i.dataset.k]=Math.max(0,+i.value);render()}});
 $('budgets').replaceChildren(...s.cats.map(c=>{const l=el('label',c[0]),i=el('input','');i.type='number';i.value=c[1];i.oninput=()=>{c[1]=Math.max(0,+i.value);render()};l.append(i);return l}));
 render();
}
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>document.querySelectorAll('nav button').forEach(x=>{x.classList.toggle('on',x===b);$(x.dataset.t).hidden=x!==b}));
$('form').onsubmit=e=>{e.preventDefault();s.tx.push({a:+$('amt').value,c:$('cat').value,n:$('note').value,m:key(new Date())});e.target.reset();render()};
$('export').onclick=()=>{const a=el('a','');a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}));a.download='cediflow-backup.json';a.click()};
$('import').onchange=async e=>{try{const d=JSON.parse(await e.target.files[0].text());if(!d.cats||!d.tx)throw 0;s=d;setup();alert('Backup restored')}catch(x){alert('That file is not a Cedi Flow backup')}};
setup();
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
