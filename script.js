/* =====================================================================
   KONFIGURASI MUDAH DIEDIT
   Ubah nama, tanggal, foto galeri, doa, pesan surat, atau lagu di sini saja!
   ===================================================================== */
const CONFIG = {
  recipientName: "Marlyn Pentagraf Agam",
  shortName: "Marlyn",
  age: 24,
  birthdayDisplay: "30 Januari 2027",
  editionLabel: "CHAPTER 24 · 30 JANUARI 2027",
  letterDateLabel: "Edisi Ulang Tahun ke-24 · 30 Januari 2027",
  senderSignature: "Dari seseorang yang selalu mendoakanmu",

  // Kosongkan ("") untuk memakai alunan kotak musik Happy Birthday bawaan (tanpa file MP3).
  // Jika ingin pakai lagu sendiri, taruh file music.mp3 sejajar dengan index.html, lalu isi "music.mp3".
  customMusicUrl: "",

  heroIntro:
    "Dari masa kecil yang penuh rasa penasaran hingga perempuan hangat dan tangguh hari ini. Selamat merayakan usia ke-24 pada 30 Januari 2027—terima kasih sudah terus tumbuh, bertahan, dan membawa senyum tenang di setiap langkahmu.",

  coverNote:
    "Ada sedikit cerita, 16 potret kenangan, kue kecil untuk ditiup, dan 24 doa yang disimpan khusus untuk hari spesialmu, 30 Januari 2027.",

  timeline: [
    {
      era: "Bab 01 · Masa Balita",
      title: "Awal yang Menggemaskan",
      text: "Si kecil berpipi bulat yang dulu menatap dunia dengan penuh rasa ingin tahu. Dari langkah mungil itulah cerita besar bernama 24 tahun dimulai.",
      image: "images/02-balita.jpg",
      caption: "Kecil, lucu, penasaran",
      position: "center 36%"
    },
    {
      era: "Bab 02 · Masa Sekolah",
      title: "Senyum Polos yang Sama",
      text: "Foto lama berjilbab putih dengan senyum teduh yang ternyata tidak banyak berubah sampai sekarang. Selalu tulus dan hangat apa adanya.",
      image: "images/03-kecil-sekolah.jpg",
      caption: "Senyum manis sejak dulu",
      position: "center 34%"
    },
    {
      era: "Bab 03 · Kebersamaan",
      title: "Tawa di Tengah Perjalanan",
      text: "Di balik hari-hari belajar dan berproses, selalu ada momen seru bersama sahabat yang membuat langkah terasa jauh lebih ringan.",
      image: "images/04-bareng-sahabat.jpg",
      caption: "Momen bareng sahabat",
      position: "center 26%"
    },
    {
      era: "Bab 04 · Sisi Ceria",
      title: "Gemas & Apa Adanya",
      text: "Bando telinga kucing, mirror selfie santai, dan tingkah kecil yang selalu berhasil membuat suasana di sekitarmu jadi lebih hidup.",
      image: "images/05-bando-kucing.jpg",
      caption: "Versi paling gemas",
      position: "center 25%"
    },
    {
      era: "Bab 05 · Dewasa & Tangguh",
      title: "Kuat di Sela Kesibukan",
      text: "Menjalani hari-hari sibuk dengan penuh tanggung jawab—meski sesekali tetap butuh istirahat sejenak dan segelas minuman segar!",
      image: "images/06-sela-aktivitas.jpg",
      caption: "Tetap manis saat sibuk",
      position: "center 30%"
    },
    {
      era: "Bab 06 · 30 Januari 2027",
      title: "Selamat Datang, Usia 24",
      text: "Seperti senja di tepi danau yang tenang dan hangat, semoga tahun ke-24 ini menjadi musim paling damai, bahagia, dan penuh cahaya buatmu.",
      image: "images/01-senja-danau.jpg",
      caption: "Happy Chapter 24",
      position: "center 26%"
    }
  ],

  gallery: [
    {
      src: "images/01-senja-danau.jpg",
      title: "Senja di Tepi Danau",
      category: "favorit",
      tag: "Favorit",
      note: "Langit keemasan, angin sore, dan senyum tenang yang bikin waktu terasa berhenti sejenak.",
      position: "center 26%"
    },
    {
      src: "images/02-balita.jpg",
      title: "Si Kecil Penuh Cerita",
      category: "masa-kecil",
      tag: "Masa Kecil",
      note: "Melihat foto lama ini selalu bikin senyum—tidak terasa 24 tahun sudah berlalu hingga hari ini.",
      position: "center 38%"
    },
    {
      src: "images/03-kecil-sekolah.jpg",
      title: "Foto Sekolah Pertama",
      category: "masa-kecil",
      tag: "Masa Kecil",
      note: "Senyum polos berjilbab putih dengan latar biru klasik yang penuh nostalgia.",
      position: "center 34%"
    },
    {
      src: "images/04-bareng-sahabat.jpg",
      title: "Tawa Bersama Sahabat",
      category: "keseharian",
      tag: "Keseharian",
      note: "Cerita-cerita sederhana bersama teman baik yang diam-diam jadi kenangan paling hangat.",
      position: "center 26%"
    },
    {
      src: "images/05-bando-kucing.jpg",
      title: "Bando Kucing & Peace Sign",
      category: "keseharian",
      tag: "Keseharian",
      note: "Potret lucu yang jadi pengingat bahwa dewasa tidak harus selalu serius—tetaplah ceria!",
      position: "center 24%"
    },
    {
      src: "images/06-sela-aktivitas.jpg",
      title: "Rehat Sejenak",
      category: "keseharian",
      tag: "Keseharian",
      note: "Di antara kesibukan yang panjang, jangan lupa selalu sempatkan minum dan istirahat cukup ya.",
      position: "center 30%"
    },
    {
      src: "images/07-santai-floral.jpg",
      title: "Waktu Santai & Tenang",
      category: "keseharian",
      tag: "Keseharian",
      note: "Sisi paling santai tanpa beban—semoga hari-hari istirahatmu selalu terasa senyaman ini.",
      position: "center 35%"
    },
    {
      src: "images/08-warung-peace.jpg",
      title: "Sudut Makan Favorit",
      category: "keseharian",
      tag: "Keseharian",
      note: "Tanda peace di sela obrolan santai dan makan enak—hal kecil yang sering kali paling dirindukan.",
      position: "center 40%"
    },
    {
      src: "images/09-cermin-hijau.jpg",
      title: "Mirror Selfie Cermin Hijau",
      category: "favorit",
      tag: "Favorit",
      note: "Tetap sempat foto lucu di depan cermin bahkan di hari yang penuh aktivitas.",
      position: "center 28%"
    },
    {
      src: "images/10-brokat-putih.jpg",
      title: "Anggun dalam Balutan Putih",
      category: "favorit",
      tag: "Favorit",
      note: "Sorot mata yang hangat dan senyum lembut yang pantas selalu dijaga kebahagiaannya.",
      position: "center 28%"
    },
    {
      src: "images/11-toko-buku.jpg",
      title: "Di Antara Rak Buku",
      category: "favorit",
      tag: "Favorit",
      note: "Momen tenang memilih bacaan di rak kayu yang hangat—sisi penuh rasa ingin tahu yang selalu menarik.",
      position: "center 42%"
    },
    {
      src: "images/12-santai-hitam-putih.jpg",
      title: "Santai di Rumah",
      category: "keseharian",
      tag: "Keseharian",
      note: "Momen santai apa adanya di rumah—semoga waktu istirahatmu selalu senyaman dan setenang ini.",
      position: "95% 20%"
    },
    {
      src: "images/13-hijab-pink.jpg",
      title: "Cahaya Pagi & Pastel Pink",
      category: "favorit",
      tag: "Favorit",
      note: "Pantulan cahaya hangat di dinding putih dan senyum lembut dalam nuansa pastel yang manis.",
      position: "center 75%"
    },
    {
      src: "images/14-malam-santai.jpg",
      title: "Malam Santai di Taman",
      category: "favorit",
      tag: "Favorit",
      note: "Potret candid di malam yang santai dengan tatapan tenang—salah satu foto paling berkesan.",
      position: "center 65%"
    },
    {
      src: "images/15-trio-sahabat.jpg",
      title: "Trio Ceria Bareng Sahabat",
      category: "keseharian",
      tag: "Keseharian",
      note: "Pose kompak dan tawa kecil bareng teman-teman—kebersamaan sederhana yang selalu seru dikenang.",
      position: "center 68%"
    },
    {
      src: "images/16-mahkota-emas.jpg",
      title: "Mahkota Emas",
      category: "favorit",
      tag: "Favorit",
      note: "Pose manis dengan mahkota emas—pengingat kecil bahwa di usia 24 ini, kamu pantas dirayakan seperti ratu.",
      position: "center 5%"
    }
  ],

  wishes: [
    "Sehat selalu badan dan pikiranmu setiap hari.",
    "Hati yang tenang meski dunia sedang terasa ramai.",
    "Rezeki yang lapang, berkah, dan selalu cukup.",
    "Dikelilingi orang-orang yang tulus menyayangimu.",
    "Tidur nyenyak setiap malam tanpa beban pikiran.",
    "Semakin berani memperjuangkan mimpi yang tertunda.",
    "Langkah yang dipermudah di setiap urusan baikmu.",
    "Selalu punya alasan sederhana untuk tersenyum lebar.",
    "Dihindarkan dari lelah yang tidak perlu.",
    "Waktu istirahat yang cukup di sela padatnya aktivitas.",
    "Dipertemukan dengan peluang baru yang menyenangkan.",
    "Kepercayaan diri yang tumbuh makin kuat di usia 24.",
    "Doa-doa diammu satu per satu menemukan jawabannya.",
    "Makanan enak dan minuman favorit di hari yang berat.",
    "Tetap hangat dan lembut tanpa merasa harus selalu kuat.",
    "Pekerjaan dan rencana masa depan yang berjalan lancar.",
    "Keluarga yang selalu sehat, rukun, dan bahagia.",
    "Lebih banyak perjalanan seru dan pemandangan indah.",
    "Tawa ringan yang menular ke orang-orang di dekatmu.",
    "Berhasil melepaskan hal-hal yang tidak lagi baik untukmu.",
    "Dicintai dan dihargai dengan cara yang paling sederhana.",
    "Kesabaran yang luas saat menunggu kabar baik datang.",
    "Menjadi versi dirimu sendiri yang paling bangga kamu lihat.",
    "Tahun ke-24 yang paling hangat, damai, dan tak terlupakan."
  ],

  letterParagraphs: [
    "Halo, Marlyn Pentagraf Agam.",
    "Selamat ulang tahun ke-24 di hari spesialmu ini, 30 Januari 2027. Terima kasih sudah melangkah sejauh ini, melewati hari-hari mudah maupun hari-hari yang diam-diam menguras tenaga.",
    "Melihat foto-fotomu dari masa kecil sampai sekarang terasa menyenangkan sekali. Ternyata, senyum teduh dan sisi tulus itu tetap sama; yang bertambah hanyalah kedewasaan, kekuatan, dan cerita-cerita hebat yang pernah kamu jalani.",
    "Di usia 24 ini, kamu tidak harus selalu tahu semua jawabannya sekarang juga. Pelan-pelan saja. Nikmati prosesnya, jaga kesehatanmu, jangan terlalu keras pada diri sendiri, dan selalu beri ruang untuk istirahat saat hari terasa terlalu panjang.",
    "Semoga di babak baru yang dimulai hari ini, hidup membawa lebih banyak ketenangan daripada cemas, lebih banyak tawa daripada lelah, dan lebih banyak kabar baik daripada yang pernah kamu bayangkan sebelumnya. Selamat ulang tahun ke-24, Marlyn."
  ]
};

