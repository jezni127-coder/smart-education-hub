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
const translations={
 en:{
  nav:["Home","Study Levels","Subjects","PDF Library","Updates"], heroEyebrow:"LEARN • GROW • SUCCEED",
  heroTitle:'One Hub.<br><span>Endless Learning.</span>',
  heroLead:"A learning platform for Sri Lankan students and educators — notes, past papers, model papers and study resources in one place.",
  explore:"Explore Resources ↗",browse:"Browse Subjects",stats:["G.C.E. Ordinary Level","G.C.E. Advanced Level","Learning Languages"],
  journey:"YOUR LEARNING JOURNEY",choose:"Choose your study level",chooseDesc:"Start with the resources that match your grade.",
  levelInfo:[["GRADE 10–11","Notes, term papers, model papers and revision materials.","Explore ↗"],["GRADE 12–13","Subject-based learning resources for all study streams.","Explore ↗"],["GRADE 6–9","Useful school resources and general learning materials.","Explore ↗"]],
  find:"FIND YOUR SUBJECT",exploreSubject:"Explore by subject",subjectDesc:"Choose a subject to filter the resource library.",
  smarter:"STUDY SMARTER",library:"Learning resource library",libraryDesc:"Search for notes, past papers, marking schemes and more.",
  search:"Search by title, subject, grade or keyword...",filters:["All Resources","Notes","Past Papers","Model Papers","Marking Schemes","Books"],
  emptyTitle:"No resources found",emptyDesc:"Try another search or choose a different filter.",
  informed:"STAY INFORMED",updates:"Education updates",updatesDesc:"Follow our official channel for announcements, exam updates and newly added study materials.",
  follow:"Follow WhatsApp Channel ↗",join:"Join Channel ↗",learn:"LEARN · THINK · PRACTICE · SUCCEED",notes:"Notes & Papers",daily:"Learn every day",
  groupCount:"files",addLink:"Add PDF link",open:"Open ↗",footer:"Learn • Grow • Succeed"
 },
 ta:{
  nav:["முகப்பு","கல்வி நிலைகள்","பாடங்கள்","PDF நூலகம்","அறிவிப்புகள்"], heroEyebrow:"கற்போம் • வளர்வோம் • வெல்வோம்",
  heroTitle:'ஒரே தளம்.<br><span>அளவற்ற கற்றல்.</span>',
  heroLead:"இலங்கை மாணவர்கள் மற்றும் ஆசிரியர்களுக்கான கல்வித் தளம் — குறிப்புகள், கடந்தகால வினாத்தாள்கள், மாதிரி வினாத்தாள்கள் மற்றும் கற்றல் வளங்கள் அனைத்தும் ஒரே இடத்தில்.",
  explore:"கல்வி வளங்களைப் பாருங்கள் ↗",browse:"பாடங்களைப் பாருங்கள்",stats:["க.பொ.த. சாதாரண தரம்","க.பொ.த. உயர்தரப் பரீட்சை","கற்றல் மொழிகள்"],
  journey:"உங்கள் கல்விப் பயணம்",choose:"உங்கள் கல்வி நிலையைத் தேர்ந்தெடுக்கவும்",chooseDesc:"உங்கள் தரத்திற்குப் பொருத்தமான கல்வி வளங்களைத் தொடங்குங்கள்.",
  levelInfo:[["தரம் 10–11","குறிப்புகள், தவணைப் பரீட்சை வினாத்தாள்கள், மாதிரி வினாத்தாள்கள் மற்றும் மீட்டல் பயிற்சிகள்.","பார்க்க ↗"],["தரம் 12–13","அனைத்துப் பிரிவுகளுக்குமான பாட அடிப்படையிலான கல்வி வளங்கள்.","பார்க்க ↗"],["தரம் 6–9","பாடசாலை மாணவர்களுக்கான பயனுள்ள கல்வி வளங்கள்.","பார்க்க ↗"]],
  find:"உங்கள் பாடத்தைத் தேடுங்கள்",exploreSubject:"பாட அடிப்படையில் தேடுங்கள்",subjectDesc:"கல்வி வளங்களை வடிகட்ட ஒரு பாடத்தைத் தேர்ந்தெடுக்கவும்.",
  smarter:"சிறப்பாகக் கற்போம்",library:"கல்வி வள நூலகம்",libraryDesc:"குறிப்புகள், கடந்தகால வினாத்தாள்கள், மதிப்பீட்டுத் திட்டங்கள் மற்றும் பலவற்றைத் தேடுங்கள்.",
  search:"தலைப்பு, பாடம், தரம் அல்லது முக்கியச் சொல்லால் தேடுங்கள்...",filters:["அனைத்து வளங்கள்","குறிப்புகள்","கடந்தகால வினாத்தாள்கள்","மாதிரி வினாத்தாள்கள்","மதிப்பீட்டுத் திட்டங்கள்","புத்தகங்கள்"],
  emptyTitle:"கல்வி வளங்கள் எதுவும் கிடைக்கவில்லை",emptyDesc:"வேறு சொல்லால் தேடவும் அல்லது வேறு வடிகட்டியைத் தேர்ந்தெடுக்கவும்.",
  informed:"புதிய தகவல்களை அறியுங்கள்",updates:"கல்வி அறிவிப்புகள்",updatesDesc:"அறிவிப்புகள், பரீட்சைத் தகவல்கள் மற்றும் புதிய கல்வி வளங்களைப் பெற எமது உத்தியோகபூர்வ WhatsApp Channel-ஐப் பின்தொடருங்கள்.",
  follow:"WhatsApp Channel-ஐப் பின்தொடருங்கள் ↗",join:"Channel-இல் இணையுங்கள் ↗",learn:"கற்போம் · சிந்திப்போம் · பயிற்சி செய்வோம் · வெல்வோம்",notes:"குறிப்புகள் மற்றும் வினாத்தாள்கள்",daily:"தினமும் கற்போம்",
  groupCount:"கோப்புகள்",addLink:"PDF இணைப்பைச் சேர்க்கவும்",open:"திறக்க ↗",footer:"கற்போம் • வளர்வோம் • வெல்வோம்"
 },
 si:{
  nav:["මුල් පිටුව","අධ්‍යයන මට්ටම්","විෂයයන්","PDF පුස්තකාලය","නිවේදන"], heroEyebrow:"ඉගෙන ගනිමු • වර්ධනය වෙමු • ජයගනිමු",
  heroTitle:'එකම මධ්‍යස්ථානය.<br><span>අසීමිත ඉගෙනීම.</span>',
  heroLead:"ශ්‍රී ලාංකික සිසුන් සහ ගුරුවරුන් සඳහා අධ්‍යාපන වේදිකාවක් — සටහන්, පසුගිය ප්‍රශ්න පත්‍ර, ආදර්ශ ප්‍රශ්න පත්‍ර සහ අධ්‍යයන සම්පත් එකම තැනක.",
  explore:"අධ්‍යාපන සම්පත් බලන්න ↗",browse:"විෂයයන් බලන්න",stats:["සාමාන්‍ය පෙළ","උසස් පෙළ","ඉගෙනුම් භාෂා"],
  journey:"ඔබේ අධ්‍යාපන ගමන",choose:"ඔබේ අධ්‍යයන මට්ටම තෝරන්න",chooseDesc:"ඔබේ ශ්‍රේණියට ගැළපෙන සම්පත් සමඟ ආරම්භ කරන්න.",
  levelInfo:[["10–11 ශ්‍රේණි","සටහන්, වාර විභාග ප්‍රශ්න පත්‍ර, ආදර්ශ ප්‍රශ්න පත්‍ර සහ පුනරීක්ෂණ ද්‍රව්‍ය.","බලන්න ↗"],["12–13 ශ්‍රේණි","සියලුම අධ්‍යයන විෂය ධාරා සඳහා විෂය පදනම් කරගත් සම්පත්.","බලන්න ↗"],["6–9 ශ්‍රේණි","පාසල් සිසුන් සඳහා ප්‍රයෝජනවත් අධ්‍යාපන සම්පත්.","බලන්න ↗"]],
  find:"ඔබේ විෂයය සොයන්න",exploreSubject:"විෂය අනුව සොයන්න",subjectDesc:"සම්පත් පෙරීමට විෂයයක් තෝරන්න.",
  smarter:"වඩාත් දක්ෂ ලෙස ඉගෙන ගනිමු",library:"අධ්‍යාපන සම්පත් පුස්තකාලය",libraryDesc:"සටහන්, පසුගිය ප්‍රශ්න පත්‍ර, ලකුණු දීමේ ක්‍රම සහ තවත් දේ සොයන්න.",
  search:"මාතෘකාව, විෂයය, ශ්‍රේණිය හෝ මූල පදය අනුව සොයන්න...",filters:["සියලු සම්පත්","සටහන්","පසුගිය ප්‍රශ්න පත්‍ර","ආදර්ශ ප්‍රශ්න පත්‍ර","ලකුණු දීමේ ක්‍රම","පොත්"],
  emptyTitle:"සම්පත් හමු නොවීය",emptyDesc:"වෙනත් සෙවුමක් උත්සාහ කරන්න හෝ වෙනත් පෙරහනක් තෝරන්න.",
  informed:"දැනුවත්ව සිටින්න",updates:"අධ්‍යාපන නිවේදන",updatesDesc:"නිවේදන, විභාග යාවත්කාලීන සහ අලුතින් එක් කළ අධ්‍යයන ද්‍රව්‍ය සඳහා අපගේ නිල WhatsApp නාලිකාව අනුගමනය කරන්න.",
  follow:"WhatsApp නාලිකාව අනුගමනය කරන්න ↗",join:"නාලිකාවට එක්වන්න ↗",learn:"ඉගෙන ගනිමු · සිතමු · පුහුණු වෙමු · ජයගනිමු",notes:"සටහන් සහ ප්‍රශ්න පත්‍ර",daily:"දිනපතා ඉගෙන ගනිමු",
  groupCount:"ගොනු",addLink:"PDF සබැඳිය එක් කරන්න",open:"විවෘත කරන්න ↗",footer:"ඉගෙන ගනිමු • වර්ධනය වෙමු • ජයගනිමු"
 }};
