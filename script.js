/* ===================== EDIT HERE ===================== */
var CONFIG = {
  portrait: "images/work-13.jpg",
  streamUrl: "",              // paste a YouTube/Facebook live link when you go live; empty when off air
  phones: ["+251911948559", "+251900806141"],
  email: "",                  // e.g. "hello@yourdomain.com" (shown only if filled)
  telegram: "DOMINIONTR",
  instagram: "https://www.instagram.com/sadorpicture/",
  tiktok: "https://www.tiktok.com/@moment.live.stream?_r=1&_t=ZS-9CIguRiWWwR"
};
// Gallery photos are stored in images/.
var WORKS = [
  {src:"images/work-01.jpg", title:"Garden wedding"},
  {src:"images/work-02.jpg", title:"Wedding portrait"},
  {src:"images/work-03.jpg", title:"Bride with bouquet"},
  {src:"images/work-04.jpg", title:"Groom portrait"},
  {src:"images/work-05.jpg", title:"Wedding couple"},
  {src:"images/work-06.jpg", title:"Bride by the water"},
  {src:"images/work-07.jpg", title:"Newlyweds in the garden"},
  {src:"images/work-08.jpg", title:"Wedding couple portrait"},
  {type:"video", href:"https://www.youtube.com/live/dznLu6eKWlI?si=2PmoYxkIl6nZLrGN", poster:"https://img.youtube.com/vi/dznLu6eKWlI/hqdefault.jpg", title:"Watch our live stream"},
  {src:"images/work-09.jpg", title:"Graduation celebration"},
  {src:"images/work-10.jpg", title:"Graduation portrait"},
  {src:"images/work-11.jpg", title:"Celebration with friends"},
  {src:"images/work-12.jpg", title:"Graduating class"},
  {src:"images/work-13.jpg", title:"Friends at the celebration"},
  {src:"images/work-14.jpg", title:"Celebration dance"},
  {src:"images/work-15.jpg", title:"Graduating class portrait"},
  {src:"images/work-16.jpg", title:"Friends together"},
  {src:"images/work-17.jpg", title:"Graduation portrait"},
  {src:"images/work-18.jpg", title:"Celebration portrait"}
];
var MOMENTS = [
  {when:"Date to be announced", title:"Wedding ceremony", note:"Addis Ababa"},
  {when:"Date to be announced", title:"Sunday church service", note:"Weekly broadcast"},
  {when:"Date to be announced", title:"Concert night", note:"Multi-camera stream"}
];
/* ===================================================== */