/* =====================================================================
   State & DOM References
   ===================================================================== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

let currentFilter = "semua";
let filteredPhotos = [...CONFIG.gallery];
let activePhotoIndex = 0;
let candlesBlown = 0;
let letterStarted = false;
let letterTimer = null;
let musicPlaying = false;
let audioCtx = null;
let melodyLoopTimer = null;

/* =====================================================================
   Initialization
   ===================================================================== */
function init() {
  // Populate dynamic labels from CONFIG
  $("#cover-eyebrow").textContent = CONFIG.editionLabel;
  $("#seal-age").textContent = CONFIG.age;
  $("#cover-name").textContent = CONFIG.recipientName;
  const coverNote = $("#cover-note");
  if (coverNote) coverNote.textContent = CONFIG.coverNote;
  $("#nav-brand-text").textContent = `${CONFIG.shortName} · ${CONFIG.age}`;
  $("#hero-badge").textContent = `${CONFIG.birthdayDisplay.toUpperCase()} · HARI SPESIAL`;
  $("#hero-age").textContent = CONFIG.age;
  $("#hero-name").textContent = CONFIG.recipientName;
  $("#hero-intro").textContent = CONFIG.heroIntro;
  $("#stat-age").textContent = CONFIG.age;
  $("#stat-photos").textContent = CONFIG.gallery.length;
  $("#stat-wishes").textContent = CONFIG.wishes.length;
  $("#gallery-title").textContent = `${CONFIG.gallery.length} Potret Cerita`;
  $("#letter-date").textContent = CONFIG.letterDateLabel;
  $("#letter-signature").textContent = CONFIG.senderSignature;
  const footerSub = $("#footer-sub");
  if (footerSub) {
    footerSub.textContent = `Dibuat khusus untuk merayakan usia ke-${CONFIG.age} yang penuh cahaya · ${CONFIG.birthdayDisplay}`;
  }

  updateFilterCounts();
  renderTimeline();
  renderGallery("semua");
  renderWishes();
  bindEvents();
  setupScrollReveal();
  initDustCanvas();
}

