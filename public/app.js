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
      tabWallet: 'Dompet Kaca',
      tabInsights: 'Analitik',
      tabCards: 'Semua Kartu',
      tabBudgets: 'Anggaran',
      tabBills: 'Tagihan',
      tabLogin: 'Masuk',
      stageHint: '6 tampilan asli Astralith di Android. Ketuk tab, panah, atau geser layar untuk menjelajahi.',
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
      goalSample: 'Dana Darurat',
      b2Title: 'Target tabungan',
      b2Desc: 'Sisihin langsung dari saldo dompet mana pun. Kelihatan jelas sudah terkumpul berapa persen.',
      debtSample1: 'Piutang · Patungan makan',
      debtSample2: 'Utang · Cicilan bulan ini',
      b3Title: 'Catat utang & piutang',
      b3Desc: 'Biar nggak lupa siapa yang belum bayar patungan. Bisa dicicil sebagian atau langsung tandai lunas.',
      offlineSub: 'Kunci di HP kamu sendiri.',
      b4Title: 'Jalan penuh tanpa internet',
      b4Desc: 'Data tersimpan lokal terenkripsi. Mau sinkron ke Supabase Cloud lewat Email/Google, atau backup pakai file .json di HP — bebas pilih.',
      notifSampleTitle: '20:00 · Pengingat Harian Astralith',
      notifSampleBody: 'Sudah catat pengeluaran hari ini? Ketuk untuk memperbarui dompetmu.',
      b5Title: 'Pengingat harian & update otomatis di dalam aplikasi',
      b5Desc: 'Atur jam pengingat harian sendiri. Kalau ada versi Astralith terbaru, kamu langsung dapat notifikasi di dalam aplikasi dan tinggal pasang dalam satu ketukan.',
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
      tabWallet: 'Glass Wallet',
      tabInsights: 'Insights',
      tabCards: 'All Cards',
      tabBudgets: 'Budgets',
      tabBills: 'Bills',
      tabLogin: 'Sign In',
      stageHint: '6 real screenshots from Astralith on Android. Tap any tab, arrows, or swipe to browse.',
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
      goalSample: 'Emergency Fund',
      b2Title: 'Savings goals',
      b2Desc: 'Move money straight from any wallet card and watch the progress bar close the gap.',
      debtSample1: 'Owed to you · Dinner split',
      debtSample2: 'You owe · Monthly split',
      b3Title: 'Debts & IOUs',
      b3Desc: 'Never forget who still owes for lunch. Log partial payments or mark settled in one tap.',
      offlineSub: 'Keys stay on your phone.',
      b4Title: 'Works completely offline',
      b4Desc: 'Encrypted locally with SQLCipher. Turn on optional Supabase Cloud sync with Email/Google or back up straight to a .json file on your phone.',
      notifSampleTitle: '20:00 · Astralith Daily Reminder',
      notifSampleBody: "Logged today's spending yet? Tap to update your wallets.",
      b5Title: 'Daily reminders & in-app updates',
      b5Desc: 'Pick your own reminder time. Whenever a new release ships, Astralith notifies you inside the app and installs it in one tap.',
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

  const screenOrder = ['wallet', 'insights', 'cards', 'budgets', 'bills', 'login'];
  const screenCaptions = {
    id: {
      wallet: 'Dompet Kaca — Total saldo dan semua kartu tersusun rapi dalam satu kantong kaca.',
      insights: 'Analitik & Anggaran — Target tabungan, utang piutang, scan struk OCR, dan grafik pengeluaran.',
      cards: 'Semua Kartu — Kelola saldo, batas bulanan, dan status beku per bank maupun e-wallet.',
      budgets: 'Anggaran & Catat Cepat — Pantau batas kartu harian serta catat keluar/masuk dalam satu ketuk.',
      bills: 'Tagihan Berulang & Ekspor — Jadwal langganan auto-catat plus unduh laporan CSV dan PDF.',
      login: 'Masuk & Mode Demo — Desain monokrom terenkripsi lengkap dengan tombol Coba Tampilan Demo.',
    },
    en: {
      wallet: 'Glass Wallet — Total balance and all bank/e-wallet cards tucked into one frosted pocket.',
      insights: 'Insights & Tools — Savings goals, debts, offline receipt OCR, and spending breakdown.',
      cards: 'All Cards — Manage individual balances, monthly limits, and freeze controls at a glance.',
      budgets: 'Budgets & Quick Log — Track per-card limits and log cash expenses or income in one tap.',
      bills: 'Recurring Bills & Export — Track auto-posted subscriptions and export CSV or PDF reports.',
      login: 'Sign In & Demo Mode — Encrypted monochrome login with instant one-tap Demo Mode.',
    },
  };
  let activeScreenIdx = 0;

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
    const prevBtn = document.getElementById('prevScreen');
    const nextBtn = document.getElementById('nextScreen');
    const stage = document.getElementById('phonesStage');
    if (!phones.length) return;

    function selectByIndex(idx) {
      const n = screenOrder.length;
      activeScreenIdx = ((idx % n) + n) % n;
      const activeKey = screenOrder[activeScreenIdx];
      const prevKey = screenOrder[(activeScreenIdx - 1 + n) % n];
      const nextKey = screenOrder[(activeScreenIdx + 1) % n];

      phones.forEach((p) => {
        const k = p.dataset.screen;
        p.classList.toggle('active', k === activeKey);
        p.classList.toggle('is-prev', k === prevKey);
        p.classList.toggle('is-next', k === nextKey);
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
    if (prevBtn) prevBtn.addEventListener('click', () => selectByIndex(activeScreenIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => selectByIndex(activeScreenIdx + 1));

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

    selectByIndex(0);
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
    const els = document.querySelectorAll('[data-reveal]');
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
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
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
    loadLatestRelease();
  });
})();
