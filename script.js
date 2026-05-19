const menuBtn=document.getElementById('menuBtn');const sidebar=document.getElementById('sidebar');if(menuBtn){menuBtn.addEventListener('click',()=>sidebar.classList.toggle('open'))}
const themeBtn=document.getElementById('themeBtn');const saved=localStorage.getItem('theme');if(saved==='dark'){document.body.classList.add('dark');themeBtn.textContent='☀️ Svijetli način'}
if(themeBtn){themeBtn.addEventListener('click',()=>{document.body.classList.toggle('dark');const dark=document.body.classList.contains('dark');localStorage.setItem('theme',dark?'dark':'light');themeBtn.textContent=dark?'☀️ Svijetli način':'🌙 Tamni način';})}
function runEditor(){const html=document.getElementById('htmlCode')?.value||'';const css=document.getElementById('cssCode')?.value||'';const frame=document.getElementById('previewFrame');if(frame){frame.srcdoc=`<!doctype html><html><head><style>${css}</style></head><body>${html}</body></html>`}}
window.addEventListener('DOMContentLoaded',runEditor);
