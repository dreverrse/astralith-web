(() => {
  const BUNDLED_VERSION = '2.21.2';
  const DIRECT_APK_URL = '/downloads/astralith-latest.apk';

  const copy = {
    id: {
      navPreview: 'Preview',
      navWallet: 'Kartu 3D',
      navAi: 'Astra AI',
      navFeatures: 'Fitur',
      navGallery: '12 Layar',
      navInstall: 'Cara pasang',
      navPrivacy: 'Privasi',
      navSupport: 'Dukung',
      heroTitleLine1: 'Kendali penuh uangmu.',
      heroTitleLine2: 'Elegan, cerdas, tanpa drama.',
      heroLead: 'Aplikasi keuangan Android bebas iklan dengan Astra AI, kartu fisik 3D, auto-catat notifikasi, Dana Darurat, portofolio live, dan enkripsi SQLCipher AES-256.',
      ctaDownload: 'Unduh untuk Android',
      ctaExplore: 'Jelajahi 12 Layar',
      heroSubMeta: 'APK resmi · Gratis · Update otomatis dari dalam aplikasi',
      tabInsights: 'Pengeluaran',
      tabPocket: 'Pocket',
      tabHome: 'Beranda',
      tabStack: 'Kartu Stack',
      tabAi: 'Astra AI',
      stageHint: 'Geser, tekan panah, atau ketuk layar tengah untuk memperbesar dalam HD.',
      m1Label: 'Logo Bank, E-Wallet & Crypto Asli',
      m2Label: 'Modul Keuangan Terintegrasi',
      m3Label: 'Enkripsi SQLCipher Lokal',
      m4Label: 'Iklan, Banner Promo & Pelacak',
      walletEyebrow: 'GLASS WALLET 3D',
      walletTitle: 'Kartu fisik nyata, tinggal geser antara Pocket & Stack.',
      walletDesc: 'Setiap bank, e-wallet, dan crypto hadir dengan logo asli, tekstur topografi, chip EMV, limit bulanan, plus Auto-Catat Notifikasi & NFC e-Money.',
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
      bentoTitle: 'Semua alat finansial modern dalam satu aplikasi ringan.',
      bentoDesc: 'Dari Dana Darurat 6× pengeluaran, Portofolio live Emas & Crypto, Utang-Piutang, sampai Patungan + Share WA — semuanya saling terhubung otomatis.',
      b1Tag: 'DANA DARURAT & TARGET',
      b1Title: 'Dana Darurat terpisah + Target Tabungan impian',
      b1Desc: 'Hitung otomatis kebutuhan dana darurat 3×, 6×, atau 12× pengeluaran bulanan lengkap dengan indikator bulan bertahan, setor & tarik fleksibel 2 mode, plus progres target tabungan.',
      b1Li1: 'Status proteksi otomatis (Rawan → Aman)',
      b1Li2: 'Bisa terhubung ke rekening darurat khusus',
      b1Li3: 'Setor tabungan tidak mengotori batas jajan harian',
      b2Tag: 'LIVE PORTFOLIO',
      b2Title: 'Portofolio & Kekayaan Bersih real-time',
      b2Desc: 'Pantau harga live Emas, Perak, Crypto, saham IDX & Global yang langsung menjumlahkan Total Kekayaan Bersih bersama dompet dan tabunganmu.',
      b3Tag: 'ANALITIK & LAPORAN',
      b3Title: 'Pengeluaran per kartu, rata-rata harian & ekspor CSV/PDF',
      b3Desc: 'Lihat distribusi pengeluaran antar BCA, GoPay, dan Mandiri, cek rata-rata harian, lalu unduh laporan keuangan lengkap kapan saja dalam format CSV atau PDF.',
      b4Tag: 'UTANG & PIUTANG',
      b4Title: 'Catat utang, piutang & progres cicilan tanpa lupa',
      b4Desc: 'Pantau posisi bersih (Piutang − Utang), tanggal jatuh tempo, progres pelunasan per orang, dan lunasi langsung dari dompet pilihan dalam 1 tap.',
      b5Tag: 'PATUNGAN / SPLIT BILL',
      b5Title: 'Bagi tagihan nongkrong adil + pajak, langsung share ke WhatsApp.',
      b5Desc: 'Pilih mode Bagi Rata atau Per Orang, tambahkan PPN/PB1 dan service charge otomatis, sisipkan rekening tujuan transfermu (BCA, GoPay, Mandiri), lalu kirim rincian ke grup WA atau simpan otomatis ke Piutang.',
      galEyebrow: 'GALERI LENGKAP',
      galTitle: 'Lihat seluruh 12 layar asli Astralith.',
      g01: 'Beranda & Ringkasan',
      g02: 'Kartu Stack 3D',
      g03: 'Kartu Pocket',
      g04: 'Tambah & Kustom Kartu',
      g05: 'Auto-Catat, NFC & QRIS',
      g06: 'Astra AI & Scan Struk',
      g07: 'Rincian Pengeluaran',
      g08: 'Analitik & Ekspor',
      g09: 'Dana Darurat & Target',
      g10: 'Portofolio & Kekayaan',
      g11: 'Utang & Piutang',
      g12: 'Patungan / Split Bill',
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
      navGallery: '12 Screens',
      navInstall: 'How to install',
      navPrivacy: 'Privacy',
      navSupport: 'Support',
      heroTitleLine1: 'Full command of your money.',
      heroTitleLine2: 'Elegant, smart, zero drama.',
      heroLead: 'An ad-free Android finance app featuring Astra AI, physical 3D cards, auto-track notifications, Emergency Fund, live portfolio, and SQLCipher AES-256 encryption.',
      ctaDownload: 'Download for Android',
      ctaExplore: 'Explore 12 Screens',
      heroSubMeta: 'Official APK · Free · Auto-updates right inside the app',
      tabInsights: 'Spending',
      tabPocket: 'Pocket',
      tabHome: 'Home',
      tabStack: 'Card Stack',
      tabAi: 'Astra AI',
      stageHint: 'Swipe, press arrows, or tap the center phone to zoom in HD.',
      m1Label: 'Official Bank, E-Wallet & Crypto Logos',
      m2Label: 'Unified Financial Modules',
      m3Label: 'Local SQLCipher Encryption',
      m4Label: 'Ads, Promo Banners & Trackers',
      walletEyebrow: 'GLASS WALLET 3D',
      walletTitle: 'Real physical cards, flip effortlessly between Pocket & Stack.',
      walletDesc: 'Every bank, e-wallet, and crypto wallet comes with authentic brand logos, topographic wave textures, EMV chips, monthly limits, Auto-Track Notifications & NFC e-Money.',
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
      bentoTitle: 'Every modern money tool in one lightweight app.',
      bentoDesc: 'From a dedicated 6× Emergency Fund and live Gold/Crypto Portfolio to Debts and Split Bill + WhatsApp share — everything stays perfectly in sync.',
      b1Tag: 'EMERGENCY FUND & GOALS',
      b1Title: 'Dedicated Emergency Fund + dream Savings Goals',
      b1Desc: 'Auto-calculates your 3×, 6×, or 12× monthly expense runway with protection tiers, 2-mode deposit & withdrawal, and savings progress rings.',
      b1Li1: 'Automatic runway status (Critical → Protected)',
      b1Li2: 'Optional link to a dedicated emergency wallet',
      b1Li3: 'Deposits never distort your daily spending limit',
      b2Tag: 'LIVE PORTFOLIO',
      b2Title: 'Real-time Investment Portfolio & Net Worth',
      b2Desc: 'Track live Gold, Silver, Crypto, IDX & Global stocks automatically combined with wallets and savings into one accurate Net Worth.',
      b3Tag: 'ANALYTICS & EXPORT',
      b3Title: 'Per-card breakdown, daily average & CSV/PDF export',
      b3Desc: 'Inspect spending distribution across BCA, GoPay, and Mandiri, track daily averages, and export crisp CSV or PDF statements anytime.',
      b4Tag: 'DEBTS & RECEIVABLES',
      b4Title: 'Track debts, receivables & installments cleanly',
      b4Desc: 'Monitor net position (Receivable − Payable), due dates, installment progress per person, and settle directly from any wallet in one tap.',
      b5Tag: 'SPLIT BILL',
      b5Title: 'Split group bills fairly with tax, share straight to WhatsApp.',
      b5Desc: 'Switch between Even or Per-Person split, include tax & service charge automatically, attach your transfer wallet (BCA, GoPay, Mandiri), and send to WhatsApp or log into Receivables.',
      galEyebrow: 'COMPLETE GALLERY',
      galTitle: 'Explore all 12 real screens of Astralith.',
      g01: 'Home & Overview',
      g02: '3D Card Stack',
      g03: 'Glass Pocket',
      g04: 'Add & Custom Card',
      g05: 'Auto-Track, NFC & QRIS',
      g06: 'Astra AI & Receipt Scan',
      g07: 'Expense Breakdown',
      g08: 'Analytics & Export',
      g09: 'Emergency Fund & Goals',
      g10: 'Portfolio & Net Worth',
      g11: 'Debts & Receivables',
      g12: 'Split Bill & Share WA',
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

  // Master catalog of all 12 real screenshots for Lightbox + captions
  const allScreens = [
    {
      src: '/screens/card-features.jpg?v=20',
      id: { title: 'Fitur Kartu Cerdas', desc: 'Auto-Catat Notifikasi transaksi bank/e-wallet, NFC e-Money Tap, dan QRIS Vault dalam satu panel.' },
      en: { title: 'Smart Card Features', desc: 'Auto-Track bank/e-wallet notifications, NFC e-Money Tap, and QRIS Vault in one sheet.' },
    },
    {
      src: '/screens/add-card.jpg?v=20',
      id: { title: 'Tambah Kartu & Kustom Desain', desc: 'Live preview kartu fisik dengan logo asli BCA, GoPay, Blu, Mandiri, BRI, warna, tekstur & limit bulanan.' },
      en: { title: 'Add Card & Custom Studio', desc: 'Live physical card preview with official bank/e-wallet logos, custom themes, and monthly limits.' },
    },
    {
      src: '/screens/astra-ai.jpg?v=20',
      id: { title: 'Astra AI & Scan Struk', desc: 'Antarmuka chat minimalis OLED gelap untuk tanya finansial, cek pasar live, dan scan struk offline.' },
      en: { title: 'Astra AI & Receipt Scan', desc: 'Minimal OLED dark chat for financial analysis, live market quotes, and offline receipt scanning.' },
    },
    {
      src: '/screens/cards-pocket.jpg?v=20',
      id: { title: 'Kartu — Tampilan Pocket', desc: 'Semua kartu tersusun elegan di dalam kantong kaca dengan total saldo aktif real-time.' },
      en: { title: 'Cards — Pocket View', desc: 'All wallets tucked inside a frosted glass pocket with real-time total balance.' },
    },
    {
      src: '/screens/split-bill.jpg?v=20',
      id: { title: 'Patungan / Split Bill', desc: 'Hitung adil Bagi Rata atau Per Orang + PPN & Service, pilih rekening tujuan, lalu share ke WhatsApp.' },
      en: { title: 'Split Bill', desc: 'Split evenly or per-person with tax & service fees, pick your wallet, and share to WhatsApp.' },
    },
    {
      src: '/screens/portfolio.jpg?v=20',
      id: { title: 'Portofolio & Kekayaan Bersih', desc: 'Pantau harga live Emas, Perak, Crypto & saham yang terhubung langsung ke Total Kekayaan Bersih.' },
      en: { title: 'Portfolio & Net Worth', desc: 'Track live Gold, Silver, Crypto & stocks unified directly with your Total Net Worth.' },
    },
    {
      src: '/screens/goals-emergency.jpg?v=20',
      id: { title: 'Dana Darurat & Target Tabungan', desc: 'Kartu Dana Darurat khusus dengan runway bulan bertahan + progres target tabungan impian.' },
      en: { title: 'Emergency Fund & Savings Goals', desc: 'Dedicated Emergency Fund with runway months + savings goal progress rings.' },
    },
    {
      src: '/screens/debts.jpg?v=20',
      id: { title: 'Utang & Piutang', desc: 'Lacak posisi bersih, progres cicilan per orang, jatuh tempo, dan tombol lunasi cepat.' },
      en: { title: 'Debts & Receivables', desc: 'Track net balance, per-person installment progress, due dates, and 1-tap settlement.' },
    },
    {
      src: '/screens/home.jpg?v=20',
      id: { title: 'Beranda & Ringkasan', desc: 'Total Kekayaan Bersih, batas harian, aksi cepat Keluar/Masuk/Pindah, dan kartu ringkasan warna-warni.' },
      en: { title: 'Home & Overview', desc: 'Total Net Worth, daily safe limit, quick Expense/Income/Transfer actions, and stacked overview cards.' },
    },
    {
      src: '/screens/insights.jpg?v=20',
      id: { title: 'Pengeluaran, Budget & Heatmap', desc: 'Grafik donut interaktif per kategori dengan filter Mingguan, Bulanan, dan Tahunan.' },
      en: { title: 'Spending, Budgets & Heatmap', desc: 'Interactive category donut chart with Weekly, Monthly, and Yearly filters.' },
    },
    {
      src: '/screens/cards-stack.jpg?v=20',
      id: { title: 'Kartu — Tampilan Stack 3D', desc: 'Tumpukan kartu fisik BCA, GoPay & Mandiri dengan chip EMV, tekstur wave, dan badge saldo kanan.' },
      en: { title: 'Cards — 3D Stack View', desc: 'Physical BCA, GoPay & Mandiri cards with EMV chips, wave textures, and right-aligned balance pills.' },
    },
    {
      src: '/screens/analytics-tools.jpg?v=20',
      id: { title: 'Analitik per Kartu & Ekspor CSV/PDF', desc: 'Rata-rata harian, pembagian pengeluaran per kartu, shortcut modul finansial, dan unduh CSV/PDF.' },
      en: { title: 'Per-Card Analytics & CSV/PDF Export', desc: 'Daily averages, per-card spending bar, quick tool shortcuts, and instant CSV/PDF export.' },
    },
  ];

  // Hero 5-screen mapping -> index in allScreens
  const heroScreenMap = [9, 3, 8, 10, 2];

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
  let activeHeroIdx = 2; // Beranda center
  let activeWalletMode = 'stack';
  let activeAiDemo = 0;
  let activeLightboxIdx = 8;
  let typeTimer = null;

  function renderHeroCaption() {
    const cap = document.getElementById('stageCaption');
    if (!cap) return;
    const item = allScreens[heroScreenMap[activeHeroIdx]];
    if (!item) return;
    const info = item[lang] || item.id;
    cap.textContent = `${info.title} — ${info.desc}`;
  }

  function renderWalletModeCopy() {
    const dict = copy[lang] || copy.id;
    const t = document.getElementById('walletModeTitle');
    const d = document.getElementById('walletModeDesc');
    const frame = document.getElementById('walletSwapFrame');
    if (t) t.textContent = activeWalletMode === 'stack' ? dict.walletStackTitle : dict.walletPocketTitle;
    if (d) d.textContent = activeWalletMode === 'stack' ? dict.walletStackDesc : dict.walletPocketDesc;
    if (frame) frame.dataset.lightboxIdx = activeWalletMode === 'stack' ? '10' : '3';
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
    }, 24);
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
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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

      const count = Math.min(95, Math.max(42, Math.floor((width * height) / 17000)));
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

  /* ---- 2. 5-Phone Interactive Perspective Hero Carousel ---- */
  function initHeroCarousel() {
    const phones = Array.from(document.querySelectorAll('.fan-phone'));
    const tabs = Array.from(document.querySelectorAll('.screen-tab'));
    const stage = document.getElementById('phonesStage');
    const prevBtn = document.getElementById('stagePrev');
    const nextBtn = document.getElementById('stageNext');
    if (!phones.length) return;

    const n = phones.length;
    let autoTimer = null;

    function updatePositions(idx) {
      activeHeroIdx = ((idx % n) + n) % n;
      phones.forEach((phone, i) => {
        let diff = i - activeHeroIdx;
        if (diff > 2) diff -= n;
        if (diff < -2) diff += n;
        phone.dataset.pos = String(diff);
      });
      tabs.forEach((tab) => {
        tab.classList.toggle('active', Number(tab.dataset.selectIdx) === activeHeroIdx);
      });
      renderHeroCaption();
    }

    function startAuto() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      stopAuto();
      autoTimer = setInterval(() => updatePositions(activeHeroIdx + 1), 4800);
    }

    function stopAuto() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    phones.forEach((phone) => {
      phone.addEventListener('click', () => {
        const i = Number(phone.dataset.idx);
        if (i === activeHeroIdx) {
          openLightbox(Number(phone.dataset.lightboxIdx));
        } else {
          updatePositions(i);
          startAuto();
        }
      });
    });

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        updatePositions(Number(tab.dataset.selectIdx));
        startAuto();
      });
    });

    prevBtn?.addEventListener('click', () => {
      updatePositions(activeHeroIdx - 1);
      startAuto();
    });
    nextBtn?.addEventListener('click', () => {
      updatePositions(activeHeroIdx + 1);
      startAuto();
    });

    if (stage) {
      stage.addEventListener('mouseenter', stopAuto);
      stage.addEventListener('mouseleave', startAuto);

      let startX = 0;
      stage.addEventListener('touchstart', (e) => {
        startX = e.changedTouches[0].clientX;
        stopAuto();
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 38) {
          updatePositions(dx < 0 ? activeHeroIdx + 1 : activeHeroIdx - 1);
        }
        startAuto();
      }, { passive: true });
    }

    updatePositions(2);
    startAuto();
  }

  /* ---- 3. Interactive Wallet Stack / Pocket Switcher ---- */
  function initWalletModeSwitcher() {
    const btns = Array.from(document.querySelectorAll('[data-wallet-mode]'));
    const imgs = Array.from(document.querySelectorAll('[data-mode-img]'));
    if (!btns.length) return;

    function setMode(mode) {
      activeWalletMode = mode;
      btns.forEach((b) => b.classList.toggle('active', b.dataset.walletMode === mode));
      imgs.forEach((img) => img.classList.toggle('active', img.dataset.modeImg === mode));
      renderWalletModeCopy();
    }

    btns.forEach((b) => b.addEventListener('click', () => setMode(b.dataset.walletMode)));
  }

  /* ---- 4. Astra AI Interactive Prompt Demo ---- */
  function initAiDemo() {
    const chips = Array.from(document.querySelectorAll('.ai-chip'));
    if (!chips.length) return;
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        playAiTypewriter(Number(chip.dataset.aiDemo));
      });
    });
  }

  /* ---- 5. Filmstrip Gallery Navigation ---- */
  function initGallery() {
    const track = document.getElementById('filmstripTrack');
    const prev = document.getElementById('galPrev');
    const next = document.getElementById('galNext');
    if (!track) return;

    const step = () => Math.min(480, track.clientWidth * 0.72);
    prev?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  }

  /* ---- 6. Full-Screen HD Lightbox ---- */
  function renderLightbox() {
    const item = allScreens[activeLightboxIdx];
    if (!item) return;
    const info = item[lang] || item.id;
    const img = document.getElementById('lbImg');
    const counter = document.getElementById('lbCounter');
    const title = document.getElementById('lbTitle');
    const desc = document.getElementById('lbDesc');
    if (img) {
      img.src = item.src;
      img.alt = info.title;
    }
    if (counter) counter.textContent = `${activeLightboxIdx + 1} / ${allScreens.length}`;
    if (title) title.textContent = info.title;
    if (desc) desc.textContent = info.desc;
  }

  function openLightbox(idx) {
    activeLightboxIdx = ((idx % allScreens.length) + allScreens.length) % allScreens.length;
    renderLightbox();
    const modal = document.getElementById('lightboxModal');
    if (modal) modal.classList.add('open');
  }

  function closeLightbox() {
    document.getElementById('lightboxModal')?.classList.remove('open');
  }

  function initLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (!modal) return;

    document.querySelectorAll('[data-lightbox-idx]').forEach((el) => {
      if (el.classList.contains('fan-phone')) return; // handled in hero carousel
      el.addEventListener('click', () => {
        openLightbox(Number(el.dataset.lightboxIdx));
      });
    });

    document.getElementById('lbClose')?.addEventListener('click', closeLightbox);
    document.getElementById('lbPrev')?.addEventListener('click', () => openLightbox(activeLightboxIdx - 1));
    document.getElementById('lbNext')?.addEventListener('click', () => openLightbox(activeLightboxIdx + 1));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });

    let sx = 0;
    modal.addEventListener('touchstart', (e) => { sx = e.changedTouches[0].clientX; }, { passive: true });
    modal.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 45) {
        openLightbox(dx < 0 ? activeLightboxIdx + 1 : activeLightboxIdx - 1);
      }
    }, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(activeLightboxIdx - 1);
      if (e.key === 'ArrowRight') openLightbox(activeLightboxIdx + 1);
    });
  }

  /* ---- 7. Info Modals ---- */
  function initModals() {
    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const modal = document.getElementById(btn.getAttribute('data-open-modal'));
        if (modal) modal.classList.add('open');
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

  /* ---- 8. Scroll Reveal + Animated Counters ---- */
  function initRevealAndCounters() {
    document.querySelectorAll('.metrics-grid, .bento-grid, .security-grid, .wallet-showcase-grid').forEach((grid) => {
      grid.querySelectorAll('[data-reveal]').forEach((card, idx) => {
        card.style.setProperty('--reveal-delay', `${Math.min(idx * 75, 300)}ms`);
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
            if (counter && !counter.dataset.counted) {
              animateCounter(counter);
            }
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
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
    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---- 9. Scroll Progress, Navbar Morph, Spotlight & 3D Tilt ---- */
  function initMotionPolish() {
    const header = document.getElementById('siteHeader');
    const bar = document.getElementById('scrollProgress');
    let ticking = false;

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY || 0;
        header?.classList.toggle('is-scrolled', y > 28);
        if (bar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)).toFixed(4) : 0})`;
        }
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Radial cursor spotlight on glass cards
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      }, { passive: true });
    });

    // Subtle 3D tilt on phone mockups
    document.querySelectorAll('.tilt-card').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${(x * 10).toFixed(2)}deg) rotateX(${(-y * 10).toFixed(2)}deg) translateY(-4px)`;
      }, { passive: true });
      el.addEventListener('pointerleave', () => {
        el.style.transform = '';
      });
    });

    // Subtle magnetic pull on primary hero buttons
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      }, { passive: true });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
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
    initHeroCarousel();
    initWalletModeSwitcher();
    initAiDemo();
    initGallery();
    initLightbox();
    initModals();
    initRevealAndCounters();
    initMotionPolish();
    loadLatestRelease();
  });
})();
