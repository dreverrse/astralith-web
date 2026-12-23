(() => {
  const BUNDLED_VERSION = '2.21.2';
  const DIRECT_APK_URL = '/downloads/astralith-latest.apk';

  const copy = {
    id: {
      navPreview: 'Preview',
      navWallet: 'Kartu 3D',
      navAi: 'Astra AI',
      navFeatures: 'Fitur',
      navInstall: 'Cara pasang',
      navPrivacy: 'Privasi',
      navSupport: 'Dukung',
      heroTitleLine1: 'Kendali penuh uangmu.',
      heroTitleLine2: 'Elegan, cerdas, tanpa drama.',
      heroLead: 'Aplikasi keuangan Android bebas iklan dengan Astra AI, kartu fisik 3D, auto-catat notifikasi, Dana Darurat, portofolio live, dan enkripsi SQLCipher AES-256.',
      ctaDownload: 'Unduh untuk Android',
      ctaExplore: 'Lihat Fitur',
      heroSubMeta: 'APK resmi · Gratis · Update otomatis dari dalam aplikasi',
      tabInsights: 'Pengeluaran',
      tabHome: 'Beranda',
      tabStack: 'Kartu 3D',
      m1Label: 'Logo Bank, E-Wallet & Crypto Asli',
      m2Label: 'Scan Struk & Data Offline-First',
      m3Label: 'Enkripsi SQLCipher Lokal',
      m4Label: 'Iklan, Banner Promo & Pelacak',
      walletEyebrow: 'GLASS WALLET 3D',
      walletTitle: 'Kartu fisik nyata, tinggal geser antara Pocket & Stack.',
      walletDesc: 'Logo asli bank, e-wallet & crypto menempel langsung di kartu lengkap dengan chip EMV, tekstur topografi, Auto-Catat Notifikasi, dan NFC e-Money.',
      modeStack: 'Tampilan Stack',
      modePocket: 'Tampilan Pocket',
      walletStackTitle: 'Tumpukan Kartu Fisik dengan Tekstur & Chip EMV',
      walletStackDesc: 'Saldo tampil rapi di sudut kanan kartu. Ketuk kartu mana saja untuk detail 3D, riwayat transaksi, atau ubah warna & tekstur sesukamu.',
      walletPocketTitle: 'Tampilan Pocket Kaca dengan Total Saldo Instan',
      walletPocketDesc: 'Semua kartu tersusun rapi dalam satu kantong kaca elegan lengkap dengan total saldo aktif. Geser atau ketuk untuk membuka Stack dalam sekejap.',
      addCardTag: 'CUSTOM STUDIO',
      addCardTitle: 'Tambah kartu secepat kilat & kustom desain',
      addCardDesc: 'Pilih kategori Tunai, E-Wallet, Crypto, atau Bank — lihat live preview kartu langsung sambil mengatur saldo awal, warna, dan limit bulanan.',
      smartCardTag: 'SMART AUTOMATION',
      smartCardTitle: 'Auto-Catat Notifikasi, NFC e-Money & QRIS Vault',
      smartCardDesc: 'Deteksi otomatis transaksi dari notifikasi bank & e-wallet dengan izinmu, tempel kartu e-Money via NFC, dan simpan QRIS pembayaran di satu brankas.',
      aiEyebrow: 'ASTRA AI · BUILT-IN',
      aiTitle: 'Asisten keuangan pribadi yang langsung paham datamu.',
      aiDesc: 'Scan struk belanja offline tanpa unggah foto, cek batas aman harian, simulasi nabung, sampai pantau harga emas, BTC, & saham live dari satu chat super bersih.',
      aiDemoTag: 'Contoh perintah cepat',
      aiChip1: 'Scan struk kopi',
      aiChip2: 'Cek batas harian',
      aiChip3: 'Harga Emas & BTC',
      bentoEyebrow: 'EKOSISTEM LENGKAP',
      bentoTitle: 'Setiap fitur dipotong presisi, langsung terlihat manfaatnya.',
      bentoDesc: 'Dari Dana Darurat 6× pengeluaran, Portofolio live Emas & Crypto, Donut Analitik, Utang-Piutang, sampai Patungan + Share WA — semuanya tersinkron otomatis.',
      b1Tag: 'DANA DARURAT & TARGET',
      b1Title: 'Dana Darurat terpisah + Target Tabungan impian',
      b1Desc: 'Hitung otomatis kebutuhan dana darurat 3×, 6×, atau 12× pengeluaran bulanan lengkap dengan indikator bulan bertahan, setor & tarik fleksibel 2 mode, plus progres target tabungan.',
      b1Li1: 'Status proteksi otomatis (Rawan → Aman)',
      b1Li2: 'Bisa terhubung ke rekening darurat khusus',
      b1Li3: 'Setor tabungan tidak mengotori batas jajan harian',
      b2Tag: 'LIVE PORTFOLIO',
      b2Title: 'Portofolio & Kekayaan Bersih real-time',
      b2Desc: 'Harga live Emas, Perak, Crypto, saham IDX & Global langsung menjumlahkan Total Kekayaan Bersih bersama dompet dan tabunganmu.',
      b3aTag: 'RINCIAN PENGELUARAN',
      b3aTitle: 'Grafik donut interaktif & kategori otomatis',
      b3aDesc: 'Ketuk segmen kategori untuk mengintip rincian pengeluaran Mingguan, Bulanan, atau Tahunan lengkap dengan Budget & Heatmap harian.',
      b3Tag: 'ANALITIK & LAPORAN',
      b3Title: 'Pengeluaran per kartu, rata-rata harian & ekspor CSV/PDF',
      b3Desc: 'Lihat distribusi pengeluaran antar BCA, GoPay, dan Mandiri, cek rata-rata harian, lalu unduh laporan lengkap kapan saja dalam format CSV atau PDF.',
      b4Tag: 'UTANG & PIUTANG',
      b4Title: 'Catat utang, piutang & progres cicilan tanpa lupa',
      b4Desc: 'Pantau posisi bersih (Piutang − Utang), tanggal jatuh tempo, progres pelunasan per orang, dan lunasi langsung dari dompet pilihan dalam 1 tap.',
      b5Tag: 'PATUNGAN / SPLIT BILL',
      b5Title: 'Bagi tagihan nongkrong adil + pajak, langsung share ke WA',
      b5Desc: 'Pilih Bagi Rata atau Per Orang, tambahkan PPN/PB1 & service charge otomatis, sisipkan rekening BCA/GoPay/Mandiri, lalu share ke grup WhatsApp.',
      sec1T: 'SQLCipher AES-256',
      sec1D: 'Database finansial terkunci lokal dengan Android Keystore, PIN 10.000-round HMAC & biometrik.',
      sec2T: 'Scan Struk 100% Offline',
      sec2D: 'Pembacaan teks struk diproses langsung di HP via ML Kit. Foto struk tidak pernah diunggah ke server luar.',
      sec3T: 'Auto-Update Dalam Aplikasi',
      sec3D: 'Sekali pasang, setiap pembaruan fitur langsung bisa diunduh & dipasang otomatis dari dalam Astralith.',
      sec4T: 'Mode Privasi & Tanpa Iklan',
      sec4D: 'Samarkan seluruh nominal saldo dalam 1 ketukan, bebas iklan, dan opsi cloud sync atau 100% offline.',
      finalTitle: 'Siap merapikan keuanganmu hari ini?',
      finalDesc: 'Gratis, ringan, bebas iklan, dan langsung siap dipakai di Android 8.0 ke atas.',
      mInstallTitle: 'Cara pasang di Android',
      mStep1T: '1. Unduh file APK',
      mStep1D: 'Ketuk tombol Unduh untuk Android di halaman ini untuk mengambil file rilis terbaru.',
      mStep2T: '2. Izinkan pemasangan',
      mStep2D: 'Buka file APK yang baru diunduh. Jika Android meminta izin "Pasang aplikasi tidak dikenal", aktifkan untuk browser kamu lalu tekan Pasang.',
      mStep3T: '3. Update selanjutnya otomatis',
      mStep3D: 'Setelah terpasang, kamu tidak perlu buka website ini lagi. Saat ada versi baru, Astralith akan memberi tahu langsung dari dalam aplikasi.',
      mPrivTitle: 'Privasi & Data Kamu',
      mP1T: 'Tersimpan lokal & terenkripsi',
      mP1D: 'Semua catatan dompet, transaksi, dana darurat, target tabungan, dan utang/piutang dikunci di HP kamu menggunakan SQLCipher AES-256 dan Android Keystore.',
      mP2T: 'Scan struk tanpa unggah foto',
      mP2D: 'Pembacaan teks struk diproses langsung di perangkat memakai ML Kit lokal. Foto struk tidak dikirim ke server luar.',
      mP3T: 'Cloud opsional & hapus akun permanen',
      mP3D: 'Kalau kamu login pakai Email atau Google, sinkronisasi dilindungi Row-Level Security di Supabase. Kapan pun mau berhenti, kamu bisa ekspor JSON atau hapus akun permanen langsung dari Pengaturan Profil.',
    },
    en: {
      navPreview: 'Preview',
      navWallet: '3D Cards',
      navAi: 'Astra AI',
      navFeatures: 'Features',
      navInstall: 'How to install',
      navPrivacy: 'Privacy',
      navSupport: 'Support',
      heroTitleLine1: 'Full command of your money.',
      heroTitleLine2: 'Elegant, smart, zero drama.',
      heroLead: 'An ad-free Android finance app featuring Astra AI, physical 3D cards, auto-track notifications, Emergency Fund, live portfolio, and SQLCipher AES-256 encryption.',
      ctaDownload: 'Download for Android',
      ctaExplore: 'See Features',
      heroSubMeta: 'Official APK · Free · Auto-updates right inside the app',
      tabInsights: 'Spending',
      tabHome: 'Home',
      tabStack: '3D Cards',
      m1Label: 'Official Bank, E-Wallet & Crypto Logos',
      m2Label: 'Offline-First OCR & Local Vault',
      m3Label: 'Local SQLCipher Encryption',
      m4Label: 'Ads, Promo Banners & Trackers',
      walletEyebrow: 'GLASS WALLET 3D',
      walletTitle: 'Real physical cards, flip effortlessly between Pocket & Stack.',
      walletDesc: 'Official bank, e-wallet & crypto logos directly on textured physical cards with EMV chips, Auto-Track Notifications, and NFC e-Money.',
      modeStack: 'Stack View',
      modePocket: 'Pocket View',
      walletStackTitle: 'Physical Card Stack with Wave Textures & EMV Chips',
      walletStackDesc: 'Balances align cleanly on the right edge. Tap any card for 3D details, card history, or custom colors and textures.',
      walletPocketTitle: 'Frosted Glass Pocket with Instant Total Balance',
      walletPocketDesc: 'All your cards neatly tucked inside a sleek glass pouch with live total balance. Swipe or tap to fan out your Stack instantly.',
      addCardTag: 'CUSTOM STUDIO',
      addCardTitle: 'Add cards in seconds with live design preview',
      addCardDesc: 'Choose Cash, E-Wallet, Crypto, or Bank — preview your physical card live while customizing starting balance, theme, and monthly limits.',
      smartCardTag: 'SMART AUTOMATION',
      smartCardTitle: 'Auto-Track Notifications, NFC e-Money & QRIS Vault',
      smartCardDesc: 'Automatically capture bank & e-wallet transactions with your permission, tap NFC e-Money cards, and store QRIS codes in one encrypted vault.',
      aiEyebrow: 'ASTRA AI · BUILT-IN',
      aiTitle: 'A personal finance assistant that actually knows your numbers.',
      aiDesc: 'Scan receipts 100% offline, check your safe daily spending limit, simulate savings goals, and track live Gold, BTC & stock prices in one minimal chat.',
      aiDemoTag: 'Quick command examples',
      aiChip1: 'Scan coffee receipt',
      aiChip2: 'Check daily limit',
      aiChip3: 'Gold & BTC prices',
      bentoEyebrow: 'COMPLETE ECOSYSTEM',
      bentoTitle: 'Every feature focused cleanly on what matters.',
      bentoDesc: 'From a dedicated 6× Emergency Fund and live Gold/Crypto Portfolio to Analytics, Debts, and Split Bill + WhatsApp share — everything stays in sync.',
      b1Tag: 'EMERGENCY FUND & GOALS',
      b1Title: 'Dedicated Emergency Fund + dream Savings Goals',
      b1Desc: 'Auto-calculates your 3×, 6×, or 12× monthly expense runway with protection tiers, 2-mode deposit & withdrawal, and savings progress rings.',
      b1Li1: 'Automatic runway status (Critical → Protected)',
      b1Li2: 'Optional link to a dedicated emergency wallet',
      b1Li3: 'Deposits never distort your daily spending limit',
      b2Tag: 'LIVE PORTFOLIO',
      b2Title: 'Real-time Investment Portfolio & Net Worth',
      b2Desc: 'Live Gold, Silver, Crypto, IDX & Global stocks automatically combine with your wallets and savings into one accurate Net Worth.',
      b3aTag: 'SPENDING BREAKDOWN',
      b3aTitle: 'Interactive donut chart & automatic categories',
      b3aDesc: 'Tap any slice to inspect Weekly, Monthly, or Yearly expenses alongside monthly budgets and a daily spending heatmap.',
      b3Tag: 'ANALYTICS & EXPORT',
      b3Title: 'Per-card breakdown, daily average & CSV/PDF export',
      b3Desc: 'Inspect spending distribution across BCA, GoPay, and Mandiri, track daily averages, and export crisp CSV or PDF statements anytime.',
      b4Tag: 'DEBTS & RECEIVABLES',
      b4Title: 'Track debts, receivables & installments cleanly',
      b4Desc: 'Monitor net position (Receivable − Payable), due dates, installment progress per person, and settle directly from any wallet in one tap.',
      b5Tag: 'SPLIT BILL',
      b5Title: 'Split group bills fairly with tax, share straight to WhatsApp',
      b5Desc: 'Switch between Even or Per-Person split, include tax & service charge automatically, attach your BCA/GoPay/Mandiri account, and share to WhatsApp.',
      sec1T: 'SQLCipher AES-256',
      sec1D: 'Encrypted locally with Android Keystore, 10,000-round HMAC PIN & biometric unlock.',
      sec2T: '100% Offline Receipt Scan',
      sec2D: 'Receipt OCR runs directly on your device via ML Kit. Photos never leave your phone.',
      sec3T: 'In-App Auto-Updates',
      sec3D: 'Install once and get every future update automatically notified and installed inside Astralith.',
      sec4T: 'Privacy Mode & Zero Ads',
      sec4D: 'Mask all balances in one tap, zero ads, and choose optional cloud sync or 100% offline.',
      finalTitle: 'Ready to master your money today?',
      finalDesc: 'Free, fast, ad-free, and ready to run on Android 8.0 and above.',
      mInstallTitle: 'Installing on Android',
      mStep1T: '1. Download the APK',
      mStep1D: 'Tap Download for Android on this page to grab the latest release.',
      mStep2T: '2. Allow installation',
      mStep2D: 'Open the APK file. If Android asks to allow "Install unknown apps" for your browser, switch it on and tap Install.',
      mStep3T: '3. Future updates happen inside the app',
      mStep3D: 'Once installed, Astralith checks for new versions on its own and lets you update in one tap.',
      mPrivTitle: 'Privacy & Your Data',
      mP1T: 'Encrypted locally on device',
      mP1D: 'All wallets, transactions, emergency fund, savings goals, and debts are encrypted locally using SQLCipher AES-256 and Android Keystore.',
      mP2T: 'On-device receipt scanning',
      mP2D: 'Receipt text recognition runs 100% locally via ML Kit. Your receipt photos never leave your phone.',
      mP3T: 'Optional cloud & permanent account deletion',
      mP3D: 'If you sign in with Email or Google, Supabase Row-Level Security isolates your rows. You can export JSON backups or permanently delete your account anytime inside Profile Settings.',
    },
  };

  const featureMeta = {
    heroInsights: {
      id: { title: 'Pengeluaran & Analitik', desc: 'Grafik donut kategori, budget bulanan, dan heatmap pengeluaran harian.' },
      en: { title: 'Spending & Analytics', desc: 'Category donut chart, monthly budgets, and daily spending heatmap.' },
    },
    heroHome: {
      id: { title: 'Beranda & Ringkasan', desc: 'Total kekayaan bersih, batas harian, aksi cepat Keluar/Masuk/Pindah, dan dompet aktif.' },
      en: { title: 'Home & Overview', desc: 'Total net worth, daily safe limit, quick Expense/Income/Transfer actions, and active wallets.' },
    },
    heroStack: {
      id: { title: 'Kartu Fisik 3D Stack', desc: 'Tumpukan kartu fisik BCA, GoPay & Mandiri dengan chip EMV dan saldo real-time.' },
      en: { title: '3D Physical Card Stack', desc: 'Physical BCA, GoPay & Mandiri cards with EMV chips and real-time balances.' },
    },
    cardsStack: {
      id: { title: 'Kartu Stack 3D', desc: 'Tampilan tumpukan kartu fisik dengan logo asli, tekstur wave, dan badge saldo kanan.' },
      en: { title: '3D Card Stack', desc: 'Stacked physical cards with official logos, wave textures, and right-aligned balances.' },
    },
    cardsPocket: {
      id: { title: 'Kartu Pocket Kaca', desc: 'Semua kartu tersusun dalam kantong kaca dengan total saldo aktif instan.' },
      en: { title: 'Frosted Glass Pocket', desc: 'All cards neatly tucked in a glass pouch with instant total balance.' },
    },
    addCard: {
      id: { title: 'Tambah & Kustom Kartu Baru', desc: 'Live preview kartu fisik sambil pilih Bank, E-Wallet, Crypto, warna & limit.' },
      en: { title: 'Add & Customize New Card', desc: 'Live card preview while picking Bank, E-Wallet, Crypto, colors & limits.' },
    },
    cardFeatures: {
      id: { title: 'Auto-Catat, NFC & QRIS Vault', desc: 'Catat transaksi otomatis dari notifikasi, tap NFC e-Money, dan brankas QRIS.' },
      en: { title: 'Auto-Track, NFC & QRIS Vault', desc: 'Automatic notification tracking, NFC e-Money tap, and QRIS vault.' },
    },
    astraAi: {
      id: { title: 'Astra AI & Scan Struk', desc: 'Asisten keuangan pribadi minimalis dengan OCR struk 100% offline.' },
      en: { title: 'Astra AI & Receipt Scan', desc: 'Minimal personal finance assistant with 100% offline receipt OCR.' },
    },
    goals: {
      id: { title: 'Dana Darurat & Target Tabungan', desc: 'Runway 3×/6×/12× pengeluaran bulanan + progres target tabungan impian.' },
      en: { title: 'Emergency Fund & Goals', desc: '3×/6×/12× monthly expense runway + dream savings progress ring.' },
    },
    portfolio: {
      id: { title: 'Portofolio & Kekayaan Live', desc: 'Ticker live Emas/Perak/Crypto & rincian Total Kekayaan Bersih.' },
      en: { title: 'Live Portfolio & Net Worth', desc: 'Live Gold/Silver/Crypto ticker & unified Total Net Worth breakdown.' },
    },
    analyticsDonut: {
      id: { title: 'Grafik Donut Pengeluaran', desc: 'Visualisasi kategori pengeluaran teratas Mingguan, Bulanan & Tahunan.' },
      en: { title: 'Expense Donut Breakdown', desc: 'Top spending categories across Weekly, Monthly & Yearly periods.' },
    },
    analyticsExport: {
      id: { title: 'Pengeluaran per Kartu & Ekspor CSV/PDF', desc: 'Rata-rata harian, distribusi per kartu, shortcut modul, dan unduh CSV/PDF.' },
      en: { title: 'Per-Card Analytics & CSV/PDF', desc: 'Daily averages, per-card split, quick tools, and CSV/PDF export.' },
    },
    debts: {
      id: { title: 'Utang & Piutang', desc: 'Posisi bersih, jatuh tempo, progres cicilan per orang & 1-tap lunas.' },
      en: { title: 'Debts & Receivables', desc: 'Net position, due dates, per-person installments & 1-tap settle.' },
    },
    splitBill: {
      id: { title: 'Patungan / Split Bill + Share WA', desc: 'Bagi Rata / Per Orang, PPN & service, plus rekening tujuan di pesan WhatsApp.' },
      en: { title: 'Split Bill + WhatsApp Share', desc: 'Even or Per-Person split, tax & service fee, plus wallet info for WhatsApp.' },
    },
  };

  const heroKeys = ['heroInsights', 'heroHome', 'heroStack'];

  const aiDemos = {
    id: [
      {
        q: 'Ada struk kopi yang mau di-scan hari ini?',
        a: 'Siap! Arahkan kamera ke struk — total & kategori otomatis terbaca offline lewat ML Kit dan tinggal 1 tap simpan.',
      },
      {
        q: 'Cek batas aman pengeluaran harianku dong',
        a: 'Batas aman jajan hari ini Rp 145.000. Pengeluaran hari ini masih Rp 0 — keuangan bulan ini dalam zona aman!',
      },
      {
        q: 'Berapa harga Emas, BTC & saham hari ini?',
        a: 'Live ticker aktif: Emas Rp 2.139.453/g, Perak Rp 24.538/g, BTC, ETH, BBCA & NVDA langsung tersinkron ke Portofoliomu.',
      },
    ],
    en: [
      {
        q: 'Got a coffee receipt to scan today?',
        a: 'Ready! Point your camera at the receipt — total & category are extracted offline via ML Kit for 1-tap saving.',
      },
      {
        q: 'Check my safe daily spending limit',
        a: 'Your safe daily budget today is $18.50. Spent today: $0 — your monthly cashflow is well on track!',
      },
      {
        q: 'Show live Gold, BTC & stock prices',
        a: 'Live market ticker active: Gold, Silver, BTC, ETH, IDX & Global equities sync straight into your Portfolio.',
      },
    ],
  };

  let lang = localStorage.getItem('astralith_lang') || 'id';
  let release = { version: BUNDLED_VERSION, downloadUrl: DIRECT_APK_URL };
  let activeHeroIdx = 1; // Beranda center
  let activeWalletMode = 'stack';
  let activeAiDemo = 0;
  let typeTimer = null;

  function renderHeroCaption() {
    const cap = document.getElementById('stageCaption');
    if (!cap) return;
    const meta = featureMeta[heroKeys[activeHeroIdx]];
    if (!meta) return;
    const info = meta[lang] || meta.id;
    cap.textContent = `${info.title} — ${info.desc}`;
  }

  function renderWalletModeCopy() {
    const dict = copy[lang] || copy.id;
    const t = document.getElementById('walletModeTitle');
    const d = document.getElementById('walletModeDesc');
    const frame = document.getElementById('walletSwapFrame');
    if (t) t.textContent = activeWalletMode === 'stack' ? dict.walletStackTitle : dict.walletPocketTitle;
    if (d) d.textContent = activeWalletMode === 'stack' ? dict.walletStackDesc : dict.walletPocketDesc;
    if (frame) {
      frame.dataset.zoomSrc = activeWalletMode === 'stack'
        ? '/screens/slice-cards-stack.jpg?v=21'
        : '/screens/slice-cards-pocket.jpg?v=21';
      frame.dataset.zoomKey = activeWalletMode === 'stack' ? 'cardsStack' : 'cardsPocket';
    }
  }

  function playAiTypewriter(idx) {
    activeAiDemo = idx;
    const list = aiDemos[lang] || aiDemos.id;
    const demo = list[idx] || list[0];
    const textEl = document.getElementById('aiTypeText');
    const replyEl = document.getElementById('aiDemoReply');
    document.querySelectorAll('.ai-chip').forEach((c) => {
      c.classList.toggle('active', Number(c.dataset.aiDemo) === idx);
    });
    if (!textEl || !replyEl) return;

    if (typeTimer) clearInterval(typeTimer);
    replyEl.style.opacity = '0.35';
    let pos = 0;
    const full = demo.q;
    textEl.textContent = '';
    typeTimer = setInterval(() => {
      pos += 1;
      textEl.textContent = full.slice(0, pos);
      if (pos >= full.length) {
        clearInterval(typeTimer);
        typeTimer = null;
        replyEl.textContent = demo.a;
        replyEl.style.opacity = '1';
      }
    }, 22);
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

  function renderLang() {
    const dict = copy[lang] || copy.id;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    const sw = document.getElementById('langSwitch');
    if (sw) sw.textContent = lang.toUpperCase();
    renderHeroCaption();
    renderWalletModeCopy();
    renderRelease();
    playAiTypewriter(activeAiDemo);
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

  /* ---- 1. Cosmic Starfield Canvas ---- */
  function initCosmosCanvas() {
    const canvas = document.getElementById('cosmosCanvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars = [];
    let rafId = null;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(90, Math.max(40, Math.floor((width * height) / 18000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.35,
        vy: -(Math.random() * 0.16 + 0.04),
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.005,
        tint: Math.random() > 0.72 ? '165,180,252' : '255,255,255',
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.y += s.vy;
        s.phase += s.speed;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        const alpha = 0.2 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(${s.tint},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        draw();
      }
    });

    window.addEventListener('resize', resize, { passive: true });
    resize();
    draw();
  }

  /* ---- 2. 3-Screen Nav-Free Interactive Hero Stage ---- */
  function initHeroTrio() {
    const phones = Array.from(document.querySelectorAll('.trio-phone'));
    const tabs = Array.from(document.querySelectorAll('.screen-tab'));
    const stage = document.getElementById('phonesStage');
    if (!phones.length) return;

    const n = phones.length;

    function selectIdx(idx) {
      activeHeroIdx = ((idx % n) + n) % n;
      phones.forEach((p, i) => {
        let diff = i - activeHeroIdx;
        if (diff > 1) diff -= n;
        if (diff < -1) diff += n;
        p.dataset.pos = String(diff);
      });
      tabs.forEach((t) => {
        t.classList.toggle('active', Number(t.dataset.selectIdx) === activeHeroIdx);
      });
      renderHeroCaption();
    }

    phones.forEach((p) => {
      p.addEventListener('click', () => {
        const i = Number(p.dataset.idx);
        if (i === activeHeroIdx) {
          openFeatureZoom(p.dataset.zoomSrc, p.dataset.zoomKey);
        } else {
          selectIdx(i);
        }
      });
    });

    tabs.forEach((t) => {
      t.addEventListener('click', () => selectIdx(Number(t.dataset.selectIdx)));
    });

    if (stage) {
      let sx = 0;
      stage.addEventListener('touchstart', (e) => { sx = e.changedTouches[0].clientX; }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - sx;
        if (Math.abs(dx) > 38) selectIdx(dx < 0 ? activeHeroIdx + 1 : activeHeroIdx - 1);
      }, { passive: true });
    }

    selectIdx(1);
  }

  /* ---- 3. Wallet Stack / Pocket Switcher ---- */
  function initWalletModeSwitcher() {
    const btns = Array.from(document.querySelectorAll('[data-wallet-mode]'));
    const imgs = Array.from(document.querySelectorAll('[data-mode-img]'));
    if (!btns.length) return;

    btns.forEach((b) => {
      b.addEventListener('click', () => {
        activeWalletMode = b.dataset.walletMode;
        btns.forEach((x) => x.classList.toggle('active', x.dataset.walletMode === activeWalletMode));
        imgs.forEach((img) => img.classList.toggle('active', img.dataset.modeImg === activeWalletMode));
        renderWalletModeCopy();
      });
    });
  }

  /* ---- 4. Astra AI Demo ---- */
  function initAiDemo() {
    document.querySelectorAll('.ai-chip').forEach((chip) => {
      chip.addEventListener('click', () => playAiTypewriter(Number(chip.dataset.aiDemo)));
    });
  }

  /* ---- 5. Clean Single-Feature Zoom Lightbox ---- */
  function openFeatureZoom(src, key) {
    const modal = document.getElementById('lightboxModal');
    const img = document.getElementById('lbImg');
    const title = document.getElementById('lbTitle');
    const desc = document.getElementById('lbDesc');
    if (!modal || !img) return;
    const meta = featureMeta[key];
    const info = meta ? (meta[lang] || meta.id) : { title: 'Astralith', desc: '' };
    img.src = src;
    img.alt = info.title;
    if (title) title.textContent = info.title;
    if (desc) desc.textContent = info.desc;
    modal.classList.add('open');
  }

  function initFeatureZoom() {
    const modal = document.getElementById('lightboxModal');
    if (!modal) return;

    document.querySelectorAll('[data-zoom-src]').forEach((el) => {
      if (el.classList.contains('trio-phone')) return;
      el.addEventListener('click', () => {
        openFeatureZoom(el.dataset.zoomSrc, el.dataset.zoomKey);
      });
    });

    const close = () => modal.classList.remove('open');
    document.getElementById('lbClose')?.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  /* ---- 6. Info Modals ---- */
  function initModals() {
    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.getAttribute('data-open-modal'))?.classList.add('open');
      });
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.remove('open');
      });
    });
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => btn.closest('.modal-backdrop')?.classList.remove('open'));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
      }
    });
  }

  /* ---- 7. Kinetic Scroll Reveal + Staggered Counters ---- */
  function initScrollReveal() {
    document.querySelectorAll('.hero-intro, .metrics-grid, .bento-grid, .security-grid, .wallet-showcase-grid').forEach((group) => {
      group.querySelectorAll('[data-reveal]').forEach((el, idx) => {
        el.style.setProperty('--reveal-delay', `${Math.min(idx * 90, 320)}ms`);
      });
    });

    const els = Array.from(document.querySelectorAll('[data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            const counter = entry.target.querySelector('.js-counter');
            if (counter && !counter.dataset.counted) animateCounter(counter);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -42px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  function animateCounter(el) {
    el.dataset.counted = '1';
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    if (target === 0) {
      el.textContent = `0${suffix}`;
      return;
    }
    const duration = 1150;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---- 8. Continuous Scroll-Scrubbed Choreography & Active Nav Spy ---- */
  function initScrollChoreography() {
    const header = document.getElementById('siteHeader');
    const bar = document.getElementById('scrollProgress');
    const stage = document.getElementById('phonesStage');
    const aurora = document.getElementById('auroraLayer');
    const wmWrap = document.getElementById('giantWordmarkWrap');
    const wm = document.getElementById('giantWordmark');
    const floatEls = Array.from(document.querySelectorAll('[data-scroll-float]'));
    const sections = Array.from(document.querySelectorAll('[data-section]'));
    const navLinks = Array.from(document.querySelectorAll('[data-nav-section]'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ticking = false;

    function updateFrame() {
      ticking = false;
      const y = window.scrollY || 0;
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const docPct = Math.min(1, Math.max(0, y / maxScroll));

      // Header shrink + neon top progress bar
      header?.classList.toggle('is-scrolled', y > 28);
      if (bar) bar.style.transform = `scaleX(${docPct.toFixed(4)})`;

      // Active section spy in floating navbar
      let activeSec = sections[0]?.dataset.section || 'preview';
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= vh * 0.42) {
          activeSec = sec.dataset.section;
        }
      }
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.dataset.navSection === activeSec);
      });

      if (reduced) return;

      // Subtle scroll parallax on background aurora blobs
      if (aurora) {
        aurora.style.setProperty('--aurora-y', `${(-docPct * 68).toFixed(1)}px`);
      }

      // Hero 3-screen scrub fan & lift on scroll (desktop)
      if (stage && window.innerWidth > 720) {
        const heroProg = Math.min(1, Math.max(0, y / 560));
        stage.style.setProperty('--scroll-spread', `${(heroProg * 48).toFixed(1)}px`);
        stage.style.setProperty('--scroll-lift', `${(-heroProg * 22).toFixed(1)}px`);
        stage.style.setProperty('--scroll-tilt', `${(heroProg * 5).toFixed(2)}deg`);
      }

      // Silky per-slice viewport parallax float
      if (window.innerWidth > 720) {
        for (const el of floatEls) {
          const rect = el.getBoundingClientRect();
          if (rect.bottom < -80 || rect.top > vh + 80) continue;
          const centerOffset = (rect.top + rect.height / 2 - vh / 2) / (vh * 0.65);
          const clamped = Math.max(-1, Math.min(1, centerOffset));
          const amp = Number(el.dataset.scrollFloat || 16);
          el.style.transform = `translate3d(0, ${(clamped * amp).toFixed(1)}px, 0)`;
        }
      }

      // Monumental ASTRALITH footer wordmark scroll zoom & glow
      if (wmWrap && wm) {
        const rect = wmWrap.getBoundingClientRect();
        const vis = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.75)));
        wm.style.setProperty('--wm-scale', (0.88 + vis * 0.12).toFixed(3));
        wm.style.setProperty('--wm-opacity', (0.28 + vis * 0.72).toFixed(3));
      }
    }

    function requestTick() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateFrame);
      }
    }

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick, { passive: true });
    updateFrame();
  }

  /* ---- 9. Pointer Spotlight, 3D Slice Tilt & Magnetic CTAs ---- */
  function initPointerPolish() {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      }, { passive: true });
    });

    document.querySelectorAll('.tilt-card').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${(x * 9).toFixed(2)}deg) rotateX(${(-y * 9).toFixed(2)}deg) translateY(-4px)`;
      }, { passive: true });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      }, { passive: true });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('langSwitch')?.addEventListener('click', () => {
      lang = lang === 'id' ? 'en' : 'id';
      localStorage.setItem('astralith_lang', lang);
      renderLang();
    });

    renderLang();
    initCosmosCanvas();
    initHeroTrio();
    initWalletModeSwitcher();
    initAiDemo();
    initFeatureZoom();
    initModals();
    initScrollReveal();
    initScrollChoreography();
    initPointerPolish();
    loadLatestRelease();
  });
})();
