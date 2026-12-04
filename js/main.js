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
  // Setiap entri: [tahun, peran, sorot?]. Foto kegiatan ada di galeri "Momen dalam perjalanan" (index.html).
  const TL = [
    ["2022", "Mulai kuliah di Fakultas Ilahiyat, Ankara University, sebagai penerima beasiswa Türkiye Diyanet Vakfı"],
    ["2023", "Ketua Panitia Penyambutan Mahasiswa Baru PPI Ankara"],
    ["2023–2024", "Anggota Tim Pers PPI Turki"],
    ["2023–2024", "Departemen Sosial dan Pengabdian Masyarakat PPI Ankara"],
    ["2024", 'Ketua Pelaksana dan Koordinator "Kajian Inspiratif" bersama Ustadz Hanan Attaki, Ankara'],
    ["Jul–Agu 2024", "Pertukaran pelajar Teologi, Ummul Qura University, Makkah"],
    ["2024–2025", "Wakil Direktur PPI Radio Türkiye"],
    ["2024–2025", "Ketua PPI Ankara", 1],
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
  document.querySelector(".tl").innerHTML = TL.map(
    ([y, r, h]) =>
      `<li class="${h ? "hi" : ""}"><div class="tl-row"><span class="y">${y}</span><span class="r">${esc(r)}</span></div></li>`,
  ).join("");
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

  // ===== Ilustrasi hubungan PPI Turki: tombol membuka diagram, lingkaran tengah membuka tiga pilar =====
  const diamRM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hub = document.querySelector(".hub");
  if (hub) {
    const buka = hub.querySelector(".hub-open");
    const fig = document.getElementById("hubFig");
    const tip = document.getElementById("hubTip");
    const pusat = hub.querySelector(".hub-c");
    const pilar = document.getElementById("pilarList");
    // tanpa JavaScript semuanya tetap terlihat; dengan JavaScript disembunyikan sampai diketuk
    fig.hidden = tip.hidden = pilar.hidden = true;
    buka.addEventListener("click", () => {
      const v = buka.getAttribute("aria-expanded") !== "true";
      buka.setAttribute("aria-expanded", String(v));
      buka.textContent = v ? "Sembunyikan ilustrasi" : "Lihat hubungan PPI Turki";
      fig.hidden = tip.hidden = !v;
      // menyembunyikan ilustrasi juga menutup tiga pilar yang sedang terbuka
      if (!v && pusat.getAttribute("aria-expanded") === "true") pusat.click();
      // kelas .buka dipasang setelah elemen tampil agar animasinya berjalan
      requestAnimationFrame(() => requestAnimationFrame(() => hub.classList.toggle("buka", v)));
      // saat dibuka, gulir agar ilustrasi mengisi layar dari atas
      if (v) hub.scrollIntoView({ behavior: diamRM ? "auto" : "smooth", block: "start" });
    });
    pusat.addEventListener("click", () => {
      const v = pusat.getAttribute("aria-expanded") !== "true";
      pusat.setAttribute("aria-expanded", String(v));
      pilar.hidden = !v;
      tip.textContent = v
        ? "Ketuk PPI Turki lagi untuk menutup tiga pilar."
        : "Ketuk PPI Turki untuk melihat tiga pilar gagasan.";
      if (v) pilar.scrollIntoView({ behavior: diamRM ? "auto" : "smooth", block: "nearest" });
    });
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

  // ===== Slideshow "Momen dalam perjalanan": satu foto per slide, keterangan muncul saat foto diketuk =====
  const momen = document.querySelector(".momen-grid");
  if (momen) {
    const figs = [...momen.querySelectorAll("figure")];
    const geser = diamRM ? "auto" : "smooth";
    momen.classList.add("momen-show");
    momen.setAttribute("tabindex", "0");
    momen.setAttribute("role", "region");
    momen.setAttribute("aria-roledescription", "slideshow");
    momen.setAttribute("aria-label", "Momen dalam perjalanan");
    const bingkai = document.createElement("div");
    bingkai.className = "momen-bingkai";
    momen.before(bingkai);
    bingkai.append(momen);
    const tombol = (cls, label, isi) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = cls;
      b.setAttribute("aria-label", label);
      b.innerHTML = isi;
      return b;
    };
    const prev = tombol("momen-nav prev", "Foto sebelumnya", "&#8249;");
    const next = tombol("momen-nav next", "Foto berikutnya", "&#8250;");
    bingkai.append(prev, next);
    const bawah = document.createElement("div");
    bawah.className = "momen-bawah";
    const hitung = document.createElement("span");
    hitung.className = "momen-hitung";
    hitung.setAttribute("aria-live", "polite");
    const titik = document.createElement("div");
    titik.className = "momen-titik";
    bawah.append(hitung, titik);
    bingkai.after(bawah);
    const dots = figs.map((f, i) => {
      const d = tombol("", `Foto ${i + 1}`, "");
      d.addEventListener("click", () => ke(i));
      titik.append(d);
      return d;
    });
    const tutupSemua = () =>
      figs.forEach((f) => {
        f.classList.remove("buka");
        const t = f.querySelector(".momen-tap");
        if (t) t.setAttribute("aria-expanded", "false");
      });
    figs.forEach((f, i) => {
      f.setAttribute("aria-label", `${i + 1} dari ${figs.length}`);
      const cap = f.querySelector("figcaption");
      if (!cap) return;
      cap.id = `momen-cap-${i}`;
      const t = tombol("momen-tap", "Tampilkan keterangan foto", "");
      t.setAttribute("aria-expanded", "false");
      t.setAttribute("aria-controls", cap.id);
      t.addEventListener("click", () => {
        const v = !f.classList.contains("buka");
        f.classList.toggle("buka", v);
        t.setAttribute("aria-expanded", String(v));
      });
      f.prepend(t);
    });
    let kini = 0;
    const tandai = () => {
      hitung.textContent = `${kini + 1} / ${figs.length}`;
      dots.forEach((d, i) => d.setAttribute("aria-current", String(i === kini)));
      prev.disabled = kini === 0;
      next.disabled = kini === figs.length - 1;
    };
    const ke = (i) => {
      i = Math.max(0, Math.min(figs.length - 1, i));
      momen.scrollTo({ left: i * momen.clientWidth, behavior: geser });
    };
    prev.addEventListener("click", () => ke(kini - 1));
    next.addEventListener("click", () => ke(kini + 1));
    momen.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") ke(kini - 1);
      if (e.key === "ArrowRight") ke(kini + 1);
    });
    momen.addEventListener(
      "scroll",
      () => {
        const i = Math.round(momen.scrollLeft / momen.clientWidth);
        if (i !== kini) {
          kini = i;
          tutupSemua();
          tandai();
        }
      },
      { passive: true },
    );
    tandai();
  }

  // ===== Visi interaktif: ketuk kata kunci untuk membaca maknanya =====
  const visi = document.querySelector(".visi");
  const visiArti = document.getElementById("visiArti");
  if (visi && visiArti) {
    const ARTI = [
      ["Relevan", "Berorientasi pada kepentingan pelajar, serta hadir secara kritis, objektif, dan konstruktif terhadap persoalan sosial, pendidikan, dan kemanusiaan.", 2],
      ["Egaliter", "Budaya organisasi yang berkeadilan dan kekeluargaan, bebas dari budaya feodal, sehingga setiap pelajar punya ruang aman untuk menyampaikan gagasan dan kritik.", 1],
      ["Independen", "Berintegritas dan nonpartisan, berlandaskan keterbukaan dan musyawarah mufakat.", 2],
      ["Berdaya guna", "Pemetaan potensi, pendampingan, pelatihan kepemimpinan, dan promosi karya pelajar ke jejaring yang lebih luas, bersama lembaga dan komunitas pelajar Indonesia maupun internasional.", 3],
    ];
    const kata = [...visi.querySelectorAll(".vk")];
    const misiList = document.querySelector(".misi");
    const misiLi = misiList ? [...misiList.children] : [];
    const awal = visiArti.innerHTML;
    const pilih = (i) => {
      kata.forEach((k, j) => k.setAttribute("aria-pressed", String(j === i)));
      misiLi.forEach((li, j) => li.classList.toggle("sorot", i >= 0 && j === ARTI[i][2] - 1));
      if (misiList) misiList.classList.toggle("ada-sorot", i >= 0);
      if (i < 0) {
        visiArti.innerHTML = awal;
      } else {
        const [k, a, m] = ARTI[i];
        visiArti.innerHTML = `<span class="va-k">${k}</span><p>${a}</p><a class="va-m" href="#misi-${m}">Dijabarkan dalam misi ${m} &darr;</a>`;
      }
      visiArti.classList.remove("ganti");
      void visiArti.offsetWidth;
      visiArti.classList.add("ganti");
    };
    kata.forEach((k, i) =>
      k.addEventListener("click", () => pilih(k.getAttribute("aria-pressed") === "true" ? -1 : i)),
    );
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (es) => es.forEach((e) => e.isIntersecting && (visi.classList.add("nyala"), io.disconnect())),
        { threshold: 0.6 },
      );
      io.observe(visi);
    } else visi.classList.add("nyala");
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
