const subjects=[
 ["Biology","🧬","A/L"],["Chemistry","⚗️","A/L"],["Physics","⚛️","A/L"],["Combined Mathematics","📐","A/L"],["ICT","💻","A/L"],["Engineering Technology","🛠️","A/L"],["Science for Technology","🔬","A/L"],["Bio Systems Technology","🌱","A/L"],["Mathematics","➗","O/L"],["Science","🧪","O/L"],["English","🔤","O/L"],["Tamil","📖","O/L"]
];
const resources=[
 {group:"G.C.E. O/L • General Resources",level:"O/L",files:[
  {title:"Add O/L Notes PDF here",type:"Notes",language:"Tamil",url:"",subject:"General"},
  {title:"Add O/L Past Paper PDF here",type:"Papers",language:"Tamil",url:"",subject:"General"}
 ]},
 {group:"G.C.E. A/L • Biology",level:"A/L",files:[
  {title:"Add Biology Notes PDF here",type:"Notes",language:"Tamil",url:"",subject:"Biology"},
  {title:"Add Biology Past Paper PDF here",type:"Papers",language:"Tamil",url:"",subject:"Biology"},
  {title:"Add Biology Marking Scheme PDF here",type:"Marking Schemes",language:"English",url:"",subject:"Biology"}
 ]},
 {group:"G.C.E. A/L • Engineering Technology",level:"A/L",files:[
  {title:"Add Engineering Technology Resource PDF here",type:"Notes",language:"Tamil",url:"",subject:"Engineering Technology"}
 ]},
 {group:"G.C.E. A/L • ICT",level:"A/L",files:[
  {title:"Add ICT Resource PDF here",type:"Notes",language:"Tamil",url:"",subject:"ICT"}
 ]}
];
const $=s=>document.querySelector(s);let activeFilter="All",activeLevel="All",activeSubject="All";
function drawSubjects(){ $("#subject-grid").innerHTML=subjects.map(([name,icon,level])=>`<button class="subject-tile" data-subject="${name}"><span>${icon}</span><b>${name}</b></button>`).join("");}
function drawResources(){
 const q=$("#search").value.trim().toLowerCase();let total=0;
 const html=resources.map(group=>{
  if(activeLevel!=="All"&&group.level!==activeLevel)return "";
  const matches=group.files.filter(f=>{
   const typeMatch=activeFilter==="All"||f.type===activeFilter;
   const subjectMatch=activeSubject==="All"||f.subject===activeSubject;
   const text=(group.group+" "+f.title+" "+f.type+" "+f.language+" "+f.subject).toLowerCase();
   return typeMatch&&subjectMatch&&text.includes(q);
  });
  if(!matches.length)return "";total+=matches.length;
  return `<details class="resource-group" open><summary><span class="group-icon">📁</span>${group.group}<span class="group-count">${matches.length} files</span></summary>${matches.map(f=>`<div class="resource-row"><span class="file-symbol">📄</span><span class="resource-info"><b>${escapeHTML(f.title)}<span class="tag">${escapeHTML(f.language||"PDF")}</span></b><small>${escapeHTML(f.type)}</small></span>${f.url?`<a class="open-link" href="${safeURL(f.url)}" target="_blank" rel="noopener">Open ↗</a>`:`<span class="open-link" style="opacity:.5">Add PDF link</span>`}</div>`).join("")}</details>`;
 }).join("");
 $("#resource-groups").innerHTML=html;$("#resource-count").textContent=total;$("#empty").hidden=!!total;
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function safeURL(s){try{const u=new URL(s);return ["https:","http:"].includes(u.protocol)?u.href:"#"}catch{return "#"}}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));drawResources();});
$("#subject-grid").addEventListener("click",e=>{const b=e.target.closest("[data-subject]");if(!b)return;activeSubject=activeSubject===b.dataset.subject?"All":b.dataset.subject;$("#library").scrollIntoView({behavior:"smooth"});drawResources();});
document.querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click",()=>{activeLevel=b.dataset.level;drawResources();}));
$("#search").addEventListener("input",drawResources);$("#clear-search").addEventListener("click",()=>{$("#search").value="";drawResources();});
document.querySelectorAll(".lang").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".lang").forEach(x=>x.classList.toggle("active",x===b));document.documentElement.lang=b.dataset.lang;}));
$("#year").textContent=new Date().getFullYear();drawSubjects();drawResources();