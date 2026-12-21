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
      p1Title: 'Astra AI & Scan Struk di satu chat',
      p1Desc: 'Tanya analisis keuangan, simulasi target tabungan, atau foto struk belanja otomatis langsung dari kotak chat Astra AI — cepat & bebas ribet.',
      p2Title: 'Catat cepat + kalkulator bawaan',
      p2Desc: 'Hitung ongkir, patungan, atau diskon langsung di papan angka lalu geser kanan untuk simpan. Selesai dalam lima detik.',
      s3Head: 'Cuma fitur yang beneran kepake tiap hari',
      s3Sub: 'bukan aplikasi bank yang penuh banner promo, bukan spreadsheet yang bikin pusing. Semua dompet, NFC e-Money, QRIS, dan analitik kumpul rapi di satu tempat.',
      b1Title: 'Glass Wallet · NFC e-Money, QRIS Dinamis & 44+ Logo',
      b1Desc: 'Tempel kartu e-Money, Flazz, BRIZZI, atau TapCash untuk catat otomatis, ubah QRIS statis jadi dinamis, plus dukungan Tunai, Bank, E-Wallet & Crypto.',
      b2Title: 'Skor kesehatan & batas aman harian',
      b2Desc: 'Pantau rincian pengeluaran per kategori, prediksi akhir bulan, dan batas aman jajan harian secara real-time.',
      b3Title: 'Batas anggaran & pengeluaran per kartu',
      b3Desc: 'Atur limit bulanan untuk tiap dompet dan dapatkan peringatan otomatis sebelum pengeluaran melewati batas.',
      b4Title: 'Pindah saldo & transfer antar dompet',
      b4Desc: 'Pindahkan saldo antar rekening BCA, GoPay, Google Pay, Mandiri e-Money, atau kontak tujuan dengan rapi dan akurat.',
      b6Title: 'Tagihan berulang & ekspor CSV/PDF',
      b6Desc: 'Langganan bulanan tercatat otomatis sesuai jatuh tempo, dan laporan lengkap siap diunduh kapan saja dalam format CSV atau PDF.',
      notifSampleTitle: 'SQLCipher AES-256 · FLAG_SECURE & Update Latar Belakang',
      notifSampleBody: 'Data terenkripsi lokal di HP kamu, PIN 10.000-round HMAC, Mode Privasi anti-screenshot, notifikasi cerdas, dan update aman meski layar mati.',
      b5Title: 'Super aman, offline-first, & selalu mutakhir',
      b5Desc: 'Tanpa iklan dan tanpa pelacakan. Mau dipakai 100% lokal dengan backup JSON, atau sinkron terenkripsi lewat Email/Google — bebas pilih.',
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
      p1Title: 'Astra AI & Receipt Scan in one chat',
      p1Desc: 'Ask for financial insights, simulate savings goals, or snap shopping receipts directly inside Astra AI — fast and effortless.',
      p2Title: 'Quick logging + built-in calculator',
      p2Desc: 'Split dinner, add shipping, or calculate discounts right inside the keypad and swipe right to save in five seconds.',
      s3Head: 'Built only around what you actually use',
      s3Sub: 'no promo banners, no heavy spreadsheets. Your wallets, NFC e-Money, Dynamic QRIS, and analytics live cleanly in one place.',
      b1Title: 'Glass Wallet · NFC e-Money, Dynamic QRIS & 44+ Logos',
      b1Desc: 'Tap e-Money, Flazz, BRIZZI, or TapCash for automatic tracking, convert static QRIS to dynamic, plus Cash, Banks, E-Wallets & Crypto.',
      b2Title: 'Health score & daily safe spend limit',
      b2Desc: 'Track category breakdowns, month-end forecasts, and your safe daily spending budget in real time.',
      b3Title: 'Per-card budgets & spending progress',
      b3Desc: 'Set monthly limits for every wallet and get proactive alerts before you overspend.',
      b4Title: 'Instant wallet transfers & balance moves',
      b4Desc: 'Move balances cleanly across BCA, GoPay, Google Pay, Mandiri e-Money, or saved contacts.',
      b6Title: 'Recurring bills & CSV/PDF reports',
      b6Desc: 'Subscriptions auto-post on schedule and full statements are ready to export anytime in CSV or PDF.',
      notifSampleTitle: 'SQLCipher AES-256 · FLAG_SECURE & Background Updates',
      notifSampleBody: 'Encrypted locally on device with 10,000-round HMAC PIN, anti-screenshot Privacy Mode, smart alerts, and screen-off background updates.',
      b5Title: 'Hardened security, offline-first & up to date',
      b5Desc: 'Zero ads and zero trackers. Stay 100% local with JSON backups or encrypted cloud sync via Email/Google — your choice.',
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
      insights: 'Analitik & Anggaran — Grafik rincian pengeluaran per kategori, budget bulanan, dan peta harian (heatmap).',
      home: 'Beranda — Ringkasan total kekayaan, batas harian, aksi cepat Keluar/Masuk/Pindah, dompet & portofolio live.',
      wallet: 'Kartu — Tampilan stack & pocket kartu fisik Bank, E-Wallet & Crypto lengkap dengan chip, tekstur, dan saldo real-time.',
    },
    en: {
      insights: 'Insights & Budgets — Category donut breakdown, monthly budgets, and daily spending heatmap.',
      home: 'Home — Total net worth overview, daily safe limit, quick Expense/Income/Transfer actions, wallets & live portfolio.',
      wallet: 'Cards — Stack & pocket physical Bank, E-Wallet & Crypto cards with EMV chip, custom textures, and live balances.',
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
    initScreenShowcase();
    initModals();
    initReveal();
    initScrollEffects();
    initCardSpotlights();
    loadLatestRelease();
  });
})();
