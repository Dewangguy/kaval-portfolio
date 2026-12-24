/* ==========================================================================
   KAVAL — app.js
   Semua halaman dirender dari window.KAVAL (assets/js/data.js).
   Tanpa framework, tanpa build step.
   ========================================================================== */
(function () {
  'use strict';

  var D = window.KAVAL;
  var page = document.body.getAttribute('data-page') || 'home';
  var app = document.getElementById('app');

  /* ---------- ikon ---------- */
  var ICON = {
    arrow: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><path d="M3.5 12.5l9-9M5 3.5h7.5V11"/></svg>',
    down: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true"><path d="M8 2.5v11M3.5 9l4.5 4.5L12.5 9"/></svg>'
  };

  /* ---------- util ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  var EAGER = /[?&]eager=1/.test(window.location.search); /* untuk QA tangkapan layar penuh */
  function pic(name, alt, cls, lazy) {
    if (EAGER) lazy = false;
    return '<picture>' +
      '<source type="image/webp" srcset="assets/img/' + name + '.webp">' +
      '<img src="assets/img/' + name + '.jpg" alt="' + esc(alt) + '"' +
      (cls ? ' class="' + cls + '"' : '') +
      ' width="1200" height="900" loading="' + (lazy === false ? 'eager' : 'lazy') + '" decoding="async">' +
      '</picture>';
  }
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- header ---------- */
  function renderHeader() {
    var h = document.getElementById('site-header');
    var links = [
      ['index.html', 'Beranda', 'home'],
      ['work.html', 'Karya', 'work'],
      ['index.html#studio', 'Studio', 'studio'],
      ['index.html#layanan', 'Layanan', 'layanan'],
      ['index.html#jurnal', 'Jurnal', 'jurnal'],
      ['index.html#kontak', 'Kontak', 'kontak']
    ];
    h.className = 'site-header';
    h.innerHTML =
      '<div class="wrap header-inner">' +
        '<a class="brand" href="index.html" aria-label="KAVAL — beranda"><i></i>KAVAL<small>studio</small></a>' +
        '<nav class="nav" aria-label="Navigasi utama">' +
          links.map(function (l) {
            return '<a href="' + l[0] + '"' + (l[2] === page ? ' aria-current="page"' : '') + '>' + l[1] + '</a>';
          }).join('') +
        '</nav>' +
        '<div class="header-cta">' +
          '<a class="btn btn-red" href="index.html#kontak">Mulai proyek ' + ICON.arrow + '</a>' +
          '<button class="burger" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>' +
        '</div>' +
      '</div>';

    var mm = document.getElementById('mobile-menu');
    mm.className = 'mobile-menu';
    mm.id = 'mobile-menu';
    mm.setAttribute('aria-hidden', 'true');
    mm.innerHTML =
      '<nav aria-label="Navigasi ponsel">' +
        links.map(function (l, i) {
          return '<a href="' + l[0] + '"><span>0' + (i + 1) + '</span>' + l[1] + '</a>';
        }).join('') +
      '</nav>' +
      '<div class="mobile-menu-foot"><span>' + esc(D.studio.kota) + '</span><span>' + esc(D.studio.email) + '</span></div>';

    var burger = qs('.burger', h);
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
      mm.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
    qsa('a', mm).forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        burger.setAttribute('aria-expanded', 'false');
        mm.setAttribute('aria-hidden', 'true');
      });
    });

    var onScroll = function () {
      h.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    var f = document.getElementById('site-footer');
    f.className = 'site-footer';
    f.innerHTML =
      '<div class="wrap">' +
        '<div class="footer-mark">' +
          '<div class="fm-word">KAVA<i>L</i></div>' +
          '<div class="fm-note">Studio web design untuk merek yang ingin menjelaskan diri dengan benar.</div>' +
        '</div>' +
        '<div class="footer-cols">' +
          '<div><h5>Studio</h5><p>' + esc(D.studio.kota) + '. Bekerja jarak jauh untuk klien di seluruh Indonesia, dengan sesi luring di Jawa Timur bila diperlukan.</p></div>' +
          '<div><h5>Halaman</h5><ul>' +
            '<li><a href="index.html">Beranda</a></li>' +
            '<li><a href="work.html">Karya</a></li>' +
            '<li><a href="index.html#layanan">Layanan</a></li>' +
            '<li><a href="index.html#jurnal">Jurnal</a></li>' +
          '</ul></div>' +
          '<div><h5>Kontak</h5><ul>' +
            '<li><a href="mailto:' + esc(D.studio.email) + '">' + esc(D.studio.email) + '</a></li>' +
            '<li><a href="' + esc(D.studio.waLink) + '" rel="noopener">' + esc(D.studio.wa) + '</a></li>' +
            '<li><a href="' + esc(D.studio.ig) + '" rel="noopener">Instagram</a></li>' +
            '<li><a href="' + esc(D.studio.li) + '" rel="noopener">LinkedIn</a></li>' +
          '</ul></div>' +
          '<div><h5>Jam kerja</h5><p>' + esc(D.studio.jam) + '</p></div>' +
        '</div>' +
        '<div class="footer-bar">' +
          '<span>© <span data-year></span> KAVAL Studio</span>' +
          '<span>Dibangun dengan HTML, CSS, satu file data</span>' +
          '<a href="#top">Kembali ke atas ' + ICON.arrow + '</a>' +
        '</div>' +
        '<p class="footer-disclaimer">Situs ini adalah portofolio contoh. Nama merek, angka, dan kutipan klien di dalamnya adalah ilustrasi untuk memperlihatkan cara kerja dan keluaran studio.</p>' +
      '</div>';
    qsa('[data-year]', f).forEach(function (n) { n.textContent = new Date().getFullYear(); });
  }

  /* ---------- ticker ---------- */
  function tickerHTML(items, theme) {
    var group = items.map(function (n) {
      return '<span class="t-name">' + esc(n) + '</span><span class="sep" aria-hidden="true">✳</span>';
    }).join('');
    return '<div class="ticker ' + (theme || '') + '" aria-label="Sebagian klien kami"><div class="ticker-track">' + group + '</div><div class="ticker-track" aria-hidden="true">' + group + '</div></div>';
  }

  /* ======================================================================
     BERANDA
     ====================================================================== */
  function renderHome() {
    var feature = D.works[0];
    var others = D.works.slice(1);
    var html = '';

    /* hero */
    html +=
      '<section class="hero s-dark" id="top">' +
        '<div class="wrap">' +
          '<div class="hero-grid">' +
            '<div class="hero-copy">' +
              '<div>' +
                '<div class="hero-label mono" data-reveal="fade"><span>Portofolio studio</span><span>—</span><span>' + esc(D.studio.kota) + '</span><span>—</span><span>Sejak 2021</span></div>' +
                '<h1 class="display" data-reveal><span>Situs yang</span><span>menjelaskan bisnis.</span><span><em>bukan sekadar</em></span><span>memajang produk.</span></h1>' +
                '<p class="hero-deck" data-reveal style="--d:120ms">Kami studio web design yang mengkhususkan diri pada <strong>company profile</strong>: struktur, naskah, desain, dan front-end untuk merek yang produknya sudah bagus tapi situsnya belum bisa bercerita.</p>' +
                '<div class="hero-actions" data-reveal style="--d:200ms">' +
                  '<a class="btn btn-red" href="#karya">Lihat studi kasus ' + ICON.arrow + '</a>' +
                  '<a class="btn btn-ghost" href="#kontak">Ceritakan proyekmu</a>' +
                '</div>' +
              '</div>' +
              '<div class="hero-facts" data-reveal="fade" style="--d:280ms">' +
                '<span><b>38</b> proyek</span><span><b>11</b> industri</span><span><b>0,9 dtk</b> median LCP</span><span><b>92%</b> klien kembali</span>' +
              '</div>' +
            '</div>' +
            '<div class="hero-media" data-reveal="right">' +
              pic('kaval-hero', 'Meja kerja gaming dengan monitor menyala, keyboard, dan mouse di bawah cahaya biru dan oranye', null, false) +
              '<span class="hero-tag">Studi kasus unggulan</span>' +
              '<div class="hero-card">' +
                '<div><div class="hc-title">VALO — gaming gear</div><div class="hc-meta">Company profile · 2026</div></div>' +
                '<a href="case.html?slug=' + feature.slug + '">Baca kasus ' + ICON.arrow + '</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    html += tickerHTML(D.clients);

    /* statement */
    html +=
      '<section class="statement s-paper" id="studio-intro">' +
        '<div class="wrap">' +
          '<span class="eyebrow" data-reveal="fade">Cara kami melihat masalahnya</span>' +
          '<h2 class="statement-q" data-reveal>' +
            '<span>Katalog menjawab <span class="q-muted">“apa yang ada”.</span></span>' +
            '<span>Company profile menjawab</span>' +
            '<span><span class="q-accent">“kenapa ini ada”.</span></span>' +
          '</h2>' +
          '<div class="statement-body">' +
            '<span class="sb-label mono muted" data-reveal="fade">Pendirian kami, 2021</span>' +
            '<div data-reveal style="--d:100ms">' +
              '<p>Hampir semua merek yang datang ke kami punya masalah yang sama: produknya jelas, situsnya tidak. Halaman produk berlimpah, tapi tidak ada tempat yang menjelaskan untuk siapa merek itu ada dan kenapa caranya berbeda.</p>' +
              '<p>Jadi kami tidak mulai dari moodboard. Kami mulai dari pertanyaan: kalau pelanggan cuma punya dua menit di situsmu, kalimat apa yang harus mereka ingat? Kalimat itu yang kami susun dulu, baru bentuknya.</p>' +
            '</div>' +
          '</div>' +
          '<ul class="checks">' +
            '<li data-reveal><span class="mono">01 / Urutan</span><b>Konteks dulu, spesifikasi terakhir</b></li>' +
            '<li data-reveal style="--d:80ms"><span class="mono">02 / Naskah</span><b>Kalimat ditulis sebelum kotak digambar</b></li>' +
            '<li data-reveal style="--d:160ms"><span class="mono">03 / Sistem</span><b>Satu arah visual, dipakai berulang</b></li>' +
            '<li data-reveal style="--d:240ms"><span class="mono">04 / Kecepatan</span><b>Di bawah 1 detik di ponsel menengah</b></li>' +
          '</ul>' +
        '</div>' +
      '</section>';

    /* karya */
    html +=
      '<section class="section s-paper" id="karya" style="padding-top:0">' +
        '<div class="wrap">' +
          '<div class="sec-head sec-head--row">' +
            '<span class="eyebrow" data-reveal="fade">Karya terpilih</span>' +
            '<h2 class="h2" data-reveal>Studi kasus, bukan galeri tangkapan layar.</h2>' +
            '<div class="sec-aside" data-reveal style="--d:100ms"><p>Tiap proyek kami tulis sebagai kasus: masalah, keputusan, apa yang diukur.</p><a class="text-link" href="work.html">Semua karya ' + ICON.arrow + '</a></div>' +
          '</div>' +

          '<article class="work-feature" data-reveal>' +
            '<a class="work-media" href="case.html?slug=' + feature.slug + '" aria-label="Baca studi kasus ' + esc(feature.title) + '">' +
              '<span class="wm-badge">Studi kasus unggulan</span>' +
              pic(feature.cover, feature.coverAlt) +
            '</a>' +
            '<div class="work-info">' +
              '<span class="work-index">' + feature.index + ' / ' + esc(feature.sector) + ' / ' + feature.year + '</span>' +
              '<h3 class="work-title"><a href="case.html?slug=' + feature.slug + '">' + esc(feature.title) + '</a></h3>' +
              '<p class="work-line">' + esc(feature.line) + '</p>' +
              '<ul class="metrics">' + feature.metrics.map(function (m) {
                return '<li><b>' + esc(m.value) + '</b><span>' + esc(m.label) + '</span></li>';
              }).join('') + '</ul>' +
              '<ul class="tags">' + feature.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
              '<a class="text-link" href="case.html?slug=' + feature.slug + '">Baca studi kasus ' + ICON.arrow + '</a>' +
            '</div>' +
          '</article>' +

          '<div class="work-pair">' +
            others.slice(0, 2).map(function (w, i) {
              return '<article class="work-card" data-reveal style="--d:' + (i * 90) + 'ms">' +
                '<a class="work-media" href="case.html?slug=' + w.slug + '" aria-label="Baca studi kasus ' + esc(w.title) + '">' + pic(w.cover, w.coverAlt) + '</a>' +
                '<div class="work-card-top"><h3><a href="case.html?slug=' + w.slug + '">' + esc(w.title) + '</a></h3><span class="work-index">' + w.index + ' / ' + w.year + '</span></div>' +
                '<p>' + esc(w.short) + '</p>' +
                '<div class="work-card-foot"><span class="metrics-inline">' + esc(w.metricInline) + '</span><a class="text-link" href="case.html?slug=' + w.slug + '">Baca kasus ' + ICON.arrow + '</a></div>' +
              '</article>';
            }).join('') +
          '</div>' +

          '<div class="work-more" data-reveal>' +
            others.slice(2).map(function (w) {
              return '<a class="work-row" href="case.html?slug=' + w.slug + '">' +
                '<span class="wr-idx">' + w.index + '</span>' +
                '<span class="wr-name">' + esc(w.title) + ' <span class="muted" style="font-weight:400;font-size:.55em;letter-spacing:0">— ' + esc(w.sector) + '</span></span>' +
                '<span class="wr-desc">' + esc(w.short) + '</span>' +
                '<span class="wr-cat">' + esc(w.catLabel) + '</span>' +
                '<span class="wr-year">' + w.year + '</span>' +
                '<span class="wr-arrow">' + ICON.arrow + '</span>' +
              '</a>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>';

    /* layanan */
    html +=
      '<section class="section s-dark" id="layanan">' +
        '<div class="wrap">' +
          '<div class="sec-head">' +
            '<span class="eyebrow" data-reveal="fade">Layanan</span>' +
            '<h2 class="h2" data-reveal>Empat pekerjaan. Satu hasil: situs yang bisa dipahami.</h2>' +
            '<div class="sec-aside" data-reveal style="--d:100ms"><p>Kami tidak mengerjakan semuanya. Kalau proyek butuh toko daring penuh atau aplikasi bergerak, kami bilang sejak awal.</p><a class="text-link" href="#kontak">Tanya cocok atau tidak ' + ICON.arrow + '</a></div>' +
          '</div>' +
          '<ol class="svc-list">' +
            D.layanan.map(function (s, i) {
              return '<li class="svc" data-reveal style="--d:' + (i * 70) + 'ms">' +
                '<span class="svc-num">' + s.num + '</span>' +
                '<h3 class="svc-title">' + esc(s.title) + '</h3>' +
                '<p class="svc-desc">' + esc(s.desc) + '</p>' +
                '<ul class="svc-out">' + s.out.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>' +
                '<span class="svc-time">' + esc(s.time) + '</span>' +
              '</li>';
            }).join('') +
          '</ol>' +
          '<div class="process">' +
            '<div class="process-head"><span class="eyebrow" data-reveal="fade">Cara kami bekerja</span><span class="mono muted" data-reveal="fade">Rata-rata 8–12 minggu dari mulai ke rilis</span></div>' +
            '<div class="process-grid">' +
              D.proses.map(function (p, i) {
                return '<div class="step" data-reveal style="--d:' + (i * 80) + 'ms">' +
                  '<span class="mono">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span>' +
                  '<h4>' + esc(p[0]) + '</h4><p>' + esc(p[1]) + '</p>' +
                  '<span class="step-time">' + esc(p[2] || 'Bersamaan') + '</span>' +
                '</div>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* studio */
    html +=
      '<section class="section s-paper" id="studio">' +
        '<div class="wrap">' +
          '<div class="studio-grid">' +
            '<div class="studio-copy">' +
              '<span class="eyebrow" data-reveal="fade">Studio</span>' +
              '<h2 class="h2" data-reveal>Tim kecil, sengaja.</h2>' +
              '<p data-reveal style="--d:80ms">KAVAL terdiri dari tiga orang: satu penulis dan peneliti, satu perancang antarmuka, satu pembangun front-end. Untuk tiap proyek kami menambah satu atau dua kolaborator sesuai kebutuhan — fotografer, penerjemah, atau ilustrator.</p>' +
              '<p data-reveal style="--d:140ms">Karena timnya kecil, tidak ada lapisan perantara. Orang yang menulis naskahnya adalah orang yang Anda ajak bicara di rapat pertama, dan orang yang menyerahkan berkas build.</p>' +
              '<ul class="values" data-reveal style="--d:200ms">' +
                '<li><b>Jujur soal lingkup</b><span>Kalau anggaran tidak cukup untuk hasil yang layak, kami katakan dan sarankan versi lebih kecil.</span></li>' +
                '<li><b>Berpihak pada pembaca</b><span>Situs dibuat untuk pengunjung yang sedang memutuskan, bukan untuk daftar penghargaan.</span></li>' +
                '<li><b>Bisa dirawat</b><span>Setiap serah terima disertai panduan agar tim Anda bisa memperbarui sendiri.</span></li>' +
              '</ul>' +
            '</div>' +
            '<figure class="studio-media" data-reveal="right">' +
              pic('studio-wide', 'Headphone hitam berlapis kain di atas permukaan gelap, dilihat dari atas', null, true) +
              '<figcaption><span>Studio, meja kerja</span><span>Surabaya — 2026</span></figcaption>' +
            '</figure>' +
          '</div>' +
          '<div class="stats">' +
            D.stats.map(function (s, i) {
              return '<div class="stat" data-reveal style="--d:' + (i * 80) + 'ms"><b data-count="' + esc(s[0]) + '">' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>';

    /* paket */
    html +=
      '<section class="section s-dark" id="paket">' +
        '<div class="wrap">' +
          '<div class="sec-head">' +
            '<span class="eyebrow" data-reveal="fade">Cara kerja sama</span>' +
            '<h2 class="h2" data-reveal>Tiga bentuk kerja sama.</h2>' +
            '<div class="sec-aside" data-reveal style="--d:100ms"><p>Angka di bawah adalah kisaran untuk memberi gambaran, bukan harga tetap. Setiap proyek dihitung setelah sesi pertama.</p></div>' +
          '</div>' +
          '<div class="plans">' +
            D.paket.map(function (p, i) {
              return '<div class="plan' + (p.featured ? ' is-featured' : '') + '" data-reveal style="--d:' + (i * 80) + 'ms">' +
                '<div class="plan-tag"><span>' + esc(p.tag) + '</span>' + (p.featured ? '<span class="pill">Sering dipilih</span>' : '') + '</div>' +
                '<h3>' + esc(p.name) + '</h3>' +
                '<div class="plan-price"><small>' + esc(p.priceLabel || 'Mulai dari') + '</small>' + esc(p.price) + (p.per ? '<span class="per">' + esc(p.per) + '</span>' : '') + '</div>' +
                '<p>' + esc(p.desc) + '</p>' +
                '<ul>' + p.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
                '<div class="plan-foot"><span class="mono muted">' + esc(p.foot) + '</span></div>' +
              '</div>';
            }).join('') +
          '</div>' +
          '<p class="plans-note" data-reveal="fade">Harga proyek belum termasuk PPN. Pembayaran tiga tahap: 30% saat mulai, 40% saat desain disetujui, 30% saat serah terima. Retainer dibayar di muka tiap bulan.</p>' +
        '</div>' +
      '</section>';

    /* jurnal */
    var lead = D.jurnal[0];
    var side = D.jurnal.slice(1);
    html +=
      '<section class="section s-paper-2" id="jurnal">' +
        '<div class="wrap">' +
          '<div class="sec-head sec-head--row">' +
            '<span class="eyebrow" data-reveal="fade">Jurnal</span>' +
            '<h2 class="h2" data-reveal>Catatan dari meja kerja.</h2>' +
            '<div class="sec-aside" data-reveal style="--d:100ms"><p>Yang kami pelajari soal naskah, struktur, dan membangun situs yang tidak cepat basi.</p></div>' +
          '</div>' +
          '<div class="journal">' +
            '<div class="journal-main">' +
              '<details class="post post--lead" data-reveal>' +
                '<summary><div><div class="post-meta"><span>' + esc(lead.tag) + '</span><span>' + esc(lead.date) + '</span><span>' + esc(lead.read) + '</span></div>' +
                '<h3>' + esc(lead.title) + '</h3><p class="post-lead-excerpt">' + esc(lead.excerpt) + '</p></div><span class="post-toggle" aria-hidden="true"></span></summary>' +
                '<div class="post-body">' + lead.body.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
              '</details>' +
            '</div>' +
            '<div class="journal-side">' +
              side.map(function (p, i) {
                return '<details class="post" data-reveal style="--d:' + (i * 80) + 'ms">' +
                  '<summary><div><div class="post-meta"><span>' + esc(p.tag) + '</span><span>' + esc(p.date) + '</span></div><h3>' + esc(p.title) + '</h3></div><span class="post-toggle" aria-hidden="true"></span></summary>' +
                  '<div class="post-body">' + p.body.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
                '</details>';
              }).join('') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* kontak */
    html +=
      '<section class="section s-dark contact" id="kontak">' +
        '<div class="wrap">' +
          '<div class="contact-grid">' +
            '<div class="contact-copy">' +
              '<div><span class="eyebrow" data-reveal="fade">Kontak</span>' +
              '<h2 class="h2" data-reveal style="margin-top:20px">Punya produk yang sudah bagus, <em>tapi</em> situsnya belum bercerita?</h2>' +
              '<p class="lead" data-reveal style="--d:80ms;margin-top:22px">Ceritakan kondisi sekarang dan apa yang ingin dicapai. Kami balas dalam satu hari kerja dengan dua hal: pendapat jujur apakah kami cocok, dan langkah berikutnya.</p></div>' +
              '<div class="contact-channels" data-reveal style="--d:120ms">' +
                '<div class="channel"><span class="ch-label">Email</span><a class="ch-value" href="mailto:' + esc(D.studio.email) + '">' + esc(D.studio.email) + '</a><button class="ch-action" type="button" data-copy="' + esc(D.studio.email) + '">Salin</button></div>' +
                '<div class="channel"><span class="ch-label">WhatsApp</span><a class="ch-value" href="' + esc(D.studio.waLink) + '" rel="noopener">' + esc(D.studio.wa) + '</a><a class="ch-action" href="' + esc(D.studio.waLink) + '" rel="noopener">Chat</a></div>' +
                '<div class="channel"><span class="ch-label">Jam kerja</span><span class="ch-value">' + esc(D.studio.jam) + '</span><span class="ch-note" aria-hidden="true">WIB</span></div>' +
              '</div>' +
            '</div>' +
            '<form class="brief" id="brief-form" data-reveal="right" novalidate>' +
              '<div class="brief-head"><span class="mono">Formulir singkat</span><span class="mono">Sekali kirim</span></div>' +
              '<h3>Ceritakan proyekmu dalam 30 detik.</h3>' +
              '<div class="field-row">' +
                '<div class="field"><label for="f-nama">Nama</label><input id="f-nama" name="nama" type="text" autocomplete="name" placeholder="Nama kamu" required></div>' +
                '<div class="field"><label for="f-merek">Merek / usaha</label><input id="f-merek" name="merek" type="text" placeholder="Nama merek" required></div>' +
              '</div>' +
              '<div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" placeholder="nama@merek.id" required></div>' +
              '<div class="field-row">' +
                '<div class="field"><label for="f-jenis">Kebutuhan</label><select id="f-jenis" name="jenis"><option>Company profile</option><option>Company profile + katalog</option><option>Redesign situs lama</option><option>Belum yakin</option></select></div>' +
                '<div class="field"><label for="f-anggaran">Kisaran anggaran</label><select id="f-anggaran" name="anggaran"><option>Rp 28–42 jt</option><option>Rp 55–85 jt</option><option>Di atas Rp 85 jt</option><option>Belum ada</option></select></div>' +
              '</div>' +
              '<div class="field"><label for="f-pesan">Sedikit konteks</label><textarea id="f-pesan" name="pesan" placeholder="Produk apa yang dijual, siapa pembelinya, apa yang dirasa kurang dari situs sekarang."></textarea></div>' +
              '<button class="btn btn-red" type="submit">Susun pesan via WhatsApp ' + ICON.arrow + '</button>' +
              '<p class="brief-note" id="brief-note">Formulir ini tidak mengirim data ke mana pun. Tombol di atas menyusun pesan, lalu membuka WhatsApp dengan teks yang sudah terisi.</p>' +
            '</form>' +
          '</div>' +
        '</div>' +
      '</section>';

    app.innerHTML = html;
    initBriefForm();
  }

  /* ======================================================================
     HALAMAN KARYA
     ====================================================================== */
  function renderWork() {
    var cats = [
      ['all', 'Semua'],
      ['company-profile', 'Company profile'],
      ['web-app', 'Web app'],
      ['e-commerce', 'E-commerce']
    ];
    var html =
      '<section class="s-paper page-head" id="top">' +
        '<div class="wrap">' +
          '<nav class="crumb" aria-label="Remah roti"><a href="index.html">Beranda</a><span class="sep">/</span><span>Karya</span></nav>' +
          '<h1 data-reveal>Karya yang bisa <em>dibaca.</em></h1>' +
          '<div class="page-head-row"><p data-reveal style="--d:100ms">Lima proyek terpilih dari 38 yang kami kerjakan. Setiap kasus ditulis dengan angka yang benar-benar kami ukur, bukan yang terdengar bagus.</p></div>' +
        '</div>' +
      '</section>' +
      '<div class="wrap">' +
        '<div class="filters" role="group" aria-label="Saring karya berdasarkan jenis">' +
          cats.map(function (c, i) {
            return '<button class="filter-btn" type="button" data-filter="' + c[0] + '" aria-pressed="' + (i === 0 ? 'true' : 'false') + '">' + c[1] + '</button>';
          }).join('') +
          '<span class="filter-count" id="filter-count"></span>' +
        '</div>' +
      '</div>' +
      '<div class="wrap">' +
        '<div class="work-grid" id="work-grid">' +
          D.works.map(function (w, i) {
            var wide = i === 0;
            var body =
              '<div class="work-card-body">' +
                '<div class="work-card-top"><h3><a href="case.html?slug=' + w.slug + '">' + esc(w.title) + '</a></h3><span class="work-index">' + w.index + ' / ' + w.year + '</span></div>' +
                '<p>' + esc(w.short) + '</p>' +
                '<ul class="metrics">' + w.metrics.slice(0, 3).map(function (m) { return '<li><b>' + esc(m.value) + '</b><span>' + esc(m.label) + '</span></li>'; }).join('') + '</ul>' +
                '<div class="work-card-foot"><span class="metrics-inline">' + esc(w.sector) + ' · ' + esc(w.catLabel) + '</span><a class="text-link" href="case.html?slug=' + w.slug + '">Baca kasus ' + ICON.arrow + '</a></div>' +
              '</div>';
            return '<article class="work-card' + (wide ? ' is-wide' : '') + '" data-cat="' + w.cat + '" data-reveal>' +
              '<a class="work-media" href="case.html?slug=' + w.slug + '" aria-label="Baca studi kasus ' + esc(w.title) + '">' + pic(w.cover, w.coverAlt) + '</a>' +
              body +
            '</article>';
          }).join('') +
          '<p class="empty-note" id="empty-note" hidden>Belum ada proyek di kategori ini.</p>' +
        '</div>' +
      '</div>' +
      '<section class="s-dark" style="padding-block:clamp(56px,6vw,90px)">' +
        '<div class="wrap case-cta"><p>Proyekmu tidak mirip salah satu di atas? Justru lebih menarik.</p><a class="btn btn-red" href="index.html#kontak">Mulai percakapan ' + ICON.arrow + '</a></div>' +
      '</section>';

    app.innerHTML = html;

    var btns = qsa('.filter-btn');
    var cards = qsa('.work-card', app);
    var count = qs('#filter-count');
    var empty = qs('#empty-note');

    function apply(f) {
      var n = 0;
      cards.forEach(function (c) {
        var show = f === 'all' || c.getAttribute('data-cat') === f;
        c.classList.toggle('is-hidden', !show);
        if (show) { n++; c.classList.add('in'); }
      });
      count.textContent = n + ' dari ' + cards.length + ' proyek';
      empty.hidden = n !== 0;
      btns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false'); });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
    });
    apply('all');
  }

  /* ======================================================================
     HALAMAN STUDI KASUS
     ====================================================================== */
  function renderCase() {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('slug') || D.works[0].slug;
    var idx = 0;
    D.works.forEach(function (w, i) { if (w.slug === slug) idx = i; });
    var w = D.works[idx];
    var next = D.works[(idx + 1) % D.works.length];
    document.title = w.title + ' — Studi kasus — KAVAL Studio';

    var html = '';
    html +=
      '<article>' +
        '<header class="s-paper case-hero" id="top"><div class="wrap">' +
          '<nav class="crumb" aria-label="Remah roti"><a href="index.html">Beranda</a><span class="sep">/</span><a href="work.html">Karya</a><span class="sep">/</span><span>' + esc(w.title) + '</span></nav>' +
          '<div class="case-top">' +
            '<div class="case-title"><span class="mono">Studi kasus ' + w.index + ' — ' + esc(w.sector) + '</span><h1>' + esc(w.title) + '</h1></div>' +
            '<div class="case-deck"><p>' + esc(w.line) + '</p><ul class="tags">' + w.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
          '</div>' +
          '<dl class="case-meta">' + w.meta.map(function (m) { return '<div><dt>' + esc(m[0]) + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join('') + '</dl>' +
          '<figure class="case-cover">' + pic(w.cover, w.coverAlt, null, false) + '<figcaption>' + esc(w.title) + ' — ' + esc(w.sector) + ', ' + w.year + '</figcaption></figure>' +
          '<div class="case-results">' + w.metrics.map(function (m, i) {
            return '<div class="res" data-reveal style="--d:' + (i * 70) + 'ms"><b data-count="' + esc(m.value) + '">' + esc(m.value) + '</b><span>' + esc(m.label) + '</span></div>';
          }).join('') + '</div>' +
        '</div></header>';

    w.sections.forEach(function (s) {
      html += '<section class="case-section s-paper"><div class="wrap">';
      if (s.type === 'text') {
        html += '<div class="cs-grid">' +
          '<div class="cs-label"><span class="mono">' + esc(s.label) + '</span><h2>' + esc(s.title) + '</h2></div>' +
          '<div class="cs-main">' +
            s.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
            (s.list ? '<ul class="cs-list">' + s.list.map(function (it, i) {
              return '<li><span class="mono">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span><div><b>' + esc(it[0]) + '</b><p>' + esc(it[1]) + '</p></div></li>';
            }).join('') + '</ul>' : '') +
          '</div>' +
        '</div>';
      } else if (s.type === 'decisions') {
        html += '<div class="cs-grid">' +
          '<div class="cs-label"><span class="mono">' + esc(s.label) + '</span><h2>' + esc(s.title) + '</h2></div>' +
          '<div class="cs-main">' +
            (s.intro ? '<p>' + esc(s.intro) + '</p>' : '') +
            '<div class="decisions">' + s.items.map(function (d, i) {
              return '<div class="decision" data-reveal style="--d:' + (i * 80) + 'ms"><span class="mono">Keputusan 0' + (i + 1) + '</span><h3>' + esc(d[0]) + '</h3><p>' + esc(d[1]) + '</p></div>';
            }).join('') + '</div>' +
          '</div>' +
        '</div>';
      } else if (s.type === 'phases') {
        html += '<div class="cs-grid">' +
          '<div class="cs-label"><span class="mono">' + esc(s.label) + '</span><h2>' + esc(s.title) + '</h2></div>' +
          '<div class="cs-main"><div class="phase-list">' + s.items.map(function (p, i) {
            return '<div class="phase"><span class="mono">' + (i + 1 < 10 ? '0' : '') + (i + 1) + '</span><h3>' + esc(p[0]) + '</h3><p>' + esc(p[1]) + '</p><span class="phase-time">' + esc(p[2]) + '</span></div>';
          }).join('') + '</div></div>' +
        '</div>';
      } else if (s.type === 'gallery') {
        html += '<div class="cs-grid">' +
          '<div class="cs-label"><span class="mono">' + esc(s.label) + '</span><h2>' + esc(s.title) + '</h2></div>' +
          '<div class="cs-main"><div class="case-gallery">' + s.items.map(function (g, i) {
            return '<figure class="' + (g.wide ? 'is-wide' : '') + (g.tall ? 'is-tall' : '') + '" data-reveal style="--d:' + (i * 60) + 'ms">' +
              pic(g.img, g.alt) +
              '<figcaption><b>' + esc(g.caption) + '</b><span>' + esc(g.text) + '</span></figcaption>' +
            '</figure>';
          }).join('') + '</div></div>' +
        '</div>';
      } else if (s.type === 'system') {
        html += '<div class="cs-grid">' +
          '<div class="cs-label"><span class="mono">' + esc(s.label) + '</span><h2>' + esc(s.title) + '</h2></div>' +
          '<div class="cs-main"><div class="system">' +
            '<div class="sys-colors">' + s.colors.map(function (c) {
              return '<div class="swatch"><i style="background:' + c[0] + '"></i><div><b>' + esc(c[1]) + '</b><span>' + c[0] + ' — ' + esc(c[2]) + '</span></div></div>';
            }).join('') + '</div>' +
            '<div class="sys-type">' + s.specimens.map(function (t) {
              return '<div class="specimen"><span class="mono">' + esc(t[0]) + ' — ' + esc(t[1]) + '</span><div class="' + t[2] + '">' + esc(t[3]) + '</div></div>';
            }).join('') + '</div>' +
          '</div></div>' +
        '</div>';
      } else if (s.type === 'results') {
        html += '<div class="cs-grid">' +
          '<div class="cs-label"><span class="mono">' + esc(s.label) + '</span><h2>' + esc(s.title) + '</h2></div>' +
          '<div class="cs-main">' +
            s.paragraphs.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') +
            '<div class="quote-block" style="margin-top:14px"><blockquote>“' + esc(s.quote) + '”</blockquote><div class="q-cite"><b>' + esc(s.cite) + '</b>' + esc(s.citeRole) + '</div></div>' +
          '</div>' +
        '</div>';
      }
      html += '</div></section>';
    });

    html +=
        '<section class="s-paper"><div class="wrap">' +
          '<a class="next-case" href="case.html?slug=' + next.slug + '">' +
            '<span class="nc-label">Studi kasus berikutnya</span>' +
            '<div class="nc-row"><h3>' + esc(next.title) + '</h3><span class="nc-meta">' + esc(next.sector) + '<br>' + esc(next.catLabel) + ' · ' + next.year + '</span><span class="nc-arrow">' + ICON.arrow + '</span></div>' +
          '</a>' +
          '<div class="case-cta"><p>Ada masalah serupa di merekmu?</p><a class="btn btn-ink" href="index.html#kontak">Ceritakan proyekmu ' + ICON.arrow + '</a></div>' +
        '</div></section>' +
      '</article>';

    app.innerHTML = html;
  }

  /* ======================================================================
     FORMULIR SINGKAT → WHATSAPP
     ====================================================================== */
  function initBriefForm() {
    var form = qs('#brief-form');
    if (!form) return;
    var note = qs('#brief-note');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var nama = f.nama.value.trim();
      var merek = f.merek.value.trim();
      var email = f.email.value.trim();
      if (!nama || !merek || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        note.textContent = 'Nama, merek, dan email yang valid perlu diisi dulu.';
        note.classList.add('is-error');
        return;
      }
      note.classList.remove('is-error');
      var text =
        'Halo KAVAL, saya ' + nama + ' dari ' + merek + '.\n' +
        'Kebutuhan: ' + f.jenis.value + '\n' +
        'Kisaran anggaran: ' + f.anggaran.value + '\n' +
        'Email: ' + email + '\n' +
        (f.pesan.value.trim() ? '\nKonteks:\n' + f.pesan.value.trim() : '');
      window.open(D.studio.waLink + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      note.textContent = 'Pesan sudah disusun dan dibuka di WhatsApp. Kalau tab baru tidak muncul, kirim langsung ke ' + D.studio.email + '.';
    });
  }

  /* ---------- tombol salin ---------- */
  function initTopLink() {
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a[href="#top"]') : null;
      if (!a) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  function initCopy() {
    document.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-copy]') : null;
      if (!b) return;
      var txt = b.getAttribute('data-copy');
      var done = function () {
        var old = b.textContent;
        b.textContent = 'Tersalin';
        b.classList.add('is-done');
        setTimeout(function () { b.textContent = old; b.classList.remove('is-done'); }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done, function () {});
      } else {
        var ta = document.createElement('textarea');
        ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        document.body.removeChild(ta);
      }
    });
  }

  /* ---------- reveal, hitung angka, parallax ---------- */
  function initMotion() {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var items = qsa('[data-reveal]');
    var revealAll = function () { items.forEach(function (n) { n.classList.add('in'); }); };
    /* tab di latar belakang: observer tidak jalan, jadi tampilkan semuanya */
    if (document.hidden) revealAll();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) revealAll();
    });
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (n) { n.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      items.forEach(function (n) { io.observe(n); });
    }

    /* angka naik */
    var counters = qsa('[data-count]');
    var animate = function (node) {
      var raw = node.getAttribute('data-count');
      var m = raw.match(/-?\d+(?:[.,]\d+)?/);
      if (!m) return;
      var target = parseFloat(m[0].replace(',', '.'));
      var dec = (m[0].split(/[.,]/)[1] || '').length;
      var prefix = raw.slice(0, m.index);
      var suffix = raw.slice(m.index + m[0].length);
      var start = null, dur = 1100;
      var step = function (ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        var val = (target * eased).toFixed(dec).replace('.', ',');
        node.textContent = prefix + val + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!reduce && 'IntersectionObserver' in window) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { animate(en.target); io2.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (n) { io2.observe(n); });
    }

    /* parallax hero */
    var heroImg = qs('.hero-media img');
    if (heroImg && !reduce) {
      var ticking = false;
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var y = Math.min(window.scrollY, window.innerHeight);
          heroImg.style.transform = 'translate3d(0,' + (y * 0.12) + 'px,0)';
          ticking = false;
        });
      }, { passive: true });
    }
  }

  /* ---------- jalankan ---------- */
  document.documentElement.classList.add('js');
  if (EAGER) document.documentElement.classList.add('no-reveal');
  renderHeader();
  renderFooter();
  if (page === 'work') renderWork();
  else if (page === 'case') renderCase();
  else renderHome();
  initCopy();
  initTopLink();
  initMotion();
})();
