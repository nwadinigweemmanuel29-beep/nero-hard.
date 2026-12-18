const grid=document.querySelector("#quotes"),filters=document.querySelector("#filters");
document.querySelector("#year").textContent=new Date().getFullYear();
function safe(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
async function load(category="all"){
  grid.textContent="Loading…";
  try{
    const r=await fetch("/api/quotes?category="+encodeURIComponent(category));
    if(!r.ok)throw Error();
    const d=await r.json();
    grid.innerHTML=d.quotes.map(q=>'<article class="quote"><p>“'+safe(q.text)+'”</p><small>'+safe(q.source)+'</small></article>').join("")||"No quotes yet.";
  }catch{grid.textContent="Could not load quotes. Refresh to try again."}
}
async function featureVerse(){
  try{
    const r=await fetch("/api/quotes?category=faith");
    if(!r.ok)throw Error();
    const data=await r.json();
    if(!data.quotes.length)return;
    const verse=data.quotes[Math.floor(Math.random()*data.quotes.length)];
    const section=document.querySelector("#faith");
    const block=section.querySelector("blockquote");
    const reference=section.querySelector("blockquote + small");
    if(block)block.textContent="“"+verse.text+"”";
    if(reference)reference.textContent=verse.source.toUpperCase();
  }catch{/* Keep the built-in verse visible if the API is unavailable. */}
}
filters.addEventListener("click",e=>{
  const b=e.target.closest("button[data-cat]");
  if(!b)return;
  filters.querySelectorAll("button").forEach(x=>x.classList.remove("active"));
  b.classList.add("active");
  load(b.dataset.cat);
});
document.querySelector("#menu").addEventListener("click",()=>document.querySelector("#nav").classList.toggle("open"));
document.querySelector("#nav").addEventListener("click",e=>{if(e.target.closest("a"))document.querySelector("#nav").classList.remove("open")});
load();
featureVerse();
