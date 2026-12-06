(() => {
  const BUNDLED_VERSION = '2.0.0';
  const DIRECT_APK_URL = '/downloads/astralith-latest.apk';

  const copy = {
    id: {
      navPreview: 'Preview',
      navInstall: 'Cara pasang',
      navPrivacy: 'Privasi',
      navSupport: 'Dukung',
      heroTitle: 'Catat uang tanpa ribet, tanpa iklan, tanpa drama.',
      ctaDownload: 'Unduh untuk Android',
      heroSubMeta: 'APK resmi · Gratis · Update langsung dari dalam aplikasi',
      tabInsights: 'Analitik & Anggaran',
      tabHome: 'Beranda',
      tabWallet: 'Kartu',
      stageHint: 'Sesuai 3 navigasi utama Astralith di Android. Ketuk tab atau layar lain untuk melihat detailnya.',
      s2Head: 'Foto struknya. Ketik hitungannya. Beres.',
      s2Sub: 'Kebanyakan aplikasi catatan keuangan bikin malas di hari ketiga. Astralith dibuat biar kamu selesai nyatet dalam lima detik.',
      p1Title: 'Scan struk jalan 100% di HP sendiri',
      p1Desc: 'Foto struk belanja atau makan siang. Nama tempat, total, dan kategori langsung kebaca otomatis — tanpa internet, tanpa kirim foto ke server orang.',
      p2Title: 'Kalkulator langsung di papan angka',
      p2Desc: 'Lagi bagi tagihan makan atau tambah ongkir? Hitung langsung pas mau nyatet. Nggak perlu bolak-balik ganti aplikasi.',
      s3Head: 'Cuma fitur yang beneran kepake tiap hari',
      s3Sub: 'bukan aplikasi bank yang penuh banner promo, bukan spreadsheet yang bikin pusing. Semua dompet, target, dan utang kumpul rapi di satu tempat.',
      b1Title: '44+ logo e-wallet, bank & crypto',
      b1Desc: 'Ketik GoPay, DANA, BCA, atau PayPal — warna kartu sama logo resminya langsung menyesuaikan sendiri.',
      b2Title: 'Catat cepat & batas anggaran kartu',
      b2Desc: 'Catat keluar atau masuk dalam satu ketuk dan pantau batas pengeluaran bulanan untuk setiap dompet.',
      b3Title: 'Target tabungan, utang & scan struk',
      b3Desc: 'Semua alat keuangan harian kumpul rapi di satu layar — sisihkan tabungan, pantau piutang, atau foto struk langsung offline.',
      b4Title: 'Tagihan berulang & ekspor CSV/PDF',
      b4Desc: 'Langganan bulanan tercatat otomatis sesuai tanggal jatuh tempo, dan laporan lengkap siap diunduh kapan saja.',
      notifSampleTitle: 'SQLCipher AES-256 · Pengingat Harian & Update Otomatis',
      notifSampleBody: 'Data terenkripsi lokal di HP kamu sendiri. Sinkron Supabase Cloud opsional, plus notifikasi update langsung dari dalam aplikasi.',
      b5Title: 'Jalan penuh offline, aman, & selalu mutakhir',
      b5Desc: 'Tanpa iklan dan tanpa pelacakan. Mau dipakai 100% lokal dengan backup JSON, atau sinkron lewat Email/Google — bebas pilih.',
      supEyebrow: 'Dukungan independen',
      supTitle: 'Astralith dibuat sendiri, gratis, dan tanpa iklan.',
      supDesc: 'Kalau aplikasi ini membantu catatan uangmu tetap rapi setiap hari, kamu bisa traktir segelas kopi buat dukung pengembangan fitur selanjutnya.',
      supCta: 'Buy me a coffee',
      mInstallTitle: 'Cara pasang di Android',
      mStep1T: '1. Unduh file APK',
      mStep1D: 'Ketuk tombol Unduh untuk Android di halaman ini untuk mengambil file rilis terbaru.',
      mStep2T: '2. Izinkan pemasangan',
      mStep2D: 'Buka file APK yang baru diunduh. Jika Android meminta izin "Pasang aplikasi tidak dikenal", aktifkan untuk browser kamu lalu tekan Pasang.',
      mStep3T: '3. Update selanjutnya otomatis',
      mStep3D: 'Setelah terpasang, kamu tidak perlu buka website ini lagi. Saat ada versi baru, Astralith akan memberi tahu langsung dari dalam aplikasi.',
      mPrivTitle: 'Privasi & Data Kamu',
      mP1T: 'Tersimpan lokal & terenkripsi',
      mP1D: 'Semua catatan dompet, transaksi, target tabungan, dan utang/piutang dikunci di HP kamu menggunakan SQLCipher AES-256 dan Android Keystore.',
      mP2T: 'Scan struk tanpa unggah foto',
      mP2D: 'Pembacaan teks struk diproses langsung di perangkat memakai ML Kit lokal. Foto struk tidak dikirim ke server luar.',
      mP3T: 'Cloud opsional & hapus akun permanen',
      mP3D: 'Kalau kamu login pakai Email atau Google, sinkronisasi dilindungi Row-Level Security di Supabase. Kapan pun mau berhenti, kamu bisa ekspor JSON atau hapus akun permanen langsung dari Pengaturan Profil.',
    },
    en: {
      navPreview: 'Preview',
      navInstall: 'How to install',
      navPrivacy: 'Privacy',
      navSupport: 'Support',
      heroTitle: 'Track your money. No ads, no clutter, no drama.',
      ctaDownload: 'Download for Android',
      heroSubMeta: 'Direct APK · Free · Auto-updates inside the app',
      tabInsights: 'Insights & Budgets',
      tabHome: 'Home',
      tabWallet: 'Cards',
      stageHint: 'Matches the 3 main tabs in Astralith on Android. Tap any tab or phone to inspect it.',
      s2Head: 'Snap the receipt. Do the math. Done.',
      s2Sub: 'Most finance apps lose you by day three. Astralith gets out of your way so logging takes five seconds.',
      p1Title: 'Receipt OCR runs locally on your phone',
      p1Desc: 'Point at a grocery or cafe receipt. Merchant, total, and category fill themselves in — no internet required, no photos sent anywhere.',
      p2Title: 'Built-in keypad calculator',
      p2Desc: 'Splitting dinner or adding delivery fees? Do the math right inside the amount pad without switching apps.',
      s3Head: 'Built only around what you actually use',
      s3Sub: 'no promo banners, no heavy spreadsheets. Just your wallets, goals, and IOUs kept clean in one place.',
      b1Title: '44+ e-wallet, bank & crypto logos',
      b1Desc: 'Type GoPay, DANA, BCA, or PayPal and the card color and official badge match automatically.',
      b2Title: 'Quick logging & per-card budgets',
      b2Desc: 'Log cash expenses or income in one tap and track monthly spending limits for every wallet.',
      b3Title: 'Savings goals, debts & receipt OCR',
      b3Desc: 'All everyday money tools live on one screen — grow goals, settle IOUs, or scan receipts 100% offline.',
      b4Title: 'Recurring bills & CSV/PDF exports',
      b4Desc: 'Subscriptions auto-post on schedule and full reports are ready to export anytime.',
      notifSampleTitle: 'SQLCipher AES-256 · Daily Reminders & In-App Updates',
      notifSampleBody: 'Encrypted locally on your phone with optional Supabase Cloud sync and one-tap updates right inside the app.',
      b5Title: 'Works fully offline, private, and up to date',
      b5Desc: 'Zero ads and zero trackers. Stay 100% local with JSON backups or sync via Email/Google — your choice.',
      supEyebrow: 'Indie support',
      supTitle: 'Built solo, free, and without ads.',
      supDesc: 'If Astralith helps keep your daily finances clear and organized, you can buy me a coffee to support future updates.',
      supCta: 'Buy me a coffee',
      mInstallTitle: 'Installing on Android',
      mStep1T: '1. Download the APK',
      mStep1D: 'Tap Download for Android on this page to grab the latest release.',
      mStep2T: '2. Allow installation',
      mStep2D: 'Open the APK file. If Android asks to allow "Install unknown apps" for your browser, switch it on and tap Install.',
      mStep3T: '3. Future updates happen inside the app',
      mStep3D: 'Once installed, Astralith checks for new versions on its own and lets you update in one tap.',
      mPrivTitle: 'Privacy & Your Data',
      mP1T: 'Encrypted locally on device',
      mP1D: 'All wallets, transactions, savings goals, and debts are encrypted locally using SQLCipher AES-256 and Android Keystore.',
      mP2T: 'On-device receipt scanning',
      mP2D: 'Receipt text recognition runs 100% locally via ML Kit. Your receipt photos never leave your phone.',
      mP3T: 'Optional cloud & permanent account deletion',
      mP3D: 'If you sign in with Email or Google, Supabase Row-Level Security isolates your rows. You can export JSON backups or permanently delete your account anytime inside Profile Settings.',
    },
  };

  let lang = localStorage.getItem('astralith_lang') || 'id';
  let release = { version: BUNDLED_VERSION, downloadUrl: DIRECT_APK_URL };

  function isNewerSemver(cur, rem) {
    const parse = (v) =>
      String(v || '')
        .replace(/^v/i, '')
        .split('.')
        .map((n) => parseInt(n, 10) || 0);
    const a = parse(cur);
    const b = parse(rem);
    for (let i = 0; i < 3; i++) {
      if ((b[i] || 0) > (a[i] || 0)) return true;
      if ((b[i] || 0) < (a[i] || 0)) return false;
    }
    return false;
  }

  const screenOrder = ['insights', 'home', 'wallet'];
  const screenCaptions = {
    id: {
      insights: 'Analitik & Anggaran — Target tabungan, utang piutang, scan struk OCR, dan grafik pengeluaran.',
      home: 'Beranda — Total saldo, aksi kirim/minta cepat, ringkasan pengeluaran, dan daftar transaksi harian.',
      wallet: 'Kartu & Dompet Kaca — Total saldo dan semua kartu bank atau e-wallet tersusun rapi dalam satu kantong.',
    },
    en: {
      insights: 'Insights & Budgets — Savings goals, debts, offline receipt OCR, and spending breakdown.',
      home: 'Home — Total balance, quick send/request actions, spending summary, and daily transactions.',
      wallet: 'Cards & Glass Wallet — Total balance and all bank or e-wallet cards tucked into one frosted pocket.',
    },
  };
  let activeScreenIdx = 1;

  function renderStageCaption() {
    const cap = document.getElementById('stageCaption');
    if (!cap) return;
    const key = screenOrder[activeScreenIdx] || 'wallet';
    cap.textContent = (screenCaptions[lang] || screenCaptions.id)[key] || '';
  }

  function renderLang() {
    const dict = copy[lang] || copy.id;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    const sw = document.getElementById('langSwitch');
    if (sw) sw.textContent = lang.toUpperCase();
    renderStageCaption();
    renderRelease();
  }

  function renderRelease() {
    const v = release.version.replace(/^v/i, '');
    const heroTag = document.getElementById('heroTag');
    const footerNote = document.getElementById('footerReleaseNote');
    if (heroTag) heroTag.textContent = `ANDROID · v${v}`;
    if (footerNote) {
      footerNote.textContent = lang === 'id'
        ? `v${v} · Android 8.0+ · Bebas iklan`
        : `v${v} · Android 8.0+ · Ad-free`;
    }
    document.querySelectorAll('.js-apk-link').forEach((a) => {
      a.setAttribute('href', release.downloadUrl || DIRECT_APK_URL);
      a.setAttribute('download', `Astralith-v${v}.apk`);
    });
  }

  async function loadLatestRelease() {
    try {
      const r = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' });
      if (r.ok) {
        const d = await r.json();
        const cleanVer = String(d.version || '').trim().replace(/^v/i, '');
        if (cleanVer) {
          release = {
            version: cleanVer,
            downloadUrl: `${DIRECT_APK_URL}?v=${encodeURIComponent(cleanVer)}`,
          };
          renderRelease();
        }
      }
    } catch (_) {}
  }

  function initScreenShowcase() {
    const phones = Array.from(document.querySelectorAll('.real-phone'));
    const tabs = Array.from(document.querySelectorAll('.screen-tab'));
    const stage = document.getElementById('phonesStage');
    if (!phones.length) return;

    function selectByIndex(idx) {
      const n = screenOrder.length;
      activeScreenIdx = ((idx % n) + n) % n;
      const activeKey = screenOrder[activeScreenIdx];

      phones.forEach((p) => {
        p.classList.toggle('active', p.dataset.screen === activeKey);
      });
      tabs.forEach((t) => {
        t.classList.toggle('active', t.dataset.selectScreen === activeKey);
      });
      renderStageCaption();
    }

    phones.forEach((p) => {
      p.addEventListener('click', () => {
        const idx = screenOrder.indexOf(p.dataset.screen);
        if (idx >= 0) selectByIndex(idx);
      });
    });
    tabs.forEach((t) => {
      t.addEventListener('click', () => {
        const idx = screenOrder.indexOf(t.dataset.selectScreen);
        if (idx >= 0) selectByIndex(idx);
      });
    });

    if (stage) {
      let touchStartX = 0;
      stage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 42) {
          selectByIndex(dx < 0 ? activeScreenIdx + 1 : activeScreenIdx - 1);
        }
      }, { passive: true });
    }

    selectByIndex(1);
  }

  function initModals() {
    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-open-modal');
        const modal = document.getElementById(id);
        if (modal) modal.classList.add('open');
      });
    });

    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.closest('.modal-backdrop')?.classList.remove('open');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
      }
    });
  }

  function initReveal() {
    const els = Array.from(document.querySelectorAll('[data-reveal]'));

    // Auto-stagger sibling cards inside grids for crisp cascade motion
    document.querySelectorAll('.pair-grid, .bento-asym').forEach((grid) => {
      grid.querySelectorAll('[data-reveal]').forEach((card, idx) => {
        card.style.setProperty('--reveal-delay', `${Math.min(idx * 85, 340)}ms`);
      });
    });

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  function initScrollEffects() {
    const header = document.getElementById('siteHeader');
    const progressBar = document.getElementById('scrollProgress');
    const stage = document.getElementById('phonesStage');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;

    function update() {
      ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;

      if (header) {
        header.classList.toggle('is-scrolled', y > 24);
      }

      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        progressBar.style.transform = `scaleX(${pct.toFixed(4)})`;
      }

      if (stage && !reducedMotion && window.innerWidth > 860) {
        const shift = Math.min(26, Math.max(-18, (y - 120) * 0.045));
        stage.style.setProperty('--hero-shift', `${(-shift * 0.65).toFixed(1)}px`);
        stage.style.setProperty('--side-shift', `${(shift * 0.85).toFixed(1)}px`);
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  function initMobileNav() {
    const header = document.getElementById('siteHeader');
    const toggle = document.getElementById('menuToggle');
    const drawer = document.getElementById('mobileDrawer');
    if (!header || !toggle || !drawer) return;

    function setOpen(open) {
      header.classList.toggle('drawer-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
    }

    toggle.addEventListener('click', () => {
      setOpen(!header.classList.contains('drawer-open'));
    });

    document.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', () => setOpen(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) setOpen(false);
    }, { passive: true });
  }

  function initCardSpotlights() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    document.querySelectorAll('.b-card, .showcase-tile').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      }, { passive: true });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const sw = document.getElementById('langSwitch');
    if (sw) {
      sw.addEventListener('click', () => {
        lang = lang === 'id' ? 'en' : 'id';
        localStorage.setItem('astralith_lang', lang);
        renderLang();
      });
    }
    renderLang();
    initMobileNav();
    initScreenShowcase();
    initModals();
    initReveal();
    initScrollEffects();
    initCardSpotlights();
    loadLatestRelease();
  });
})();
