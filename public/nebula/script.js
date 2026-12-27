// ===== GANTI DATA DI SINI =====
const news = [
  ["2026-12-20", "Situs resmi Nebula Parade dibuka"],
  ["2026-12-10", "Audisi generasi pertama segera hadir"],
];
const videos = [
  {
    title: "Debut Stream",
    url: "https://youtu.be/LG16J8yTQzA?si=3VwRA9vV3Yc0Eygd",
  },
  {
    title: "Karaoke Malam",
    url: "https://youtu.be/tk36ovCMsU8?si=GBKVlZqA28AMpnyUh",
  },
  {
    title: "Game Challenge",
    url: "https://youtu.be/NwOnHxFs9ns?si=u2o1xDvQlzdE_pav",
  },
  {
    title: "Game Challenge",
    url: "https://youtu.be/NwOnHxFs9ns?si=u2o1xDvQlzdE_pav",
  },
  {
    title: "Game Challenge",
    url: "https://youtu.be/NwOnHxFs9ns?si=u2o1xDvQlzdE_pav",
  },
  {
    title: "Game Challenge",
    url: "https://youtu.be/NwOnHxFs9ns?si=u2o1xDvQlzdE_pav",
  },
  {
    title: "Game Challenge",
    url: "https://youtu.be/NwOnHxFs9ns?si=u2o1xDvQlzdE_pav",
  },
];

const talents = [
  {
    name: "Luna Aster",
    image: "images/luna.jpeg",
    color: "#8b6cff",
    bio: "Penyanyi dari bulan yang suka lagu pop.",
  },
  {
    name: "Riko Comet",
    image: "images/riko.jpeg",
    color: "#ff8a3d",
    bio: "Gamer secepat komet.",
  },
  {
    name: "Mira Nova",
    image: "images/mira.jpeg",
    color: "#ff5fa2",
    bio: "Ilustrator yang menggambar rasi bintang.",
  },
];
// ==============================

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const thumb = (text, color) => {
  const d = el("div", { className: "thumb" }, text);
  d.style.setProperty("--c", color);
  return d;
};

news.forEach(([date, title]) =>
  $("#newsList").append(el("li", {}, el("time", { dateTime: date }, date), el("span", {}, title))));

// Tempel gambar di atas thumbnail; kalau gagal dimuat, huruf/ikon tetap terlihat
const addImage = (box, src, alt) => {
  if (!src) return;
  const img = el("img", { src, alt, loading: "lazy" });
  img.onerror = () => img.remove();
  box.append(img);
};

