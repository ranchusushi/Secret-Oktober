
function easter(y){
  const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,
  g=Math.floor((b-Math.floor((b+8)/25)+1)/3),h=(19*a+b-d-g+15)%30,
  l=(32+2*e+2*Math.floor(c/4)-h-c%4)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;
  return Math.floor(n/31)+"-"+(n%31+1);
}
// Returns [opening hour, closing hour] in 24-hour time, or null if closed
function hoursFor(y,m,d){
  const key=m+"-"+d;
  const thanks=1+(4-new Date(y,10,1).getDay()+7)%7+21;
  if(["1-1","7-4","12-24","12-25","12-31",easter(y),"11-"+thanks].includes(key))return null;
  if(key==="11-"+(thanks-1))return [12,16];
  if(key==="10-31")return [12,17];
  return [12,19];
}
const clock=h=>(h%12||12)+(h<12?" am":" pm");
function updateStatus(){
  if(!document.getElementById("status"))return;
  const t={};
  new Intl.DateTimeFormat("en-US",{timeZone:"America/Chicago",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",hourCycle:"h23"})
    .formatToParts(new Date()).forEach(p=>t[p.type]=Number(p.value));
  const h=hoursFor(t.year,t.month,t.day);
  document.getElementById("status").textContent=
    !h?"Closed today":
    t.hour<h[0]?"Closed now. Opens today at "+clock(h[0]):
    t.hour<h[1]?"Open now until "+clock(h[1]):"Closed for the day";
}
updateStatus();
setInterval(updateStatus,60000);
document.getElementById("day")?.addEventListener("input",e=>{
  const out=document.getElementById("answer");
  if(!e.target.value){out.textContent="";return;}
  const h=hoursFor(...e.target.value.split("-").map(Number));
  out.textContent=h?"We’re open "+clock(h[0])+" to "+clock(h[1])+" that day.":"We’re closed that day.";
});

// Banner and highlighted rows for closures in the next 7 days
const soon=[],nowDay=new Date(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago"}).format(new Date())+"T12:00");
for(let i=0;i<7;i++){
  const d=new Date(nowDay);d.setDate(d.getDate()+i);
  if(!hoursFor(d.getFullYear(),d.getMonth()+1,d.getDate())){
    soon.push(d.toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"}));
    document.querySelector('tr[data-d="'+(d.getMonth()+1)+"-"+d.getDate()+'"]')?.classList.add("soon");
  }
}
const banner=document.getElementById("banner");
if(banner&&soon.length){banner.textContent="Closed "+soon.join(" and ");banner.hidden=false;}
document.querySelectorAll(".genre").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".genre").forEach(x=>x.setAttribute("aria-pressed",x===b));
  const a=document.createElement("a");
  a.href="sms:+15128974803";a.textContent="text the shop";
  document.getElementById("pick").replaceChildren("Looking for "+b.textContent+"? Come in, or ",a," to ask what’s in.");
}));
document.getElementById("bats")?.addEventListener("click",()=>{
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  for(let i=0;i<18;i++){
    const s=document.createElement("span");
    s.className="bat";s.textContent="🦇";s.setAttribute("aria-hidden","true");
    s.style.left=Math.random()*90+"vw";s.style.animationDelay=Math.random()+"s";
    document.body.append(s);setTimeout(()=>s.remove(),4500);
  }
});
