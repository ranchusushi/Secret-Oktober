# Secret-Oktober
Redesigning a website for small businesses
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Secret Oktober | Goth, punk and alternative store in Austin</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;700&amp;family=Pirata+One&amp;display=swap">
<style>
body{margin:0;background:#1e1126;color:#f1eaf4;font:17px/1.55 Archivo,sans-serif}
a{color:#f1eaf4}
a:hover{color:#d9b8ec}
header{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:16px 32px;border-bottom:1px solid #6d527c}
nav{display:flex;flex-wrap:wrap;gap:28px}
nav a{text-decoration:none;padding:12px 0}
.wrap{max-width:1120px;margin:0 auto;padding:56px 24px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:24px}
.logo,h1,h2{font-family:'Pirata One',serif;font-weight:400}
.logo{font-size:30px}
h1{margin:0 0 20px;font-size:clamp(48px,7vw,84px);line-height:1}
h2{margin:0 0 24px;font-size:44px}
h3{margin:14px 0 4px;font-size:22px}
.big{font-size:20px}
.soft{margin:0;color:#c9b9d1}
.row{display:flex;flex-wrap:wrap;gap:12px}
.button{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;text-decoration:none;font-weight:700;border:2px solid #f1eaf4}
.button.main{background:#f1eaf4;color:#1e1126}
img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;background:#3a2547}
.tall{aspect-ratio:4/5}
.banner{background:#8f1230;padding:16px 24px;text-align:center;font-weight:700}
.tags{margin-top:36px}
.tags span{border:1px solid #9d7fae;padding:8px 16px}
table{width:100%;border-collapse:collapse;text-align:left}
tr{border-bottom:1px solid #6d527c}
td{padding:12px}
.next{background:#8f1230;font-weight:700}
.holiday{width:auto;max-width:100%;aspect-ratio:auto;margin:24px auto 0}
footer{background:#110916}
</style>
</head>
<body>

<header>
  <span class="logo">Secret Oktober</span>
  <nav>
    <a href="#visit">Visit</a>
    <a href="#hours">Hours</a>
    <a href="#shop">What we carry</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

<section id="visit" class="wrap grid" style="align-items:center">
  <div>
    <h1>Austin’s home for goth, punk and alternative style</h1>
    <p class="big">Open daily 12 to 7 pm, except holidays.<br>5318 Menchaca Road, Austin, TX 78745</p>
    <div class="row">
      <a class="button main" href="https://www.google.com/maps/search/?api=1&amp;query=5318+Menchaca+Road+Austin+TX+78745">Get directions</a>
      <a class="button" href="tel:+15128974803">Call the shop</a>
    </div>
  </div>
  <img class="tall" src="images/storefront.png" alt="Secret Oktober storefront">
</section>

<div class="banner">Closed Thursday, Dec 24 and Friday, Dec 25</div>

<section id="shop" class="wrap">
  <h2>What we carry</h2>
  <div class="grid">
    <div>
      <img src="images/clothing.jpg" alt="Clothing and hosiery">
      <h3>Clothing and hosiery</h3>
      <p class="soft">All genders, and all sizes when possible.</p>
    </div>
    <div>
      <img src="images/jewelry.jpg" alt="Jewelry">
      <h3>Jewelry</h3>
      <p class="soft">Including body jewelry.</p>
    </div>
    <div>
      <img src="images/extras.jpg" alt="T-shirts, pins and patches">
      <h3>Tees and extras</h3>
      <p class="soft">T-shirts, pins, patches, stickers and belts.</p>
    </div>
  </div>
  <div class="row tags">
    <span>Goth</span><span>Post-Punk</span><span>Darkwave</span><span>80s</span><span>90s</span><span>Punk</span>
    <span>Emo</span><span>Horror</span><span>Industrial</span><span>Metal</span><span>Alternative</span>
  </div>
  <p class="big">In-store only. New finds almost every day. <a href="https://instagram.com/secretoktober23">See them on Instagram</a></p>
</section>

<section id="hours" class="wrap">
  <h2>Holiday hours</h2>
  <table>
    <tr class="next"><td>Dec 24, Christmas Eve</td><td>Closed</td></tr>
    <tr class="next"><td>Dec 25, Christmas Day</td><td>Closed</td></tr>
    <tr><td>Dec 31, New Year’s Eve</td><td>Closed</td></tr>
    <tr><td>Jan 1, New Year’s Day</td><td>Closed</td></tr>
    <tr><td>Easter</td><td>Closed</td></tr>
    <tr><td>July 4</td><td>Closed</td></tr>
    <tr><td>Oct 31, Halloween</td><td>12 to 5 pm</td></tr>
    <tr><td>Thanksgiving Eve</td><td>12 to 4 pm</td></tr>
    <tr><td>Thanksgiving</td><td>Closed</td></tr>
  </table>
  <img class="holiday" src="images/krampushours.jpg" alt="Current holiday hours">
</section>

<footer id="contact">
  <div class="wrap grid">
    <div>
      <h2>Come say hi</h2>
      <p>Crockett Shopping Center<br>5318 Menchaca Road<br>Austin, TX 78745</p>
    </div>
    <div>
      <p>Call or text <a href="tel:+15128974803">(512) 897-4803</a></p>
      <p class="row">
        <a href="https://www.facebook.com/secretoktoberstore/">Facebook</a>
        <a href="https://instagram.com/secretoktober23">Instagram</a>
        <a href="https://www.tiktok.com/@secretoktoberstore">TikTok</a>
      </p>
      <p class="soft">In Austin for almost 23 years.</p>
    </div>
  </div>
</footer>

</body>
</html>
