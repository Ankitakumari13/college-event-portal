(function(){
  var START = new Date(2027,1,19,9,0,0); // 19 Feb 2027, 9:00 am
  var EVENTS = [
    {id:1,name:"CodeSprint",cat:"Technical",day:1,time:"10:00 am",venue:"Computer Lab 2",seats:60,desc:"A 3-hour contest of algorithm puzzles for solo coders."},
    {id:2,name:"Hack the Campus",cat:"Technical",day:1,time:"1:00 pm",venue:"Seminar Hall",seats:40,desc:"Teams of four build a working prototype in 6 hours."},
    {id:3,name:"Robo Race",cat:"Technical",day:2,time:"11:00 am",venue:"Central Lawns",seats:24,desc:"Line-following robots race across a timed track."},
    {id:4,name:"Battle of Bands",cat:"Cultural",day:1,time:"5:00 pm",venue:"Main Auditorium",seats:12,desc:"Live music from college bands, judged by alumni artists."},
    {id:5,name:"Nritya",cat:"Cultural",day:2,time:"4:00 pm",venue:"Main Auditorium",seats:30,desc:"Solo and group dance in classical and folk styles."},
    {id:6,name:"Open Mic Night",cat:"Cultural",day:3,time:"6:00 pm",venue:"Amphitheatre",seats:50,desc:"Poetry, stand-up and storytelling. Five minutes each."},
    {id:7,name:"Street Cricket",cat:"Sports",day:2,time:"9:30 am",venue:"Sports Ground",seats:48,desc:"Six-a-side tennis-ball cricket, knockout format."},
    {id:8,name:"Chess Arena",cat:"Sports",day:3,time:"10:00 am",venue:"Library Hall",seats:32,desc:"Rapid chess, seven rounds, Swiss pairing."},
    {id:9,name:"Poster Design",cat:"Cultural",day:3,time:"11:30 am",venue:"Design Studio",seats:36,desc:"Design a festival poster on the spot from a surprise theme."}
  ];
  var GALLERY = [
    {t:"Opening ceremony",e:"🎉",c:"linear-gradient(135deg,#e8435a,#ffb81c)"},
    {t:"Hackathon night",e:"💻",c:"linear-gradient(135deg,#1d1b4b,#0b8f84)"},
    {t:"Battle of Bands",e:"🎸",c:"linear-gradient(135deg,#7b2ff7,#e8435a)"},
    {t:"Dance finals",e:"💃",c:"linear-gradient(135deg,#d6336c,#f08c00)"},
    {t:"Robo Race",e:"🤖",c:"linear-gradient(135deg,#0b8f84,#1c7ed6)"},
    {t:"Food stalls",e:"🍜",c:"linear-gradient(135deg,#f08c00,#c92a2a)"},
    {t:"Chess Arena",e:"♟️",c:"linear-gradient(135deg,#343a40,#5c7cfa)"},
    {t:"Prize distribution",e:"🏆",c:"linear-gradient(135deg,#f59f00,#e8590c)"}
  ];
  var NOTICES = [
    "Registrations close on 15 February at 5:00 pm.",
    "Bring your college ID card. Entry without it is not allowed.",
    "Hack the Campus teams must have exactly four members.",
    "The Battle of Bands sound check starts at 3:00 pm on Day 1."
  ];
  var KEY = "utsav2027-registrations";
  var regs = [], cat = "All", q = "";

  function $(id){return document.getElementById(id)}
  function load(){try{regs = JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){regs=[]}}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(regs))}catch(e){}}
  function taken(id){return regs.filter(function(r){return r.eventId===id}).length}
  function left(ev){return Math.max(0,ev.seats-taken(ev.id))}
  function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}

  /* mobile menu */
  var nav=$("nav"), mb=$("menuBtn");
  mb.addEventListener("click",function(){var o=nav.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
  nav.addEventListener("click",function(e){if(e.target.tagName==="A"){nav.classList.remove("open");mb.setAttribute("aria-expanded","false")}});

  /* announcements rotate */
  var ni=0;
  function showNotice(){$("noticeText").textContent=NOTICES[ni];ni=(ni+1)%NOTICES.length}
  showNotice(); setInterval(showNotice,5000);

  /* countdown */
  function tick(){
    var d=START-new Date(), box=$("countdown");
    box.textContent="";
    if(d<=0){box.appendChild(el("p",null,"The festival is on. See you there!"));return}
    var v=[[Math.floor(d/864e5),"days"],[Math.floor(d%864e5/36e5),"hours"],[Math.floor(d%36e5/6e4),"minutes"],[Math.floor(d%6e4/1e3),"seconds"]];
    v.forEach(function(p){var b=el("div");b.appendChild(el("strong",null,String(p[0]).padStart(2,"0")));b.appendChild(el("span",null,p[1]));box.appendChild(b)});
  }
  tick(); setInterval(tick,1000);

  /* chips */
  var cats=["All","Technical","Cultural","Sports"];
  cats.forEach(function(c){
    var b=el("button","chip",c);b.type="button";b.setAttribute("aria-pressed",c==="All");
    b.addEventListener("click",function(){cat=c;[].forEach.call($("chips").children,function(x){x.setAttribute("aria-pressed",x.textContent===c)});renderEvents()});
    $("chips").appendChild(b);
  });
  $("search").addEventListener("input",function(e){q=e.target.value.trim().toLowerCase();renderEvents()});

  /* event cards */
  function renderEvents(){
    var g=$("eventGrid");g.textContent="";
    var list=EVENTS.filter(function(ev){return (cat==="All"||ev.cat===cat)&&(!q||(ev.name+" "+ev.desc).toLowerCase().indexOf(q)>-1)});
    if(!list.length){g.appendChild(el("div","empty","No events match. Clear the search or pick another category."));return}
    list.forEach(function(ev){
      var c=el("article","ev");c.dataset.cat=ev.cat;
      c.appendChild(el("span","tag",ev.cat));
      c.appendChild(el("h3",null,ev.name));
      c.appendChild(el("p",null,ev.desc));
      c.appendChild(el("div","meta","Day "+ev.day+", "+ev.time+" at "+ev.venue));
      var f=el("div","foot");var l=left(ev);
      f.appendChild(el("span","meta",l?l+" seats left":"Full"));
      var b=el("button","btn",l?"Register":"Full");b.type="button";b.disabled=!l;
      b.addEventListener("click",function(){$("rEvent").value=ev.id;location.hash="register";$("rName").focus({preventScroll:true})});
      f.appendChild(b);c.appendChild(f);g.appendChild(c);
    });
  }

  function renderSchedule(){
    var tb=$("schedBody");tb.textContent="";
    EVENTS.slice().sort(function(a,b){return a.day-b.day||new Date("1/1/2000 "+a.time)-new Date("1/1/2000 "+b.time)}).forEach(function(ev){
      var tr=el("tr");[ "Day "+ev.day, ev.time, ev.name, ev.venue ].forEach(function(t){tr.appendChild(el("td",null,t))});tb.appendChild(tr);
    });
  }

  function renderSelect(){
    var s=$("rEvent"),keep=s.value;s.textContent="";
    var o=el("option",null,"Choose event");o.value="";s.appendChild(o);
    EVENTS.forEach(function(ev){var x=el("option",null,ev.name+" ("+left(ev)+" left)");x.value=ev.id;if(!left(ev))x.disabled=true;s.appendChild(x)});
    s.value=keep;
  }

  function renderStats(){
    $("statEvents").textContent=EVENTS.length;
    $("statSeats").textContent=EVENTS.reduce(function(a,e){return a+left(e)},0);
    $("statReg").textContent=regs.length;
  }

  function renderRegs(){
    var ul=$("regList");ul.textContent="";
    if(!regs.length){ul.appendChild(el("li",null,"No registrations yet. Fill in the form to add one."));$("clearReg").classList.add("hidden");return}
    regs.slice().reverse().forEach(function(r){
      var li=el("li");li.appendChild(el("span",null,r.name+" – "+r.eventName));li.appendChild(el("b",null,r.code));ul.appendChild(li);
    });
    $("clearReg").classList.remove("hidden");
  }
  function refresh(){renderEvents();renderSelect();renderStats();renderRegs()}

  $("clearReg").addEventListener("click",function(){regs=[];save();refresh()});

  /* validation helpers */
  function setErr(id,msg){var p=document.querySelector('.err[data-for="'+id+'"]');if(p)p.textContent=msg||"";var i=$(id);if(i)i.setAttribute("aria-invalid",!!msg);return !msg}
  function emailOk(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)}

  $("regForm").addEventListener("submit",function(e){
    e.preventDefault();
    var name=$("rName").value.trim(),email=$("rEmail").value.trim(),phone=$("rPhone").value.trim(),roll=$("rRoll").value.trim(),year=$("rYear").value,evId=+$("rEvent").value;
    var ok=true;
    ok=setErr("rName",name.length<3?"Enter your full name (at least 3 letters).":"")&&ok;
    ok=setErr("rEmail",emailOk(email)?"":"Enter a valid email, like name@college.edu.")&&ok;
    ok=setErr("rPhone",/^[6-9]\d{9}$/.test(phone)?"":"Enter a 10-digit mobile number starting with 6 to 9.")&&ok;
    ok=setErr("rRoll",roll.length<4?"Enter your roll number.":"")&&ok;
    ok=setErr("rYear",year?"":"Choose your year of study.")&&ok;
    ok=setErr("rEvent",evId?"":"Choose an event.")&&ok;
    ok=setErr("rAgree",$("rAgree").checked?"":"Tick the box to continue.")&&ok;
    var out=$("regOk");out.classList.add("hidden");
    if(!ok)return;
    var ev=EVENTS.filter(function(x){return x.id===evId})[0];
    if(regs.some(function(r){return r.eventId===evId&&r.email.toLowerCase()===email.toLowerCase()})){setErr("rEvent","This email is already registered for "+ev.name+".");return}
    if(!left(ev)){setErr("rEvent",ev.name+" is full. Choose another event.");return}
    var code="UT27-"+String(Date.now()).slice(-5)+"-"+ev.id;
    regs.push({name:name,email:email,eventId:ev.id,eventName:ev.name,code:code});save();
    out.textContent="You are in, "+name.split(" ")[0]+"! "+ev.name+" on Day "+ev.day+" at "+ev.time+". Your code is "+code+".";
    out.classList.remove("hidden");
    $("regForm").reset();refresh();
  });

  $("contactForm").addEventListener("submit",function(e){
    e.preventDefault();
    var n=$("cName").value.trim(),m=$("cEmail").value.trim(),t=$("cMsg").value.trim(),ok=true;
    ok=setErr("cName",n.length<2?"Enter your name.":"")&&ok;
    ok=setErr("cEmail",emailOk(m)?"":"Enter a valid email.")&&ok;
    ok=setErr("cMsg",t.length<10?"Write at least 10 characters so we can help.":"")&&ok;
    var out=$("cOk");out.classList.add("hidden");
    if(!ok)return;
    out.textContent="Thanks, "+n.split(" ")[0]+". We will reply to "+m+" within two days.";
    out.classList.remove("hidden");$("contactForm").reset();
  });

  /* gallery */
  var lb=$("lightbox");
  GALLERY.forEach(function(g){
    var b=el("button");b.type="button";b.style.background=g.c;
    b.appendChild(el("span",null,g.e));b.appendChild(document.createTextNode(g.t));
    b.addEventListener("click",function(){$("lbBig").textContent=g.e;$("lbBig").style.background=g.c;$("lbCap").textContent=g.t;if(lb.showModal)lb.showModal();else lb.setAttribute("open","")});
    $("galGrid").appendChild(b);
  });
  $("lbClose").addEventListener("click",function(){lb.close()});
  lb.addEventListener("click",function(e){if(e.target===lb)lb.close()});

  /* highlight active nav link */
  var links=[].slice.call(document.querySelectorAll("nav a"));
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+en.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"});
    ["home","events","register","gallery","contact"].forEach(function(id){io.observe($(id))});
  }

  load();renderSchedule();refresh();
})();
