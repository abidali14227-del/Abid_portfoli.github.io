const d=document.getElementById("d");
document.querySelectorAll(".shot").forEach(s=>s.onclick=()=>{d.firstChild.src=s.firstChild.src;d.showModal()});d.onclick=()=>d.close();
const c=document.getElementById("copy");c.onclick=()=>navigator.clipboard.writeText("abidali14227@gmail.com").then(()=>c.textContent="Email copied",()=>c.textContent="Select the address below");