/* =====================================================================
   Renderers & Filters
   ===================================================================== */
function updateFilterCounts() {
  const total = CONFIG.gallery.length;
  const counts = { semua: total };
  CONFIG.gallery.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  const labels = {
    semua: "Semua",
    "masa-kecil": "Masa Kecil",
    keseharian: "Keseharian",
    favorit: "Favorit"
  };
  $$(".filter-btn").forEach((btn) => {
    const key = btn.dataset.filter;
    if (labels[key] !== undefined) {
      btn.textContent = `${labels[key]} (${counts[key] || 0})`;
    }
  });
}

function renderTimeline() {
  const container = $("#timeline-list");
  container.innerHTML = CONFIG.timeline
    .map(
      (item) => `
      <article class="timeline-item reveal">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="timeline-photo">
          <div class="timeline-img-wrap">
            <img src="${item.image}" alt="${item.title}" style="object-position: ${item.position || "center 30%"}" loading="lazy" />
          </div>
          <p class="timeline-cap">${item.caption}</p>
        </div>
        <div class="timeline-text">
          <span class="timeline-era">${item.era}</span>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function renderGallery(filter) {
  currentFilter = filter;
  filteredPhotos =
    filter === "semua"
      ? [...CONFIG.gallery]
      : CONFIG.gallery.filter((p) => p.category === filter);

  const grid = $("#gallery-grid");
  grid.innerHTML = filteredPhotos
    .map(
      (photo, idx) => `
      <button class="polaroid-card" type="button" data-index="${idx}" aria-label="Lihat foto ${photo.title}">
        <div class="polaroid-img">
          <img src="${photo.src}" alt="${photo.title}" style="object-position: ${photo.position || "center 30%"}" loading="lazy" />
        </div>
        <div class="polaroid-meta">
          <p class="polaroid-caption">${photo.title}</p>
          <span class="polaroid-tag">${photo.tag}</span>
        </div>
      </button>
    `
    )
    .join("");

  $$("#gallery-grid .polaroid-card").forEach((card) => {
    card.addEventListener("click", () => {
      openLightbox(Number(card.dataset.index));
    });
  });
}

function syncWishesToggleButton() {
  const btn = $("#reveal-wishes-btn");
  if (!btn) return;
  const cards = $$("#wishes-grid .wish-card");
  const allFlipped = cards.length > 0 && cards.every((c) => c.classList.contains("flipped"));
  btn.textContent = allFlipped ? "Tutup Semua Doa" : "Buka Semua Doa";
  btn.dataset.allOpened = allFlipped ? "true" : "false";
}

function toggleWishCard(card) {
  const nowFlipped = card.classList.toggle("flipped");
  card.setAttribute("aria-pressed", nowFlipped ? "true" : "false");
  card.classList.remove("spotlight");
  syncWishesToggleButton();
}

function renderWishes() {
  const grid = $("#wishes-grid");
  grid.innerHTML = CONFIG.wishes
    .map(
      (wish, idx) => `
      <div class="wish-card" role="button" tabindex="0" aria-pressed="false" data-wish="${idx}" aria-label="Buka doa nomor ${idx + 1}">
        <div class="wish-inner">
          <div class="wish-face wish-front">
            <span class="wish-num">${String(idx + 1).padStart(2, "0")}</span>
            <span class="wish-tap">Ketuk untuk baca</span>
          </div>
          <div class="wish-face wish-back">
            <small>Doa #${idx + 1}</small>
            <p>${wish}</p>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  $$("#wishes-grid .wish-card").forEach((card) => {
    card.addEventListener("click", () => toggleWishCard(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleWishCard(card);
      }
    });
  });
}


