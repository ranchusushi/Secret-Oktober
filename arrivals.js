// WEEKLY UPDATE: upload the photos, then add one line per item inside the backticks:
// YYYY-MM-DD|Item name|Price|photo-file-name.jpg
const ARRIVALS = `
`;
const box = document.getElementById("items");
const rows = ARRIVALS.trim().split("\n").filter(Boolean).sort().reverse();
if(!rows.length) box.textContent = "Photos of new items are coming soon. Stop by to see what’s new!";
rows.forEach(line => {
  const [date,name,price,photo] = line.split("|").map(x => x.trim());
  const card = document.createElement("figure");
  card.style.margin = "0";
  const img = document.createElement("img");
  img.src = photo; img.alt = name; img.loading = "lazy";
  const text = document.createElement("figcaption");
  text.textContent = name + " · " + price + " · added " + new Date(date+"T12:00").toLocaleDateString("en-US",{month:"short",day:"numeric"});
  card.append(img,text);
  box.append(card);
});
