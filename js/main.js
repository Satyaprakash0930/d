var IMG={
 "arch": "assets/images/arch.webp",
 "brick": "assets/images/brick.webp",
 "fire": "assets/images/fire.webp",
 "climb": "assets/images/climb.webp",
 "pot": "assets/images/pot.webp",
 "lake": "assets/images/lake.webp",
 "agil": "assets/images/agil.webp",
 "tod": "assets/images/tod.webp",
 "shoot": "assets/images/shoot.webp",
 "shoot2": "assets/images/shoot2.webp",
 "foot": "assets/images/foot.webp",
 "full": "assets/images/full.webp"
};
var WHATSAPP="917039715727";
var $=function(i){return document.getElementById(i)};
var WY=["Government Certified Coaches & Trainers","Safe & Child-Friendly Environment","Structured & Age-Appropriate Programs","Customized Activities for Schools & Housing Societies","Professional Event Management","Focus on Fitness, Confidence & Discipline","Fun Learning Through Play"];
var PR=["Multi sports coaching","Physical literacy program","Self defence training","Adventure activities","Leadership and team building","Fire safety and first aid awareness","Yoga and fitness","Sports day planning and management","Summer & holiday camps","Weekend activities program","Fitness challenges"];
var AC=[["Schools","shoot","Instructor aiming an air rifle at an indoor shooting range",["Archery","Rifle shooting","Self defence","Lathi Kathi","Football","Cricket","Basketball","Athletics","Kho-Kho","Kabaddi","Basic & advanced first aid"]],
["Housing Societies","foot","Group of boys and coaches posing on a football ground at night",["Rifle shooting","Archery","Fitness & fun games","Physical literacy","Self-defence","Team building activities"]],
["Summer & Holiday Camps","climb","Young climber on a rope commando net",["Zipline (where suitable)","Commando net","Rope bridge","Ladder crossing","Knot tying","Tent pitching","Jungle cooking","Treasure hunt","Yoga","Meditation","Lathi Kathi","Rifle shooting (only with safe equipment and proper supervision)","Archery"]]];
var BN=["Improves Physical Fitness","Enhances Focus & Coordination","Builds Confidence & Self-Esteem","Develops Teamwork & Leadership","Encourages Safety Awareness","Promotes Healthy Lifestyle Habits","Creates Discipline & Sportsmanship","Practical Life Skills"];
var GL=[["fire","Children’s hands forming shapes around a glowing fire",""],["lake","Instructor in a life jacket standing by a lake",""],["agil","Agility ladder, hoops and cones laid out for a training drill",""],["tod","Young children standing on cones on an artificial turf play area",""],["pot","Pot of food cooking over a wood fire on bricks",""],["shoot2","Instructor preparing an air rifle at a shooting bench",""]];
var IC="M12 3l8 4v5c0 4.5-3.5 8-8 9-4.5-1-8-4.5-8-9V7z";
$("wy").innerHTML=WY.map(function(w){return '<div class="card rv"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="'+IC+'"/></svg><h3>'+w+'</h3></div>'}).join("");
$("bn").innerHTML=BN.map(function(w){return '<div class="card rv"><h3>'+w+'</h3></div>'}).join("");
$("pr").innerHTML=PR.map(function(p,i){return '<li><b>'+(i<9?"0":"")+(i+1)+'</b><span>'+p+'</span></li>'}).join("");
$("ac").innerHTML='<div class="tabs" role="tablist" aria-label="Where we train">'+AC.map(function(a,i){return '<button type="button" role="tab" id="tb'+i+'" aria-controls="pn'+i+'" aria-selected="'+(i==0)+'" tabindex="'+(i?-1:0)+'">'+a[0]+'</button>'}).join("")+'</div>'+AC.map(function(a,i){return '<div class="pn" role="tabpanel" id="pn'+i+'" aria-labelledby="tb'+i+'"'+(i?' hidden':'')+'><div class="ph"><img data-i="'+a[1]+'" alt="'+a[2]+'" loading="lazy" width="500" height="375"></div><ul>'+a[3].map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul></div>'}).join("");
var tbs=[].slice.call(document.querySelectorAll("#ac [role=tab]"));
function pick(i){tbs.forEach(function(b,k){b.setAttribute("aria-selected",k==i);b.tabIndex=k==i?0:-1;$("pn"+k).hidden=k!=i});tbs[i].focus()}
tbs.forEach(function(b,i){b.onclick=function(){pick(i)};b.onkeydown=function(e){var d=e.key=="ArrowRight"?1:e.key=="ArrowLeft"?-1:0;if(d){e.preventDefault();pick((i+d+tbs.length)%tbs.length)}}});
$("gl").innerHTML=GL.map(function(g){return '<button type="button" class="'+g[2]+'" data-i2="'+g[0]+'" aria-label="Enlarge photo: '+g[1]+'"><img data-i="'+g[0]+'" alt="'+g[1]+'" loading="lazy"></button>'}).join("");
PR.forEach(function(p){var o=document.createElement("option");o.value=o.textContent=p;$("g").appendChild(o)});
document.querySelectorAll("img[data-i]").forEach(function(im){im.src=IMG[im.dataset.i]});
$("gl").onclick=function(e){var b=e.target.closest("button");if(!b)return;var im=b.querySelector("img");$("li").src=im.src;$("li").alt=im.alt;$("lb").showModal()};
$("lc").onclick=function(){$("lb").close()};$("lb").onclick=function(e){if(e.target===$("lb"))$("lb").close()};
$("yr").textContent=new Date().getFullYear();
var hd=$("hd"),mb=$("mb"),mn=$("menu");
function sc(){hd.classList.toggle("s",scrollY>40)}addEventListener("scroll",sc,{passive:true});sc();
mb.onclick=function(){var o=mn.classList.toggle("o");mb.setAttribute("aria-expanded",o);mb.textContent=o?"CLOSE":"MENU"};
mn.onclick=function(e){if(e.target.tagName==="A"){mn.classList.remove("o");mb.textContent="MENU";mb.setAttribute("aria-expanded","false")}};
var links=[].slice.call(mn.querySelectorAll('a[href^="#"]:not(.btn)'));
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(l){l.classList.toggle("a",l.getAttribute("href")==="#"+e.target.id)})})},{rootMargin:"-40% 0px -55% 0px"});
["home","about","programs","activities","gallery","contact"].forEach(function(i){io.observe($(i))});
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll(".rv").forEach(function(el){ro.observe(el)});
var ck=$("ck");
function get(){try{return localStorage.getItem("kz_cookie")}catch(x){return null}}
function set(v){try{localStorage.setItem("kz_cookie",v)}catch(x){}ck.style.display="none"}
if(!get())ck.style.display="block";
$("aa").onclick=function(){set("all")};$("rj").onclick=function(){set("essential")};
$("mp").onclick=function(){var m=$("cm");if(m.hidden){m.hidden=false;$("mp").textContent="Save Preferences"}else{set($("ca").checked?"all":"essential")}};
$("cs").onclick=function(){ck.style.display="block"};
var rules={n:[/\S{2,}/,"Enter your full name.","en"],p:[/^[+\d][\d\s\-]{7,14}$/,"Enter a valid phone number.","ep"],e:[/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,"Enter a valid email address.","ee"],g:[/.+/,"Select a program.","eg"],m:[/\S{3,}/,"Enter a short message.","em"]};
$("f").onsubmit=function(ev){ev.preventDefault();var ok=true,st=$("st");st.style.display="none";
for(var k in rules){var el=$(k),r=rules[k],bad=!r[0].test(el.value.trim());el.setAttribute("aria-invalid",bad);$(r[2]).textContent=bad?r[1]:"";if(bad)ok=false}
if(!ok||$("web").value)return;
var t="Enquiry from "+$("n").value.trim()+"\nPhone: "+$("p").value.trim()+"\nEmail: "+$("e").value.trim()+"\nProgram: "+$("g").value+"\n"+$("m").value.trim();
var w=window.open("https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(t),"_blank");if(w)w.opener=null;
st.style.display="block";
st.textContent=w?"WhatsApp has opened with your enquiry. Send the message there to complete it.":"Your browser blocked WhatsApp from opening. Please allow pop-ups, or call or email us using the details on this page."};