/* =====================================================================
   Event Bindings
   ===================================================================== */
function bindEvents() {
  // Open curtain
  $("#open-btn").addEventListener("click", () => {
    $("#cover").classList.add("opening");
    document.body.classList.remove("locked");
    $("#navbar").classList.add("visible");
    launchConfetti(90);
    toggleMusic(true);
    setTimeout(() => {
      $$("#hero .reveal").forEach((el) => el.classList.add("in-view"));
    }, 180);
  });

  // Replay cover
  $("#replay-btn").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      $("#cover").classList.remove("opening");
      $("#navbar").classList.remove("visible");
      document.body.classList.add("locked");
    }, 350);
  });

  // Music toggle
  $("#music-toggle").addEventListener("click", () => toggleMusic(!musicPlaying));

  // Filter buttons
  $$(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".filter-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderGallery(btn.dataset.filter);
    });
  });

  // Cake candles
  $$("#candles-row .candle").forEach((candle) => {
    candle.addEventListener("click", () => extinguishCandle(candle));
  });
  $("#blow-all-btn").addEventListener("click", blowAllCandles);
  $("#relight-btn").addEventListener("click", relightCandles);
  $("#mic-btn").addEventListener("click", enableMicBlow);

  // Wishes controls
  $("#reveal-wishes-btn").addEventListener("click", (e) => {
    const currentlyAllOpen = e.currentTarget.dataset.allOpened === "true";
    const nextState = !currentlyAllOpen;
    $$("#wishes-grid .wish-card").forEach((c) => {
      c.classList.toggle("flipped", nextState);
      c.setAttribute("aria-pressed", nextState ? "true" : "false");
      c.classList.remove("spotlight");
    });
    syncWishesToggleButton();
  });

  $("#random-wish-btn").addEventListener("click", () => {
    const cards = $$("#wishes-grid .wish-card");
    cards.forEach((c) => c.classList.remove("spotlight"));
    const pick = cards[Math.floor(Math.random() * cards.length)];
    pick.classList.add("flipped", "spotlight");
    pick.setAttribute("aria-pressed", "true");
    syncWishesToggleButton();
    pick.scrollIntoView({ behavior: "smooth", block: "center" });
    playSparkleChime();
  });

  // Letter instant reveal
  $("#letter-skip-btn").addEventListener("click", finishLetterImmediately);

  // Lightbox controls
  $("#lb-close").addEventListener("click", closeLightbox);
  $("#lb-prev").addEventListener("click", () => stepLightbox(-1));
  $("#lb-next").addEventListener("click", () => stepLightbox(1));
  $("#lightbox").addEventListener("click", (e) => {
    if (e.target.id === "lightbox") closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if ($("#lightbox").classList.contains("hidden")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Touch swipe on lightbox
  let touchStartX = 0;
  $("#lightbox").addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true }
  );
  $("#lightbox").addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) stepLightbox(dx > 0 ? -1 : 1);
    },
    { passive: true }
  );
}

