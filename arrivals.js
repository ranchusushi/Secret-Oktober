// WEEKLY UPDATE: upload the photos, then add one line per item inside the backticks:
// YYYY-MM-DD|Item name|Price|photo-file-name.jpg
const ARRIVALS = `
`;
const box = document.getElementById("items");
const limit = Number(box.dataset.limit) || 0;
let rows = ARRIVALS.trim().split("\n").filter(Boolean).sort().reverse();
if(limit) rows = rows.slice(0,limit);
rows.forEach(line => add(...line.split("|").map(x => x.trim())));
if(limit) for(let i = rows.length; i < limit; i++) add("", "New item coming soon", "", "");
else if(!rows.length) box.textContent = "Photos of new items are coming soon. Stop by to see what’s new!";
function add(date,name,price,photo){
  const card = document.createElement("figure");
  card.style.margin = "0";
  const frame = document.createElement("div");
  frame.className = "photo arch";
  if(photo){const img = document.createElement("img"); img.src = photo; img.alt = name; frame.append(img);}
  else frame.textContent = "Photo";
  const text = document.createElement("figcaption");
  text.textContent = price ? name + " · " + price : name;
  card.append(frame,text);
  box.append(card);
}