function el(tag, cls, txt){var e=document.createElement(tag); if(cls) e.className=cls; if(txt) e.textContent=txt; return e;}
function toEmbed(u){
  var m=u.match(/(?:youtu\.be\/|v=|\/live\/|\/embed\/)([\w-]{11})/);
  return m ? "https://www.youtube.com/embed/"+m[1]+"?autoplay=1&rel=0" : u;
}
// header
var hd=document.getElementById("hd");
function onScroll(){hd.classList.toggle("solid", scrollY>40);} onScroll(); addEventListener("scroll", onScroll, {passive:true});
// portrait
if(CONFIG.portrait){var p=document.getElementById("portrait"); p.textContent=""; var im=el("img"); im.src=CONFIG.portrait; im.alt="Graduating students celebrating together"; p.appendChild(im);}
// gallery
var grid=document.getElementById("grid"), lb=document.getElementById("lb"), lbc=document.getElementById("lbc");
WORKS.forEach(function(w){
  var isVideo=w.type==="video";
  var t=el(isVideo?"a":"div","tile has"+(isVideo?" video-tile":"")); t.dataset.type=isVideo?"video":"photo";
  if(isVideo){
    t.href=w.href; t.target="_blank"; t.rel="noopener noreferrer";
    var poster=el("img"); poster.src=w.poster; poster.alt=w.title; poster.loading="lazy";
    t.appendChild(poster); t.appendChild(el("span","play-icon"));
    t.setAttribute("aria-label",w.title+" (opens YouTube in a new tab)");
  } else if(w.src){
    var m=el("img"); m.src=w.src; m.alt=w.title; m.loading="lazy";
    t.appendChild(m);
    t.tabIndex=0; t.setAttribute("role","button");
    var open=function(){lbc.textContent=""; var b=el("img"); b.src=w.src; b.alt=w.title; lbc.appendChild(b); lb.classList.add("on");};
    t.onclick=open; t.onkeydown=function(e){if(e.key==="Enter") open();};
  } else {
    t.appendChild(el("div","ph",w.title+" – add a photo"));
  }
  var c=el("div","cap"); c.appendChild(el("span","",w.title)); c.appendChild(el("span","",isVideo?"YouTube":"Photo")); t.appendChild(c);
  grid.appendChild(t);
});
function closeLb(){lb.classList.remove("on"); lbc.textContent="";}
document.getElementById("lbx").onclick=closeLb; lb.onclick=function(e){if(e.target===lb) closeLb();}; addEventListener("keydown",function(e){if(e.key==="Escape") closeLb();});
document.querySelectorAll(".filters button").forEach(function(b){
  b.onclick=function(){
    document.querySelectorAll(".filters button").forEach(function(x){x.setAttribute("aria-pressed", x===b);});
    grid.querySelectorAll(".tile").forEach(function(t){t.hidden = b.dataset.f!=="all" && t.dataset.type!==b.dataset.f;});
  };
});
// live
var url=new URLSearchParams(location.search).get("stream")||CONFIG.streamUrl;
if(url){
  var pl=document.getElementById("player"), f=el("iframe");
  f.src=toEmbed(url); f.allow="autoplay; fullscreen; picture-in-picture"; f.allowFullscreen=true; f.title="Live stream";
  pl.appendChild(f); document.getElementById("offScreen").remove(); pl.classList.add("is-live"); document.getElementById("airText").textContent="Live now";
}
var mb=document.getElementById("moments");
MOMENTS.forEach(function(m){var d=el("div","moment"); d.appendChild(el("time","",m.when)); d.appendChild(el("div","",m.title)); d.appendChild(el("small","",m.note)); mb.appendChild(d);});
// contact ways
var ways=document.getElementById("ways");
function way(label, hint, href){var a=el("a"); a.href=href; if(href.indexOf("http")===0){a.target="_blank"; a.rel="noopener";} a.appendChild(el("b","",label)); a.lastChild.style.fontWeight="400"; a.appendChild(el("span","",hint)); ways.appendChild(a);}
way("Telegram","@"+CONFIG.telegram,"https://t.me/"+CONFIG.telegram);
CONFIG.phones.forEach(function(phone){way("Call us",phone,"tel:"+phone.replace(/\s/g,""));});
if(CONFIG.email) way("Email us",CONFIG.email,"mailto:"+CONFIG.email);
way("Instagram","Follow us",CONFIG.instagram);
way("TikTok","Follow us",CONFIG.tiktok);
// form -> Telegram, or email if you set one
document.getElementById("form").addEventListener("submit",function(e){
  e.preventDefault();
  var d=new FormData(e.target), st=document.getElementById("status");
  var msg="Hello Moment Live Streaming, I am "+d.get("name")+" ("+d.get("contact")+"). I need: "+d.get("service")+". "+d.get("message");
  if(CONFIG.email){ location.href="mailto:"+CONFIG.email+"?subject="+encodeURIComponent("Enquiry: "+d.get("service"))+"&body="+encodeURIComponent(msg); st.textContent="Your email app is opening."; }
  else { window.open("https://t.me/"+CONFIG.telegram+"?text="+encodeURIComponent(msg),"_blank","noopener"); if(navigator.clipboard){navigator.clipboard.writeText(msg).catch(function(){});} st.textContent="Telegram is opening. Your message is copied, so you can paste it if it does not appear."; }
  e.target.reset();
});