/* =====================================================================
   Lightbox
   ===================================================================== */
function openLightbox(index) {
  activePhotoIndex = index;
  updateLightboxView();
  $("#lightbox").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  $("#lightbox").classList.add("hidden");
  document.body.style.overflow = "";
}

function stepLightbox(delta) {
  activePhotoIndex =
    (activePhotoIndex + delta + filteredPhotos.length) % filteredPhotos.length;
  updateLightboxView();
}

function updateLightboxView() {
  const item = filteredPhotos[activePhotoIndex];
  $("#lb-img").src = item.src;
  $("#lb-img").alt = item.title;
  $("#lb-counter").textContent = `${activePhotoIndex + 1} / ${filteredPhotos.length}`;
  $("#lb-title").textContent = item.title;
  $("#lb-note").textContent = item.note;
}

/* =====================================================================
   Birthday Cake & Mic Blow Detection
   ===================================================================== */
function extinguishCandle(candle) {
  if (!candle.classList.contains("lit")) return;
  candle.classList.remove("lit");
  candle.classList.add("smoking");
  setTimeout(() => candle.classList.remove("smoking"), 1700);

  candlesBlown = $$("#candles-row .candle:not(.lit)").length;
  const total = $$("#candles-row .candle").length;
  if (candlesBlown >= total) {
    onAllCandlesBlown();
  }
}

