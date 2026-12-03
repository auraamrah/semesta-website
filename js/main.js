{
  // ===== Warna berkas cahaya (sama dengan token di css/style.css) =====
  const C = {
    nila: "var(--b-nila)",
    magenta: "var(--b-magenta)",
    bata: "var(--b-bata)",
    jingga: "var(--b-jingga)",
    senja: "var(--b-senja)",
    kayu: "var(--b-kayu)",
  };

  // ===== Data linimasa "Jejak pengabdian" (sesuai CV Azra) =====
  // Setiap entri: [tahun, peran, sorot?, foto?]. Foto: { img, alt, cap }.
  // Entri tanpa foto menampilkan kotak placeholder sampai fotonya ditambahkan.
  const TL = [
    ["2022", "Mulai kuliah di Fakultas Ilahiyat, Ankara University, sebagai penerima beasiswa Türkiye Diyanet Vakfı"],
    ["2023", "Ketua Panitia Penyambutan Mahasiswa Baru PPI Ankara"],
    ["2023–2024", "Anggota Tim Pers PPI Turki"],
    ["2023–2024", "Departemen Sosial dan Pengabdian Masyarakat PPI Ankara"],
    ["2024", 'Ketua Pelaksana dan Koordinator "Kajian Inspiratif" bersama Ustadz Hanan Attaki, Ankara'],
    ["Jul–Agu 2024", "Pertukaran pelajar Teologi, Ummul Qura University, Makkah"],
    ["2024–2025", "Wakil Direktur PPI Radio Türkiye"],
    [
      "2024–2025",
      "Ketua PPI Ankara",
      1,
      {
        img: "images/kabinet-aksara-kita.jpg",
        alt: "Foto bersama pengurus kabinet Aksara Kita PPI Ankara berpakaian hitam, membentuk simbol tangan yang sama.",
        cap: "Kabinet Aksara Kita, PPI Ankara 2024–2025.",
      },
    ],
    ["2025–2026", "Anggota Divisi Hubungan Luar Negeri MUSDAV GENÇ (Uluslararası Müslüman Topluluklarla Dayanışma Vakfı)"],
    ["2026–kini", "Anggota Dewan Pengurus Mavi Kubbe Uluslararası Öğrenciler Derneği"],
  ];

  // ===== Data "Prestasi dan sertifikat" =====
  const PR = [
    [
      "2018",
      "Juara 1 lomba kuis tingkat nasional, perkemahan pramuka di Pondok Modern Darussalam Gontor",
    ],
    [
      "2019",
      "Juara 1 lomba desain logo se-Jawa dan Bali, perkemahan pramuka di Pondok Pesantren Darul Muttaqin",
    ],
    ["2024", "Sertifikat kursus bahasa Arab, Ummul Qura University"],
  ];

  // ===== Menampilkan linimasa dan prestasi ke halaman =====
  const esc = (s) =>
    s.replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );
  document.querySelector(".tl").innerHTML = TL.map(([y, r, h, f], i) => {
    const row = `<span class="y">${y}</span><span class="r">${esc(r)}</span>`;
    const isi = f
      ? `<figure><img src="${f.img}" alt="${esc(f.alt || "")}" loading="lazy" decoding="async"><figcaption>${esc(f.cap || "")}</figcaption></figure>`
      : `<div class="tl-ph" role="img" aria-label="Foto belum tersedia"><span>Foto menyusul</span></div>`;
    return `<li class="has-story ${h ? "hi" : ""}"><button class="tl-row tl-btn" type="button" aria-expanded="false" aria-controls="tl-foto-${i}" id="tl-btn-${i}">${row}<span class="tl-plus" aria-hidden="true"></span></button><div class="tl-panel" id="tl-foto-${i}" role="region" aria-labelledby="tl-btn-${i}" hidden>${isi}</div></li>`;
  }).join("");
  document.querySelectorAll(".tl-btn").forEach((btn) =>
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      document.getElementById(btn.getAttribute("aria-controls")).hidden = open;
    }),
  );
  const prEl = document.querySelector(".pr");
  if (prEl)
    prEl.innerHTML = PR.map(
      ([y, r]) => `<li><span class="y">${y}</span><span class="r">${esc(r)}</span></li>`,
    ).join("");

  // ===== Ilustrasi berkas cahaya (SVG) di hero, potret, dan bagian ajakan =====
  const beam = (W, H, a, y, t, col, op) => {
    const r = (a * Math.PI) / 180,
      dx = Math.cos(r),
      dy = Math.sin(r),
      nx = -dy,
      ny = dx,
      L = W + H,
      cx = W / 2,
      cy = y * H,
      h = t / 2;
    const p = [
      [cx - dx * L + nx * h, cy - dy * L + ny * h],
      [cx + dx * L + nx * h, cy + dy * L + ny * h],
      [cx + dx * L - nx * h, cy + dy * L - ny * h],
      [cx - dx * L - nx * h, cy - dy * L - ny * h],
    ];
    return `<polygon points="${p.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" ")}" style="fill:${col}" opacity="${op}"/>`;
  };
  // Asterisk tema Merdeka: 4 batang bersilang (8 lengan), seperti di poster
  const RODS = [0, 45, 90, 135]
    .map((r) => `<rect x="-11" y="-50" width="22" height="100" transform="rotate(${r})"/>`)
    .join("");
  const asterisk = (W, H, [x, y, k, rot]) => {
    const m = Math.min(W, H);
    return `<g transform="translate(${(x * W).toFixed(1)},${(y * H).toFixed(1)}) rotate(${rot}) scale(${((k * m) / 50).toFixed(3)})"><g class="putar">${RODS}</g></g>`;
  };
  const scene = (id, beams, bg, stars = []) => {
    const el = document.getElementById(id);
    if (!el) return;
    const draw = () => {
      const W = el.clientWidth || 800,
        H = el.clientHeight || 600,
        u = Math.max(H, W * 0.55);
      el.innerHTML = `<svg width="${W}" height="${H}" aria-hidden="true"><defs><filter id="gr${id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .08 0"/></filter><filter id="gl${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur in="SourceGraphic" stdDeviation="14" result="b"/><feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 .45 0" result="g"/><feGaussianBlur in="SourceGraphic" stdDeviation=".7" result="s"/><feMerge><feMergeNode in="g"/><feMergeNode in="s"/></feMerge></filter></defs><rect width="100%" height="100%" style="fill:${bg || "var(--malam)"}"/><g class="bm" style="mix-blend-mode:screen">${beams.map((b) => beam(W, H, b[0], b[1], b[2] * u, C[b[3]], b[4])).join("")}</g><rect class="gr" width="100%" height="100%" filter="url(#gr${id})"/><g class="ast" filter="url(#gl${id})">${stars.map((a) => asterisk(W, H, a)).join("")}</g></svg>`;
    };
    const ro = new ResizeObserver(draw);
    ro.observe(el);
    draw();
  };
  scene("heroFig", [
    [-14, 0.1, 0.11, "senja", 0.75],
    [-9, 0.25, 0.13, "nila", 0.8],
    [-4, 0.31, 0.07, "magenta", 0.7],
    [18, 0.4, 0.1, "jingga", 0.7],
    [-22, 0.55, 0.09, "bata", 0.75],
    [9, 0.66, 0.12, "magenta", 0.55],
    [-7, 0.8, 0.09, "kayu", 0.6],
    [14, 0.93, 0.1, "senja", 0.5],
  ], undefined, [
    // asterisk tema Merdeka: [x, y, ukuran, rotasi]; x dan y dalam pecahan lebar dan tinggi
    [0.04, 0.1, 0.2, 10],
    [0.97, 0.42, 0.15, -8],
    [0.68, 1.02, 0.13, 20],
  ]);
  scene(
    "portraitFig",
    [
      [-30, 0.25, 0.16, "nila", 0.8],
      [20, 0.45, 0.14, "magenta", 0.7],
      [-12, 0.68, 0.15, "senja", 0.75],
      [35, 0.85, 0.1, "jingga", 0.6],
    ],
    "var(--malam2)",
  );
  scene("joinFig", [
    [-10, 0.2, 0.14, "nila", 0.8],
    [12, 0.5, 0.12, "senja", 0.7],
    [-18, 0.78, 0.12, "magenta", 0.7],
  ], undefined, [
    [0.93, 0.12, 0.16, 15],
    [0.06, 0.95, 0.12, -10],
  ]);

  // ===== Tombol tampilkan/sembunyikan catatan developer =====
  const tg = document.getElementById("tg");
  const set = (v) => {
    document.body.classList.toggle("clean", v);
    tg.textContent = v ? "Tampilkan catatan developer" : "Sembunyikan catatan developer";
    try {
      localStorage.setItem("semesta-clean", v ? "1" : "0");
    } catch (e) {}
  };
  let start = false;
  try {
    start = localStorage.getItem("semesta-clean") === "1";
  } catch (e) {}
  set(start);
  tg.addEventListener("click", () => set(!document.body.classList.contains("clean")));

  // ===== Tombol bagikan (WhatsApp dan menu bagikan) =====
  const url = location.href.split("#")[0];
  const pesan =
    "SEMESTA, gagasan Azra untuk PPI Turki 2027–2028: setara bergerak, bersama berdampak. Baca selengkapnya:";
  const wa = document.getElementById("waBtn");
  if (wa) wa.href = "https://wa.me/?text=" + encodeURIComponent(pesan + " " + url);
  const sb = document.getElementById("shareBtn"),
    msg = document.getElementById("shareMsg");
  if (sb)
    sb.addEventListener("click", async () => {
      if (navigator.share) {
        try {
          await navigator.share({ title: "semesta", text: pesan, url });
        } catch (e) {}
        return;
      }
      try {
        await navigator.clipboard.writeText(url);
        msg.textContent =
          "Tautan disalin. Tinggal tempel di Instagram, Telegram, atau grup mana pun.";
      } catch (e) {
        msg.textContent = "Salin tautan ini: " + url;
      }
    });

  // ===== Garis linimasa: dimulai di titik pertama dan berakhir tepat di titik terakhir =====
  const tlEl = document.querySelector(".tl");
  if (tlEl && tlEl.children.length) {
    const ukur = () => {
      const r = tlEl.getBoundingClientRect(),
        y0 = tlEl.firstElementChild.querySelector(".y").getBoundingClientRect(),
        y1 = tlEl.lastElementChild.querySelector(".y").getBoundingClientRect();
      tlEl.style.setProperty("--tl-a", (y0.top + y0.height / 2 - r.top).toFixed(1) + "px");
      tlEl.style.setProperty("--tl-b", (r.bottom - (y1.top + y1.height / 2)).toFixed(1) + "px");
    };
    new ResizeObserver(ukur).observe(tlEl);
    ukur();
    if (document.fonts) document.fonts.ready.then(ukur);
  }

  // ===== Kartu balik "Mengapa sekarang": depan = masalah, belakang = jawaban SEMESTA =====
  document.querySelectorAll(".flip").forEach((card) => {
    const btn = card.querySelector(".flip-btn");
    const [depan, belakang] = card.querySelectorAll(".face");
    btn.addEventListener("click", () => {
      const balik = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(balik));
      card.classList.toggle("dibalik", balik);
      depan.setAttribute("aria-hidden", String(balik));
      belakang.setAttribute("aria-hidden", String(!balik));
    });
  });

  // ===== Animasi muncul saat digulir (mati bila pengguna memilih kurangi gerakan) =====
  const diam = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!diam && "IntersectionObserver" in window) {
    document.documentElement.classList.add("anim");
    const sel =
      "section .k,section h2,.quote,.body>p,.verb,.flip,.closing,.visi,.misi li,.pillar,.proof,#gagasan details,.portrait,.gallery figure,.fact,.act-card,section .lead,#azra p";
    const els = [...document.querySelectorAll(sel)].filter(
      (e) => !e.closest(".hero,.essay,.proof,.act-card") || e.matches(".proof,.act-card"),
    );
    els.forEach((e) => {
      e.classList.add("rv");
      const sib = [...e.parentElement.children].filter((x) => x.classList.contains("rv"));
      e.style.setProperty("--i", Math.min(sib.indexOf(e), 5));
    });
    const tl = document.querySelector(".tl");
    if (tl) [...tl.children].forEach((li, i) => li.style.setProperty("--i", i));
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((x) => {
          if (x.isIntersecting) {
            x.target.classList.add("in");
            io.unobserve(x.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );
    els.forEach((e) => io.observe(e));
    if (tl) io.observe(tl);
  }

  // ===== Hitung mundur pemungutan suara (waktu Turki, UTC+3) =====
  const cd = document.getElementById("countdown");
  if (cd) {
    const MULAI = new Date("2027-01-01T00:00:00+03:00").getTime();
    const SELESAI = new Date("2027-01-03T00:00:00+03:00").getTime();
    const pesan = cd.querySelector(".cd-msg");
    const isi = (u, v) => (cd.querySelector(`[data-u="${u}"]`).textContent = String(v).padStart(2, "0"));
    const tik = () => {
      const now = Date.now();
      if (now >= MULAI) {
        cd.classList.add("selesai");
        pesan.hidden = false;
        pesan.textContent =
          now < SELESAI ? "Pemungutan suara sedang berlangsung. Gunakan hak pilihmu!" : "Pemungutan suara telah selesai. Terima kasih sudah ikut bergerak.";
        return false;
      }
      let t = Math.floor((MULAI - now) / 1000);
      isi("d", Math.floor(t / 86400));
      isi("h", Math.floor((t % 86400) / 3600));
      isi("m", Math.floor((t % 3600) / 60));
      isi("s", t % 60);
      return true;
    };
    if (tik()) {
      const id = setInterval(() => {
        if (!tik()) clearInterval(id);
      }, 1000);
    }
  }

  // ===== Pilihan tema: Senja (bawaan) dan Merdeka, disimpan di perangkat pengunjung =====
  const temaBtns = document.querySelectorAll(".theme button");
  const pasangTema = (t) => {
    if (t === "merdeka") document.documentElement.setAttribute("data-theme", "merdeka");
    else document.documentElement.removeAttribute("data-theme");
    temaBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.t === (t || "senja"))));
    try {
      localStorage.setItem("semesta-tema", t);
    } catch (e) {}
  };
  let temaAwal = "senja";
  try {
    temaAwal = localStorage.getItem("semesta-tema") || "senja";
  } catch (e) {}
  pasangTema(temaAwal);
  temaBtns.forEach((b) => b.addEventListener("click", () => pasangTema(b.dataset.t)));
}
