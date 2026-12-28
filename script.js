// Hours and storefront photo come from hours.json and photos.json (edited in Pages CMS)
const get = id => document.getElementById(id);
const central = () => new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago"}).format(new Date());
const clock = h => { const hr = Math.floor(h), min = Math.round((h - hr) * 60);
  return (hr % 12 || 12) + (min ? ":" + String(min).padStart(2,"0") : "") + (hr % 24 < 12 ? " am" : " pm"); };
const nice = d => new Date(d + "T12:00").toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"});
const json = file => fetch(file,{cache:"no-cache"}).then(r => r.json());

if(get("storefront")) json("photos.json").then(p => { if(p.storefront) get("storefront").src = p.storefront; });

json("hours.json").then(data => {
  const special = data.special || [];
  const find = date => special.find(s => String(s.date).slice(0,10) === date);
  const hoursFor = date => { const s = find(date);
    return !s ? [data.open, data.close] : s.closed ? null : [s.open, s.close]; };
  const words = h => h ? clock(h[0]) + " to " + clock(h[1]) : "Closed";
  const today = central();
  if(get("regular")) get("regular").textContent = "Open daily " + words([data.open,data.close]);

  if(get("status")){
    const update = () => {
      const t = new Intl.DateTimeFormat("en-GB",{timeZone:"America/Chicago",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date()).split(":");
      const now = Number(t[0]) + t[1] / 60, h = hoursFor(central());
      get("status").textContent = !h ? "Closed today" : now < h[0] ? "Closed now. Opens today at " + clock(h[0]) :
        now < h[1] ? "Open now until " + clock(h[1]) : "Closed for the day";
    };
    update(); setInterval(update,60000);
  }

  const week = new Date(today + "T12:00"); week.setDate(week.getDate() + 6);
  const upcoming = special.map(s => String(s.date).slice(0,10)).filter(d => d >= today).sort();
  const soon = [];
  upcoming.forEach(date => {
    const near = new Date(date + "T12:00") <= week;
    if(near) soon.push(nice(date) + ": " + words(hoursFor(date)));
    if(get("holidays")){
      const row = get("holidays").insertRow();
      row.insertCell().textContent = nice(date) + " · " + (find(date).name || "");
      row.insertCell().textContent = words(hoursFor(date));
      if(near) row.className = "soon";
    }
  });
  if(get("banner") && soon.length){ get("banner").textContent = "Holiday hours · " + soon.join(" · "); get("banner").hidden = false; }
  get("day")?.addEventListener("input", e => {
    get("answer").textContent = !e.target.value ? "" : hoursFor(e.target.value) ?
      "We’re open " + words(hoursFor(e.target.value)) + " that day." : "We’re closed that day.";
  });
});

document.getElementById("bats")?.addEventListener("click",()=>{
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  for(let i=0;i<18;i++){
    const s=document.createElement("span");
    s.className="bat";s.textContent="🦇";s.setAttribute("aria-hidden","true");
    s.style.left=Math.random()*90+"vw";s.style.animationDelay=Math.random()+"s";
    document.body.append(s);setTimeout(()=>s.remove(),4500);
  }
});