function blowAllCandles() {
  const lit = $$("#candles-row .candle.lit");
  lit.forEach((c, idx) => {
    setTimeout(() => extinguishCandle(c), idx * 140);
  });
}

function onAllCandlesBlown() {
  $(".cake-shell").classList.add("blown");
  $("#wish-banner").classList.remove("hidden");
  $("#blow-all-btn").classList.add("hidden");
  $("#mic-btn").classList.add("hidden");
  $("#relight-btn").classList.remove("hidden");
  $("#cake-instruction").textContent =
    "Semua lilin sudah padam. Semoga doa baikmu untuk usia ke-24 terkabul.";
  $("#mic-status").textContent = "";
  launchConfetti(140);
  playCelebrationChord();
}

function relightCandles() {
  $$("#candles-row .candle").forEach((c) => {
    c.classList.add("lit");
    c.classList.remove("smoking");
  });
  candlesBlown = 0;
  $(".cake-shell").classList.remove("blown");
  $("#wish-banner").classList.add("hidden");
  $("#blow-all-btn").classList.remove("hidden");
  $("#mic-btn").classList.remove("hidden");
  $("#relight-btn").classList.add("hidden");
  $("#cake-instruction").textContent =
    "Pejamkan mata sejenak, panjatkan satu doa paling tulus di hatimu, lalu sentuh setiap nyala lilin atau tekan tombol di bawah.";
}

