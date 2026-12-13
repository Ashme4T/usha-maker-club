document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
document.querySelectorAll('[data-cat]').forEach(r=>r.hidden=b.dataset.f!=='all'&&r.dataset.cat!==b.dataset.f)});
const f=document.querySelector('form');if(f){const p=new URLSearchParams(location.search).get('plan');if(p&&f.plan.querySelector('[value="'+p+'"]'))f.plan.value=p;
f.onsubmit=e=>{e.preventDefault();document.getElementById('done').textContent='Thank you. This is a concept preview, so nothing was sent or saved.';f.reset()}}