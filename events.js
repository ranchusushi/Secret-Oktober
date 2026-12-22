// ADD AN EVENT: put a new line in the list as  YYYY-MM-DD|Event name|Place
// Order does not matter, and past events hide themselves.
const EVENTS = `
2026-12-23|Boyz Of Austin Presents Homo For The Holigays|Elysium
2026-12-25|80s Night|Barbarella
2026-12-26|Devil's Night (Darkwave and Modern Goth) with DJ Devil Woman|Swan Dive
2026-12-27|Regression (80s Night with DJ Minimus/DJ Pumpkin Spice)|Elysium
2026-12-31|New Year's Eve Ball|Elysium
2026-12-31|Madchester New Year's Eve|Hotel Vegas
2026-12-31|Mods Vs. Rockers|29th Street Ballroom
2026-12-31|Spoon|ACL Live
2026-12-31|New Year's Eve|Crow Bar
2027-01-01|80s Night|Barbarella
2027-01-02|Slash Dance (Horror Themed Retro Dance Party)|Elysium
2027-01-03|Regression (80s Night with DJ Minimus/DJ Pumpkin Spice)|Elysium
2027-01-07|Free Week: Ringo Deathstarr/Grocery Bag/Drip-Fed/Out Of Body/Houses We Die In/Transit Method/She Wears My Blood|Mohawk
2027-01-07|Free Week: Animal Arcade/Ultraviolet-Coraline/Somebody Someone/Cherri And Sage X Price|Stubb's
2027-01-07|Free Week: Beggar/Huge Plane Crash/The Irons/Sophie Seng|Swan Dive
2027-01-07|Free Week: Theo Lawrence/Je'Texas/Eddieangel/Honey Made/Sophia Johnson|The 13th Floor
2027-01-07|Free Week: Nuclear Daisies/Alexalone/Shrill Yell/Ava Nemi|Elysium
2027-01-07|Free Week: Dead Sullivan/Blue Ribbon/Love Of My Life/Amelia's Best Friend|Chess Club
2027-01-08|80s Night|Barbarella
2027-01-08|Dungeon Synth Night|The Tiny Minotaur
2027-01-08|Bowie Bash|Drinks Lounge
2027-01-08|Free Week: Touch Girl Apple Blossom/Paper Jam/First Date/All Fours/Child Sacrifice/Stuntdriver/Mr. Breakfast|Mohawk
2027-01-08|Free Week: Discotex/Quinn And The LLC/Jess|Swan Dive
2027-01-08|Free Week: Chief Cleopatra/Wild Heaven/Dead Canyon Family Reunion/China Shop Matadors|The 13th Floor
2027-01-08|Free Week: Bubba Lucky/Important Group/Ewe/Gummy Fang|Chess Club
2027-01-08|Free Week: Milhd/People In Black/Fin Fin/Damascan Daydreams|Elysium
2027-01-09|Free Week: Sittin' Sideways/Stunted Youth/Bad News/Wiccans/Youth Camp/Fatal Fatigue/Open Carry/The Bright Light Social Hour/Born Twins/Nervous/Foster Pettit|Mohawk
2027-01-09|Free Week: Skateland/Sriyam/Doom Inc./Sachin And The Porch|Stubb's
2027-01-09|Free Week: Billy King And The Bad, Bad, Bad/Burning Low/Spindleweaver/Bicycle Boy/Candy Riot/Plum Tongue/TV Wonder/Alexi 8bit|Swan Dive
2027-01-09|Free Week: Felt Out/On Being An Angel/86 Truth/Proun/Guzzlr/Mean Jolene/Cutting Up Men|Chess Club
2027-01-09|Free Week: Dani El Leon/The L3p3rs/Single Lash/Trip Cigs/Bondbreakr/Labels|Elysium
2027-01-09|Free Week: Dossey/Jackie Giroux/Attic Ted/The Rubilators/The Stayres/Mass Recall/Living Set/Benko|The 13th Floor
2027-01-09|Second Saturday Surf with Rebel Flesh/The Poi Pounders|Knomad Bar
2027-01-10|Regression (80s Night with DJ Minimus/DJ Pumpkin Spice)|Elysium
2027-01-10|Makes My Blood Dance/Smile Empty Soul|Come And Take It Live
2027-01-14|Goth Night with DJ Whisperwish|Crow Bar
2027-01-15|Nite School with Corbeau Hangs/Post Crucifixion/Alex Okami/Temptrix|Cheer Up Charlie's
2027-01-15|80s Night|Barbarella
2027-01-16|Taint/Clean Needle/Sodomy Cop/D.O.W./Corpse Fukker/Phillip John Clapp|Patton Haus
2027-01-16|The Koffin Kats/The Last Gang/Starving Wolves/Hans Gruber And The Die Hards|Come And Take It Live
2027-01-16|Venustra/Ossifer/Dining With Devils/Dread Risks|Crow Bar
2027-01-17|Regression (80s Night with DJ Minimus/DJ Pumpkin Spice)|Elysium
2027-01-19|Leaether Strip|Elysium
2027-01-21|Tiffadelic/Egaux Sells/BB Crux|Chess Club
2027-01-22|80s Night|Barbarella
2027-01-22|The Bald And The Beautiful with Trixie Mattel and Katya Zamo|ACL Live
2027-01-24|Nothing Natural (Shoegaze Night) with DJ Summerhead/DJ Void, 5-9 pm|Captain Quackenbush's
2027-01-24|Regression (80s Night with DJ Minimus/DJ Pumpkin Spice)|Elysium
2027-01-29|80s Night|Barbarella
2027-01-31|Regression (80s Night with DJ Minimus/DJ Pumpkin Spice)|Elysium
2027-02-05|Kawaii Rave|29th Street Ballroom
2027-02-05|Learn To Swim (Tool Tribute)/Knifeprty (Deftones Tribute)/Three Legged Dog (Alice in Chains Tribute)|Come And Take It Live
2027-02-06|Nervosa/Embryonic Autopsy|Come And Take It Live
2027-02-12|Insatiable: Vampire Valentine Masquerade|Crow Bar
2027-02-17|Beast In Black/Gloryhammer|Come And Take It Live
2027-02-20|Louder Than Bombs (The Smiths/Morrissey Tribute)|Radio/East
2027-02-23|Public Image Limited|Mohawk
2027-02-23|RuPaul's Drag Race Werq The World News Tour|ACL Live
2027-02-26|Electric Avenue: The 80s MTV Experience|Far Out Lounge
2027-02-27|Ladytron|Moonline
2027-03-05|New Order/Future Islands|Moody Center
2027-03-06|ImPerfect Circle (A Perfect Circle Tribute)/Primish (Primus Tribute)|Radio/East
2027-03-06|CALL IT OFF: Taylor Swift Eras Tour Goes Pop-Punk|Come And Take It Live
2027-03-07|Little Big|Mohawk
2027-03-07|Nile/Coroner/Syn Absence|Come And Take It Live
2027-03-08|Sylvan Esso|ACL Live
2027-03-09|Eluveitie/Nini/Illumishade|Come And Take It Live
2027-03-14|Twin Temple|Mohawk
2027-03-19|Metal Church/Armored Saint/One Machine|Come And Take It Live
2027-03-22|The Interrupters/The Aquabats|ACL Live
2027-03-23|Death Cab For Cutie|United Heritage Hall
2027-03-23|Clutch|Stubb's
2027-03-24|Saves The Day|Moonline
2027-03-25|The Psychedelic Furs|ACL Live
2027-03-28|Valencia Grace|29th Street Ballroom
2027-03-31|Gorilla Biscuits/Terror|Moonline
2027-04-02|The Casualties|29th Street Ballroom
2027-04-04|Chapterhouse|Mohawk
2027-04-10|Chvrches|Moody Amphitheater
2027-04-13|Def Leppard/Goo Goo Dolls|Moody Center
2027-04-19|Bonnie Prince Billy|State Theater
2027-04-20|Bonnie Prince Billy|State Theater
2027-04-24|Alaska Thunderfuck|ACL Live
2027-04-27|DIIV|Mohawk
2027-05-03|Michael Shannon and Jason Narducy and Friends play R.E.M.|ACL Live
2027-05-07|10,000 Maniacs|Haute Spot
2027-05-11|Madness/Mighty Mighty Bosstones|United Heritage Hall
2027-05-11|Angine De Poitrine|Moody Amphitheater
2027-05-14|Aesthetic Perfection/Powerman 5000|Come And Take It Live
2027-05-21|Crowded House|United Heritage Hall
2027-10-07|King Gizzard And The Lizard Wizard|Germania Insurance Amphitheater
2027-11-20|Horror For The Holidays|TBA
2027-11-21|Horror For The Holidays|TBA
`;
const today = new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago"}).format(new Date());
const list = document.getElementById("list"), search = document.getElementById("search");
function show(){
  list.textContent = "";
  let last = "";
  EVENTS.trim().split("\n").sort().forEach(line => {
    const [date,name,place] = line.split("|");
    if(date < today || !line.toLowerCase().includes(search.value.toLowerCase())) return;
    if(date !== last){
      const h = document.createElement("h3");
      h.textContent = new Date(date+"T12:00").toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric",year:"numeric"});
      list.append(h); last = date;
    }
    const p = document.createElement("p");
    p.textContent = name + " @ " + place;
    list.append(p);
  });
  if(!last) list.textContent = "No events found.";
}
search.addEventListener("input",show);
show();
if(today > "2027-02-20") document.getElementById("featured").hidden = true;