async function enableMicBlow() {
  const status = $("#mic-status");
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    status.textContent = "Browser ini tidak mendukung mikrofon — cukup sentuh lilin atau tekan 'Tiup Semua Lilin'.";
    return;
  }
  status.textContent = "Izinkan mikrofon, lalu tiup pelan ke arah HP/laptop...";
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const src = ctx.createMediaStreamSource(stream);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    src.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);

    let frames = 0;
    const check = () => {
      if ($$("#candles-row .candle.lit").length === 0) {
        stream.getTracks().forEach((t) => t.stop());
        ctx.close();
        return;
      }
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      if (avg > 48) {
        frames += 1;
        if (frames > 3) {
          blowAllCandles();
          stream.getTracks().forEach((t) => t.stop());
          ctx.close();
          return;
        }
      } else {
        frames = Math.max(0, frames - 1);
      }
      requestAnimationFrame(check);
    };
    check();
  } catch {
    status.textContent = "Akses mikrofon tidak aktif — tidak apa-apa, tekan 'Tiup Semua Lilin' saja ya!";
  }
}

/* =====================================================================
   Typewriter Letter
   ===================================================================== */
function startLetterTypewriter() {
  if (letterStarted) return;
  letterStarted = true;
  const container = $("#letter-body");
  container.innerHTML = "";

  let pIdx = 0;
  let charIdx = 0;
  let pEl = document.createElement("p");
  const caret = document.createElement("span");
  caret.className = "caret";
  container.appendChild(pEl);
  pEl.appendChild(caret);

  const step = () => {
    const text = CONFIG.letterParagraphs[pIdx];
    if (charIdx < text.length) {
      caret.insertAdjacentText("beforebegin", text.charAt(charIdx));
      charIdx += 1;
      const delay = /[.,—]/.test(text.charAt(charIdx - 1)) ? 65 : 22;
      letterTimer = setTimeout(step, delay);
    } else if (pIdx < CONFIG.letterParagraphs.length - 1) {
      pIdx += 1;
      charIdx = 0;
      pEl = document.createElement("p");
      container.appendChild(pEl);
      pEl.appendChild(caret);
      letterTimer = setTimeout(step, 260);
    } else {
      caret.remove();
      $("#letter-skip-btn").classList.add("hidden");
    }
  };
  step();
}

function finishLetterImmediately() {
  letterStarted = true;
  if (letterTimer) clearTimeout(letterTimer);
  $("#letter-body").innerHTML = CONFIG.letterParagraphs
    .map((p) => `<p>${p}</p>`)
    .join("");
  $("#letter-skip-btn").classList.add("hidden");
}

/* =====================================================================
   Scroll Reveal Observer
   ===================================================================== */
function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          if (entry.target.classList.contains("letter-card")) {
            startLetterTypewriter();
          }
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  $$(".reveal").forEach((el) => observer.observe(el));
}

/* =====================================================================
   Gentle Music Box (Web Audio API) + Custom MP3 Support
   ===================================================================== */
function ensureAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playMusicBoxNote(freq, startTime, duration = 0.72, gainVal = 0.055) {
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  overtone.type = "triangle";
  osc.frequency.setValueAtTime(freq, startTime);
  overtone.frequency.setValueAtTime(freq * 2, startTime);

  const overGain = ctx.createGain();
  overGain.gain.setValueAtTime(0.18, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(gainVal, startTime + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  overtone.connect(overGain);
  overGain.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  overtone.start(startTime);
  osc.stop(startTime + duration + 0.04);
  overtone.stop(startTime + duration + 0.04);
}

// Gentle Happy Birthday melody in F major (music-box register)
const HBD_MELODY = [
  [349.23, 0.42], [349.23, 0.24], [392.0, 0.68], [349.23, 0.68], [466.16, 0.68], [440.0, 1.25],
  [349.23, 0.42], [349.23, 0.24], [392.0, 0.68], [349.23, 0.68], [523.25, 0.68], [466.16, 1.25],
  [349.23, 0.42], [349.23, 0.24], [698.46, 0.68], [587.33, 0.68], [466.16, 0.68], [440.0, 0.68], [392.0, 1.15],
  [622.25, 0.42], [622.25, 0.24], [587.33, 0.68], [466.16, 0.68], [523.25, 0.68], [466.16, 1.45]
];

function scheduleMelodyLoop() {
  if (!musicPlaying) return;
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  let t = ctx.currentTime + 0.08;
  HBD_MELODY.forEach(([freq, beat]) => {
    playMusicBoxNote(freq, t, Math.max(0.65, beat * 1.15), 0.048);
    t += beat * 0.85;
  });
  const totalMs = (t - ctx.currentTime + 0.9) * 1000;
  melodyLoopTimer = setTimeout(scheduleMelodyLoop, totalMs);
}

function toggleMusic(play) {
  const btn = $("#music-toggle");
  const label = $("#music-label");
  const customAudio = $("#custom-audio");

  if (CONFIG.customMusicUrl) {
    if (!customAudio.src) customAudio.src = CONFIG.customMusicUrl;
    if (play) {
      customAudio
        .play()
        .then(() => {
          musicPlaying = true;
          btn.classList.add("playing");
          label.textContent = "Jeda";
        })
        .catch(() => {
          musicPlaying = false;
        });
    } else {
      customAudio.pause();
      musicPlaying = false;
      btn.classList.remove("playing");
      label.textContent = "Musik";
    }
    return;
  }

  if (play) {
    musicPlaying = true;
    btn.classList.add("playing");
    label.textContent = "Jeda";
    if (melodyLoopTimer) clearTimeout(melodyLoopTimer);
    scheduleMelodyLoop();
  } else {
    musicPlaying = false;
    btn.classList.remove("playing");
    label.textContent = "Musik";
    if (melodyLoopTimer) clearTimeout(melodyLoopTimer);
  }
}

function playSparkleChime() {
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    playMusicBoxNote(f, t + i * 0.07, 0.75, 0.036);
  });
}

function playCelebrationChord() {
  const ctx = ensureAudioCtx();
  if (!ctx) return;
  const t = ctx.currentTime;
  [349.23, 440.0, 523.25, 698.46, 880.0].forEach((f, i) => {
    playMusicBoxNote(f, t + i * 0.055, 1.4, 0.042);
  });
}

/* =====================================================================
   Ambient Golden Dust Canvas
   ===================================================================== */
function initDustCanvas() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canvas = $("#dust-canvas");
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  const particles = [];

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  for (let i = 0; i < 34; i += 1) {
    particles.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.4 + 0.9,
      vy: -(Math.random() * 0.28 + 0.08),
      vx: (Math.random() - 0.5) * 0.2,
      a: Math.random() * 0.45 + 0.15
    });
  }

  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -8) {
        p.y = h + 8;
        p.x = Math.random() * w;
      }
      if (p.x < -8) p.x = w + 8;
      if (p.x > w + 8) p.x = -8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(217, 155, 96, ${p.a})`;
      ctx.fill();
    });
    requestAnimationFrame(tick);
  };
  tick();
}

/* =====================================================================
   Confetti Burst Canvas
   ===================================================================== */
const confettiPieces = [];
let confettiRunning = false;

function launchConfetti(count = 80) {
  const canvas = $("#confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const palette = ["#f2be97", "#c97a54", "#d9a066", "#c77f86", "#fff1e0", "#e8b48a"];
  for (let i = 0; i < count; i += 1) {
    confettiPieces.push({
      x: Math.random() * canvas.width,
      y: -10 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 4.2,
      vy: Math.random() * 3.2 + 2.4,
      size: Math.random() * 7 + 5,
      color: palette[Math.floor(Math.random() * palette.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.22,
      alpha: 1
    });
  }

  if (confettiRunning) return;
  confettiRunning = true;

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = confettiPieces.length - 1; i >= 0; i -= 1) {
      const p = confettiPieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.045;
      p.rot += p.vRot;
      if (p.y > canvas.height + 24) {
        confettiPieces.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.62);
      ctx.restore();
    }
    if (confettiPieces.length > 0) {
      requestAnimationFrame(animate);
    } else {
      confettiRunning = false;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };
  animate();
}

document.addEventListener("DOMContentLoaded", init);