videos.forEach((v, i) => {
  const id = v.url.match(/(?:v=|youtu\.be\/|shorts\/|live\/|embed\/)([\w-]{11})/)?.[1];
  const box = thumb("▶", ["#ff5fa2", "#48a9ff", "#8b6cff"][i % 3]);
  addImage(box, id && `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, "");
  const card = el("a", { className: "card", href: v.url, target: "_blank", rel: "noopener" }, box, el("h3", {}, v.title));
  card.style.setProperty("--i", i);
  $("#videoList").append(card);
});

// shortcut: 4 salinan cukup untuk layar sampai ~2500px; tambah kalau talent sedikit dan layar lebih lebar
const loop = el("div", { className: "loop" });
$("#talentList").append(loop);
[...Array(5)].flatMap((_, n) => talents.map((t) => [t, n > 0])).forEach(([t, isCopy]) => {
  const box = thumb(t.name[0], t.color);
  addImage(box, t.image, t.name);
  const card = el("button", { className: "card", type: "button" }, box, el("h3", {}, t.name));
  card.addEventListener("click", () => {
    $("#pName").textContent = t.name;
    $("#pBio").textContent = t.bio;
    $("#profile").showModal();
  });
  if (isCopy) {
    card.classList.add("copy");
    card.tabIndex = -1;
    card.setAttribute("aria-hidden", "true");
  }
  loop.append(card);
});
// lebar satu set = jarak ulang marquee, dan lebar yang dipakai scroll horizontal
const setWidth = () => {
  const [first, next] = [loop.children[0], loop.children[talents.length]];
  return next.offsetLeft - first.offsetLeft;
};
loop.style.setProperty("--loop", `${setWidth()}px`);
loop.style.setProperty("--time", `${setWidth() / 60}s`);

// Teks berjalan: diisi dua kali agar sambungannya mulus
$("#track").textContent = "TERBANG KE BINTANG ★ ".repeat(12).repeat(2);
$("#year").textContent = new Date().getFullYear();

// Menu HP
const setMenu = (open) => {
  $("#nav").classList.toggle("open", open);
  $("#menuBtn").setAttribute("aria-expanded", open);
};
$("#menuBtn").addEventListener("click", () => setMenu(!$("#nav").classList.contains("open")));
$("#nav").addEventListener("click", () => setMenu(false));

// Animasi muncul saat scroll
document.documentElement.classList.add("js");
const observer = new IntersectionObserver((entries) =>
  entries.forEach((e) => e.isIntersecting && e.target.classList.add("show")), { threshold: 0.05 });
document.querySelectorAll(".reveal").forEach((s) => observer.observe(s));

// Latar bintang berkelap-kelip
const canvas = $("#stars");
const ctx = canvas.getContext("2d");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let stars = [];
let starColor = "#fff"; // diatur oleh toggle suasana
const resize = () => {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  stars = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.3,
    p: Math.random() * 6.28,
  }));
  if (still) draw(0);
};
function draw(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = starColor;
  stars.forEach((s) => {
    ctx.globalAlpha = 0.5 + 0.5 * Math.sin(time / 700 + s.p);
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, 6.28);
    ctx.fill();
  });
  if (!still) requestAnimationFrame(draw);
}
addEventListener("resize", resize);
resize();
if (!still) requestAnimationFrame(draw);

// Tombol galeri talent
document.querySelectorAll(".arrows button").forEach((b) =>
  b.addEventListener("click", () => {
    const step = b.dataset.dir * 300;
    // saat di-pin, geser ke samping = gulir halaman
    if (travel) scrollBy({ top: step, behavior: "smooth" });
    else $("#talentList").scrollBy({ left: step, behavior: "smooth" });
  }));

// Efek parallax di bagian About
// (dihitung bersama pinned section di bawah)

// ===== Pinned section + horizontal scroll =====
const about = $("#about");
const talentSection = $("#talents");
const track = $("#talentList");
const steps = document.querySelectorAll(".step");
let travel = 0; // jarak geser galeri talent, dalam px

// seberapa jauh sebuah section sudah digulir: 0 sampai 1
const progress = (section) => {
  const range = section.offsetHeight - innerHeight;
  return range > 0 ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / range)) : 0;
};

const update = () => {
  if (still) return;
  const p = progress(about);
  const top = about.getBoundingClientRect().top;
  const shift = top > 0 ? top : -p * 400;
  document.querySelectorAll(".layer").forEach((l) => (l.style.translate = `0 ${shift * l.dataset.speed}px`));
  const active = Math.min(steps.length - 1, Math.floor(p * steps.length));
  steps.forEach((s, i) => s.classList.toggle("on", i === active));
  $(".meter span").style.transform = `scaleX(${p})`;
  track.style.translate = travel ? `${-progress(talentSection) * travel}px 0` : "";
};

// Efek pin dimatikan bila layar terlalu pendek atau pengguna mengurangi gerakan
const setup = () => {
  about.classList.toggle("pin-on", !still && innerHeight >= 520);
  const on = !still && innerHeight >= 620;
  talentSection.classList.toggle("pin-on", on);
  travel = 0;
  track.style.translate = "";
  talentSection.style.height = "";
  if (on) {
    track.scrollLeft = 0;
    travel = Math.max(0, setWidth() - document.documentElement.clientWidth);
    talentSection.style.height = `${innerHeight + travel}px`;
  }
  update();
};
addEventListener("scroll", update, { passive: true });
addEventListener("resize", setup);
setup();

// Pengguna keyboard: gulir halaman agar kartu yang terfokus ikut terlihat
track.addEventListener("focusin", (e) => {
  if (!travel || !e.target.matches(":focus-visible")) return;
  const start = talentSection.getBoundingClientRect().top + scrollY;
  const x = e.target.offsetLeft - track.firstElementChild.offsetLeft;
  scrollTo({ top: start + Math.min(travel, x), behavior: "instant" });
});

// ===== Toggle suasana: siang, senja, malam =====
const root = document.documentElement;
const toggle = document.getElementById("moodToggle");
const stops = [...toggle.querySelectorAll("[data-set]")];
const moods = stops.map((b) => b.dataset.set);

function setMood(mood, save) {
  root.dataset.mood = mood;
  stops.forEach((b) => {
    const active = b.dataset.set === mood;
    b.setAttribute("aria-checked", active);
    b.tabIndex = active ? 0 : -1;
  });
  starColor = getComputedStyle(root).getPropertyValue("--star").trim();
  if (still) draw(0);
  if (save) {
    try { localStorage.setItem("mood", mood); } catch (e) {}
  }
}

stops.forEach((b) => b.addEventListener("click", () => setMood(b.dataset.set, true)));

toggle.addEventListener("keydown", (e) => {
  const i = moods.indexOf(root.dataset.mood);
  let next = {
    ArrowRight: i + 1,
    ArrowDown: i + 1,
    ArrowLeft: i - 1,
    ArrowUp: i - 1,
    Home: 0,
    End: moods.length - 1,
  }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  next = (next + moods.length) % moods.length;
  setMood(moods[next], true);
  stops[next].focus();
});

let saved = null;
try { saved = localStorage.getItem("mood"); } catch (e) {}
setMood(moods.includes(saved) ? saved : "night", false);
// Bintang pengikut kursor
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const colors = ["#ff5fa2", "#48e5ff", "#ffd84d", "#ffffff"];
  let lastSpark = 0;

  addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - lastSpark < 40) return;   // jeda antar bintang (ms)
    lastSpark = now;

    const star = document.createElement("span");
    star.className = "spark";
    star.textContent = "★";
    star.setAttribute("aria-hidden", "true");
    star.style.left = `${e.clientX}px`;
    star.style.top = `${e.clientY}px`;
    star.style.color = colors[Math.floor(Math.random() * colors.length)];
    star.style.fontSize = `${10 + Math.random() * 14}px`;
    document.body.append(star);

    const x = (Math.random() - 0.5) * 60;
    const y = 20 + Math.random() * 40;

    star.animate(
      [
        { transform: "translate(0, 0) rotate(0deg) scale(1)", opacity: 1 },
        { transform: `translate(${x}px, ${y}px) rotate(180deg) scale(0)`, opacity: 0 },
      ],
      { duration: 800, easing: "ease-out" }
    ).onfinish = () => star.remove();
  });
}
// Talents horizontal mengikuti scroll
const section = $("#talents");
const rail = $("#talentList");
let distance = 0;

const move = () => {
  const passed = Math.min(Math.max(-section.getBoundingClientRect().top, 0), distance);
  rail.style.transform = `translateX(${-passed}px)`;
};

const measure = () => {
  distance = Math.max(setWidth() - rail.parentElement.clientWidth, 0);
  section.style.height = `${innerHeight + distance}px`;
  move();
};

addEventListener("scroll", move, { passive: true });
addEventListener("resize", measure);

// Agar kartu tetap terlihat saat dipilih dengan tombol Tab
rail.addEventListener("focusin", (e) => {
  if (e.target.matches(":focus-visible")) scrollTo({ top: section.offsetTop + e.target.offsetLeft });
});

measure();
// Spotlight dan tilt card
const allowTilt = !matchMedia("(prefers-reduced-motion: reduce)").matches;
const maxTilt = 12; // derajat kemiringan

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const box = card.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width;   // 0 sampai 1
    const py = (e.clientY - box.top) / box.height;

    card.style.setProperty("--x", `${px * 100}%`);
    card.style.setProperty("--y", `${py * 100}%`);

    if (allowTilt && e.pointerType === "mouse" && card.closest(".talents")) {
      const rotateY = (px - 0.5) * 2 * maxTilt;
      const rotateX = (0.5 - py) * 2 * maxTilt;
      card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.04)`;
    }
  });

  card.addEventListener("pointerleave", () => (card.style.transform = ""));
});

// Text reveal Cerita, Visi, Misi: tiap kata muncul bergantian
document.querySelectorAll(".step p").forEach((p) =>
  p.replaceChildren(...p.textContent.split(" ").flatMap((word, i) => {
    const span = el("span", { className: "w" }, word);
    span.style.setProperty("--i", i);
    return [span, " "];
  })));
// mulai hanya saat teksnya terlihat penuh di layar
new IntersectionObserver(([e]) => about.classList.toggle("seen", e.isIntersecting), { threshold: 1 }).observe($(".steps"));
