// Fills the pages from the .json files that are edited in Pages CMS
const today = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago"}).format(new Date());
const $ = id => document.getElementById(id);
const el = (tag,text,cls) => { const x = document.createElement(tag); if(text) x.textContent = text; if(cls) x.className = cls; return x; };
const load = file => fetch(file,{cache:"no-cache"}).then(r => r.json()).catch(() => []);
const day = d => String(d || "").slice(0,10);
function picture(src,alt){ const i = el("img"); i.src = src; i.alt = alt; return i; }
if($("items")) load("arrivals.json").then(list => {
  const box = $("items"), limit = Number(box.dataset.limit) || 0;
  let rows = list.sort((a,b) => day(b.date).localeCompare(day(a.date)));
  if(limit){ rows = rows.slice(0,limit); while(rows.length < limit) rows.push({name:"New item coming soon"}); }
  if(!rows.length) box.textContent = "Photos of new items are coming soon.";
  rows.forEach(r => {
    const card = el("figure"), frame = el("div","","photo arch");
    card.style.margin = "0";
    frame.append(r.photo ? picture(r.photo,r.name) : "Photo");
    card.append(frame, el("figcaption", [r.name,r.price].filter(Boolean).join(" · ")));
    box.append(card);
  });
});
if($("featured-cards")) load("featured.json").then(list => list
  .filter(v => day(v.date) >= today).sort((a,b) => day(a.date).localeCompare(day(b.date))).forEach(v => {
    const card = el("article","","event"), link = el("a","More about " + v.name,"btn");
    link.href = "event.html?e=" + encodeURIComponent(v.name);
    if(v.image) card.append(picture(v.image, v.name + " flyer"));
    card.append(el("h3",v.name), el("p",v.summary), el("p",v.when), link);
    $("featured-cards").append(card);
  }));
if($("detail")) load("featured.json").then(list => {
  const v = list.find(x => x.name === new URLSearchParams(location.search).get("e"));
  if(!v){ $("detail").textContent = "Event not found."; return; }
  const text = el("p",v.details); text.style.whiteSpace = "pre-line";
  $("detail").append(el("h1",v.name), el("p",v.summary), el("p",v.when), v.image ? picture(v.image, v.name + " flyer") : "", text);
});
if($("list")) load("listings.json").then(list => {
  const show = () => {
    const q = $("search").value.toLowerCase();
    const rows = list.filter(r => day(r.date) >= today && (r.name + " " + r.place).toLowerCase().includes(q))
      .sort((a,b) => day(a.date).localeCompare(day(b.date)));
    $("list").textContent = rows.length ? "" : "No events found.";
    let last = "";
    rows.forEach(r => {
      if(day(r.date) !== last){
        last = day(r.date);
        $("list").append(el("h3", new Date(last+"T12:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})));
      }
      $("list").append(el("p", r.name + " @ " + r.place));
    });
  };
  $("search").addEventListener("input",show); show();
});

if($("calendar")) Promise.all([load("featured.json"),load("listings.json")]).then(([feat,list]) => {
  const all = [...feat.map(v => ({...v, featured:true})), ...list];
  let shown = new Date(today.slice(0,7) + "-01T12:00");
  const draw = () => {
    const y = shown.getFullYear(), m = shown.getMonth();
    $("month").textContent = shown.toLocaleDateString("en-US",{month:"long",year:"numeric"});
    $("calendar").textContent = ""; $("chosen").textContent = "";
    "Sun Mon Tue Wed Thu Fri Sat".split(" ").forEach(d => $("calendar").append(el("b",d)));
    for(let i = 0; i < new Date(y,m,1).getDay(); i++) $("calendar").append(el("span"));
    for(let n = 1; n <= new Date(y,m+1,0).getDate(); n++){
      const date = y + "-" + String(m+1).padStart(2,"0") + "-" + String(n).padStart(2,"0");
      const events = all.filter(v => day(v.date) === date);
      const cell = el("button", n + (events.length ? " ☾" + events.length : ""));
      cell.type = "button"; cell.disabled = !events.length;
      if(date === today) cell.className = "today";
      cell.onclick = () => {
        $("chosen").textContent = "";
        $("chosen").append(el("h3", new Date(date+"T12:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})));
        events.forEach(v => {
          const p = el("p"), item = el(v.featured ? "a" : "span", v.featured ? v.name : v.name + " @ " + v.place);
          if(v.featured) item.href = "event.html?e=" + encodeURIComponent(v.name);
          p.append(item); $("chosen").append(p);
        });
      };
      $("calendar").append(cell);
    }
  };
  $("prev").onclick = () => { shown.setMonth(shown.getMonth()-1); draw(); };
  $("next").onclick = () => { shown.setMonth(shown.getMonth()+1); draw(); };
  draw();
});