const subjectNames={
 ta:{"Biology":"ජීව විද්‍යාව","Chemistry":"රසායන විද්‍යාව","Physics":"භෞතික විද්‍යාව","Combined Mathematics":"සංයුක්ත ගණිතය","Engineering Technology":"ඉංජිනේරු තාක්ෂණවේදය","Science for Technology":"තාක්ෂණවේදය සඳහා විද්‍යාව","Bio Systems Technology":"ජෛව පද්ධති තාක්ෂණවේදය","Mathematics":"ගණිතය","Science":"විද්‍යාව","English":"ඉංග්‍රීසි","Tamil":"දෙමළ"},
 si:{"Biology":"ජීව විද්‍යාව","Chemistry":"රසායන විද්‍යාව","Physics":"භෞතික විද්‍යාව","Combined Mathematics":"සංයුක්ත ගණිතය","Engineering Technology":"ඉංජිනේරු තාක්ෂණවේදය","Science for Technology":"තාක්ෂණවේදය සඳහා විද්‍යාව","Bio Systems Technology":"ජෛව පද්ධති තාක්ෂණවේදය","Mathematics":"ගණිතය","Science":"විද්‍යාව","English":"ඉංග්‍රීසි","Tamil":"දෙමළ"}
};
const typeNames={ta:{"Notes":"குறிப்புகள்","Papers":"வினாத்தாள்கள்","Model Papers":"மாதிரி வினாத்தாள்கள்","Marking Schemes":"மதிப்பீட்டுத் திட்டங்கள்","Books":"புத்தகங்கள்","All":"அனைத்தும்"},si:{"Notes":"සටහන්","Papers":"ප්‍රශ්න පත්‍ර","Model Papers":"ආදර්ශ ප්‍රශ්න පත්‍ර","Marking Schemes":"ලකුණු දීමේ ක්‍රම","Books":"පොත්","All":"සියල්ල"}};
const $=s=>document.querySelector(s);let activeFilter="All",activeLevel="All",activeSubject="All",currentLang="en";
function t(k){return translations[currentLang][k]||translations.en[k]||k}
function drawSubjects(){ $("#subject-grid").innerHTML=subjects.map(([name,icon])=>`<button class="subject-tile" data-subject="${name}"><span>${icon}</span><b>${(subjectNames[currentLang]||{})[name]||name}</b></button>`).join("");}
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
  const groupName=group.group.replace("G.C.E. O/L • General Resources",currentLang==="ta"?"க.பொ.த. சாதாரண தரம் • பொதுவான வளங்கள்":currentLang==="si"?"සාමාන්‍ය පෙළ • පොදු සම්පත්":"G.C.E. O/L • General Resources").replace("G.C.E. A/L","க.பொ.த. உயர்தரம்");
  return `<details class="resource-group" open><summary><span class="group-icon">📁</span>${groupName}<span class="group-count">${matches.length} ${t("groupCount")}</span></summary>${matches.map(f=>`<div class="resource-row"><span class="file-symbol">📄</span><span class="resource-info"><b>${escapeHTML(f.title)}<span class="tag">${escapeHTML(f.language||"PDF")}</span></b><small>${escapeHTML((typeNames[currentLang]||{})[f.type]||f.type)}</small></span>${f.url?`<a class="open-link" href="${safeURL(f.url)}" target="_blank" rel="noopener">${t("open")}</a>`:`<span class="open-link" style="opacity:.5">${t("addLink")}</span>`}</div>`).join("")}</details>`;
 }).join("");
 $("#resource-groups").innerHTML=html;$("#resource-count").textContent=total;$("#empty").hidden=!!total;
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function safeURL(s){try{const u=new URL(s);return ["https:","http:"].includes(u.protocol)?u.href:"#"}catch{return "#"}}
function applyLanguage(lang){
 currentLang=translations[lang]?lang:"en";document.documentElement.lang=currentLang;
 const d=translations[currentLang];
 document.querySelectorAll(".lang").forEach(x=>x.classList.toggle("active",x.dataset.lang===currentLang));
 const nav=document.querySelectorAll(".nav-link");d.nav.forEach((v,i)=>{if(nav[i])nav[i].textContent=v;});
 $(".eyebrow").textContent=d.heroEyebrow;
 $(".hero-copy h1").innerHTML=d.heroTitle;$(".hero-copy .lead").textContent=d.heroLead;
 const heroBtns=document.querySelectorAll(".hero-buttons a");heroBtns[0].textContent=d.explore;heroBtns[1].textContent=d.browse;
 document.querySelectorAll(".hero-stats small").forEach((e,i)=>e.textContent=d.stats[i]);
 const heroEyebrows=document.querySelectorAll(".section-heading");
 const ey=document.querySelectorAll(".hero-copy .eyebrow");if(ey[0])ey[0].textContent=d.heroEyebrow;
 const sections=document.querySelectorAll("main .section");
 if(sections[0]){sections[0].querySelector(".eyebrow").textContent=d.journey;sections[0].querySelector("h2").textContent=d.choose;sections[0].querySelector(".section-heading p").textContent=d.chooseDesc;}
 if(sections[1]){sections[1].querySelector(".eyebrow").textContent=d.find;sections[1].querySelector("h2").textContent=d.exploreSubject;sections[1].querySelector(".section-heading p").textContent=d.subjectDesc;}
 if(sections[2]){sections[2].querySelector(".eyebrow").textContent=d.smarter;sections[2].querySelector("h2").textContent=d.library;sections[2].querySelector(".section-heading p").textContent=d.libraryDesc;}
 document.querySelectorAll(".level-card").forEach((card,i)=>{const a=d.levelInfo[i];if(!a)return;card.querySelector("small").textContent=a[0];card.querySelector("p").textContent=a[1];card.querySelector("b").textContent=a[2];});
 document.querySelector(".hero-card strong").innerHTML=currentLang==="en"?"SMART<br>LEARNING":currentLang==="ta"?"சிறந்த<br>கற்றல்":"சிறந்த<br>ඉගෙනීම";
 document.querySelector(".hero-card span").textContent=d.learn;
 document.querySelector(".note-a").textContent="📚 "+d.notes;document.querySelector(".note-b").textContent="✦ "+d.daily;
 $("#search").placeholder=d.search;
 document.querySelectorAll(".filter").forEach((b,i)=>{b.textContent=d.filters[i]||b.textContent;});
 $("#empty h3").textContent=d.emptyTitle;$("#empty p").textContent=d.emptyDesc;
 const news=document.querySelector(".news-panel");news.querySelector(".eyebrow").textContent=d.informed;news.querySelector("h2").textContent=d.updates;news.querySelector("p").textContent=d.updatesDesc;news.querySelector("a").textContent=d.follow;
 document.querySelector(".header-actions .button").textContent=d.join;
 document.querySelector(".footer-row p").textContent=d.footer;
 drawSubjects();drawResources();
}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));drawResources();});
$("#subject-grid").addEventListener("click",e=>{const b=e.target.closest("[data-subject]");if(!b)return;activeSubject=activeSubject===b.dataset.subject?"All":b.dataset.subject;$("#library").scrollIntoView({behavior:"smooth"});drawResources();});
document.querySelectorAll("[data-level]").forEach(b=>b.addEventListener("click",()=>{activeLevel=b.dataset.level;drawResources();}));
$("#search").addEventListener("input",drawResources);$("#clear-search").addEventListener("click",()=>{$("#search").value="";drawResources();});
document.querySelectorAll(".lang").forEach(b=>b.addEventListener("click",()=>applyLanguage(b.dataset.lang)));
$("#year").textContent=new Date().getFullYear();applyLanguage("en");
