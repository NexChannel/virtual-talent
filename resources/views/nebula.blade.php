<!doctype html>
<html lang="id" data-mood="night">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Nebula Parade</title>
  <link rel="stylesheet" href="{{ asset('nebula/style.css') }}">
  <script>try { var m = localStorage.getItem("mood"); if (m === "day" || m === "sunset") document.documentElement.dataset.mood = m; } catch (e) {}</script>
</head>
<body>
  <div class="frame" aria-hidden="true"><b></b><b></b><b></b><b></b></div>
  <aside class="social" aria-label="Media sosial"><span>Follow us!</span><a href="#">X</a><a href="#">YouTube</a></aside>
  <header>
    <a class="logo" href="#home">NEBULA<span>PARADE</span></a>
    <button id="menuBtn" aria-label="Buka menu" aria-expanded="false">☰</button>
    <nav id="nav">
      <a href="#about">About</a>
      <a href="#news">News</a>
      <a href="#videos">Videos</a>
      <a href="#talents">Talents</a>
    </nav>
    <div class="mood" id="moodToggle" role="radiogroup" aria-label="Pilih suasana">
      <span class="mood-thumb" aria-hidden="true"></span>

      <button type="button" role="radio" data-set="day" aria-label="Siang">
        <svg class="off" viewBox="0 0 48 48"><circle cx="24" cy="24" r="7"/><path d="M24 7v6M24 35v6M7 24h6M35 24h6M12 12l4 4M32 32l4 4M36 12l-4 4M16 32l-4 4"/></svg>
        <svg class="on" viewBox="0 0 48 48"><circle cx="24" cy="24" r="9" fill="#f4b46a" stroke="none"/><path stroke="#dc9a62" d="M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5"/></svg>
      </button>

      <button type="button" role="radio" data-set="sunset" aria-label="Senja">
        <svg class="off" viewBox="0 0 48 48"><path d="M16 29a8 8 0 0 1 16 0M9 29h30M13 36h22M24 11v6M12 18l4 4M36 18l-4 4"/></svg>
        <svg class="on" viewBox="0 0 48 48"><path d="M13 27a11 11 0 0 1 22 0z" fill="#ffc47a" stroke="none"/><path stroke="#ffd9a0" d="M6 27h36"/><path stroke="#e8955f" d="M13 33h22M17 39h14"/></svg>
      </button>

      <button type="button" role="radio" data-set="night" aria-label="Malam">
        <svg class="off" viewBox="0 0 48 48"><path d="M22 10a15 15 0 1 0 16 20 12 12 0 0 1-16-20z"/></svg>
        <svg class="on" viewBox="0 0 48 48"><path d="M20 10a15 15 0 1 0 17 20 12 12 0 0 1-17-20z" fill="#d9ccff" stroke="none"/><path fill="#fff" stroke="none" d="M36 6l1.5 4.5L42 12l-4.500 1.500L36 18l-1.500-4.500L30 12l4.500-1.500z"/><circle cx="31" cy="21" r="1.3" fill="#fff" stroke="none"/><circle cx="43" cy="23" r="1" fill="#fff" stroke="none"/></svg>
      </button>
    </div>
  </header>

  <main>
    <section id="home" class="hero">
      <video autoplay muted loop playsinline src="hero.mp4" onerror="this.remove()"></video>
      <canvas id="stars" aria-hidden="true"></canvas>
      <div class="orbit" aria-hidden="true"><i></i></div>
      <div class="hero-text">
        <p>Virtual Talent Project</p>
        <h1>Terbang Menuju<br><em>Panggung Bintang</em></h1>
        <a class="btn" href="#talents">Kenali Talent</a>
      </div>
    </section>

    <div class="marquee" aria-hidden="true"><div id="track"></div></div>

    <section id="about">
      <div class="pin">
        <div class="layer tri t1" data-speed="0.15"></div>
        <div class="layer tri t2" data-speed="-0.1"></div>
        <div class="layer word" data-speed="0.25" aria-hidden="true">NEW WORLD</div>
        <h2>About</h2>
        <div class="steps">
          <article class="step"><h3>Cerita</h3><p class="lead">Nebula Parade adalah agensi virtual contoh. Ganti paragraf ini dengan cerita proyekmu sendiri.</p></article>
          <article class="step"><h3>Visi</h3><p class="lead">Tulis di sini gambaran besar yang ingin kamu capai bersama para talent.</p></article>
          <article class="step"><h3>Misi</h3><p class="lead">Tulis di sini langkah nyata yang akan kamu lakukan untuk mencapainya.</p></article>
        </div>
        <div class="meter" aria-hidden="true"><span></span></div>
      </div>
    </section>

    <div class="band" aria-hidden="true"><div>SHIFT THE SKY ★ SHIFT THE SKY ★ SHIFT THE SKY ★ SHIFT THE SKY ★ </div></div>

    <section id="news" class="reveal">
      <h2>News</h2>
      <ul class="news" id="newsList"></ul>
    </section>

    <section id="videos" class="reveal">
      <h2>Videos</h2>
      <div class="grid videos" id="videoList"></div>
    </section>

    <section id="talents">
  <div class="pin">
    <h2>Talents</h2>
    <div class="window"><div class="rail talents" id="talentList"></div></div>
  </div>
</section>
  </main>

  <dialog id="profile">
    <h3 id="pName"></h3>
    <p id="pBio"></p>
    <form method="dialog"><button class="btn">Tutup</button></form>
  </dialog>

  <footer>© <span id="year"></span> Nebula Parade (All Rights Reserved)</footer>
  <script src="{{ asset('nebula/script.js') }}"></script>
</body>
</html>
