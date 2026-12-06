(() => {
  const SUPABASE_URL = 'https://cqtibojaqlpxifqnwldt.supabase.co';
  const SUPABASE_ANON_KEY = 'sb_publishable_JelimF8TIQDSghclDWT7VQ_zbxkBdx4';
  const GITHUB_RELEASES_API = 'https://api.github.com/repos/dreverrse/astralith-web/releases/latest';
  const FALLBACK_APK_URL = 'https://github.com/dreverrse/astralith-web/releases/download/v2.0.0/astralith-v2.0.0.apk';

  const i18n = {
    id: {
      navFeatures: 'Fitur',
      navSecurity: 'Keamanan',
      navInstall: 'Cara Install',
      navPrivacy: 'Privasi',
      navDownload: 'Unduh APK',
      heroTitle: 'Kendalikan seluruh uangmu dalam satu orbit.',
      heroLead: 'Aplikasi manajemen keuangan pribadi untuk Android dengan Astralith Glass Wallet 120 FPS, scan struk OCR 100% offline, target tabungan, catatan utang/piutang, dan sinkronisasi cloud terenkripsi — tanpa iklan.',
      downloadBtn: 'Unduh Astralith APK',
      installGuideBtn: 'Cara Install di Android',
      metaNoAds: '✓ 100% Bebas Iklan & Auto-Update',
      walletHint: 'Ketuk kartu di atas saku kaca untuk mencoba animasi interaktif',
      logosCaption: 'Mendukung 44+ Logo & Warna Otomatis E-Wallet, Bank Indonesia & Crypto',
      featEyebrow: 'FITUR LENGKAP',
      featTitle: 'Dirancang cepat, tenang, dan benar-benar berguna setiap hari.',
      featSub: 'Semua kebutuhan manajemen keuangan pribadi hadir dalam satu aplikasi ringan tanpa iklan dan tanpa langganan paksa.',
      f1Title: 'Astralith Glass Wallet',
      f1Desc: 'Tumpukan kartu dompet digital 3D dengan saku kaca frosted glass real-time, deteksi warna & logo resmi otomatis, batas bulanan, dan fitur Freeze.',
      f2Title: 'Scan Struk Otomatis (Offline OCR)',
      f2Desc: 'Foto struk belanja Indomaret, kafe, atau SPBU — nama toko, total nominal, dan kategori langsung terisi otomatis 100% di perangkat tanpa internet.',
      f3Title: 'Target Tabungan (Kantong Impian)',
      f3Desc: 'Atur target dana darurat, gadget, atau liburan lengkap dengan progress bar, tanggal target, dan top-up langsung dari saldo dompetmu.',
      f4Title: 'Catat Utang & Piutang',
      f4Desc: 'Pisahkan utang saya dan piutang teman, pantau tanggal jatuh tempo, catat pembayaran cicilan parsial, dan perbarui saldo dompet otomatis.',
      f5Title: 'Kalkulator Inline & Insight Grafik',
      f5Desc: 'Hitung pengeluaran langsung di papan angka transaksi (mis. 45.000+12.500), plus laporan harian, bulanan, tahunan, serta ekspor PDF & CSV.',
      f6Title: 'Pengingat Harian & Auto-Update',
      f6Desc: 'Notifikasi pengingat catat pengeluaran native Android di jam pilihanmu, ditambah pembaruan versi terbaru langsung dari dalam aplikasi.',
      secEyebrow: 'PRIVASI & KEAMANAN',
      secTitle: 'Datamu milikmu sepenuhnya. Terenkripsi sejak detik pertama.',
      secDesc: 'Astralith bekerja offline-first. Kamu bebas memakai aplikasi sepenuhnya di HP dengan backup file JSON lokal, atau mengaktifkan sinkronisasi Supabase Cloud opsional.',
      readPrivacyBtn: 'Baca Kebijakan Privasi →',
      s1Title: 'Enkripsi SQLCipher + Android Keystore',
      s1Desc: 'Database lokal terenkripsi AES-256 dengan kunci aman di hardware perangkat + kunci PIN & Biometrik.',
      s2Title: 'Sinkronisasi Cloud & Restore File JSON',
      s2Desc: 'Sinkron otomatis lewat Supabase RLS (Email/Google) atau ekspor & pilih file .json langsung dari penyimpanan ponsel.',
      s3Title: 'Kontrol Penuh & Hapus Akun Permanen',
      s3Desc: 'Reset data atau hapus akun secara permanen kapan saja langsung dari Pengaturan Profil.',
      instEyebrow: 'INSTALASI LANGSUNG',
      instTitle: 'Pasang dalam 30 detik di HP Android kamu.',
      instSub: 'Tidak perlu Play Store. Setelah terpasang, pembaruan versi terbaru bisa diunduh otomatis dari dalam aplikasi.',
      step1Title: 'Unduh File APK',
      step1Desc: 'Ketuk tombol Unduh Astralith APK di halaman ini untuk mendapatkan versi resmi terbaru.',
      step2Title: 'Izinkan Instalasi',
      step2Desc: 'Buka file APK dari notifikasi/Downloads, lalu aktifkan "Pasang aplikasi tidak dikenal" jika diminta Android.',
      step3Title: 'Buka & Update Otomatis',
      step3Desc: 'Mulai catat keuanganmu! Saat rilis baru tersedia, Astralith akan memberi tahu dan memasang update dalam 1 ketukan.',
      changelogEyebrow: 'CATATAN RILIS TERBARU',
      downloadThisVersion: 'Unduh Versi Ini',
      ctaTitle: 'Siap merapikan keuanganmu hari ini?',
      ctaSub: 'Unduh Astralith gratis untuk Android — cepat, terenkripsi, bebas iklan, dan selalu terbarui otomatis.',
      footerTag: 'Manajemen keuangan pribadi offline-first.',
    },
    en: {
      navFeatures: 'Features',
      navSecurity: 'Security',
      navInstall: 'Install Guide',
      navPrivacy: 'Privacy',
      navDownload: 'Download APK',
      heroTitle: 'Master your entire financial orbit.',
      heroLead: 'Offline-first Android money management featuring the 120 FPS Astralith Glass Wallet, 100% on-device OCR receipt scanner, savings goals, debt tracker, and encrypted cloud sync — zero ads.',
      downloadBtn: 'Download Astralith APK',
      installGuideBtn: 'How to Install on Android',
      metaNoAds: '✓ 100% Ad-Free & In-App Auto-Update',
      walletHint: 'Tap any peeking card above the frosted pocket to test the interactive wallet',
      logosCaption: 'Supports 44+ Official E-Wallet, Digital Bank & Crypto Brand Logos',
      featEyebrow: 'EVERYTHING YOU NEED',
      featTitle: 'Fast, calm, and built for everyday money clarity.',
      featSub: 'Every personal finance essential crafted into one lightweight Android app without ads or dark patterns.',
      f1Title: 'Astralith Glass Wallet',
      f1Desc: '3D fanned digital cards behind a real-time frosted glass pocket, automatic official brand logos & colors, monthly limits, and instant Freeze.',
      f2Title: 'Offline OCR Receipt Scanner',
      f2Desc: 'Snap a receipt photo from camera or gallery — merchant name, total amount, and category auto-fill 100% on-device with zero cloud uploads.',
      f3Title: 'Savings Goals',
      f3Desc: 'Track emergency funds, gear, or travel targets with animated progress bars, target dates, and 1-tap wallet top-ups.',
      f4Title: 'Debts & Receivables Tracker',
      f4Desc: 'Separate what you owe and what friends owe you, monitor due dates, record partial payments, and sync balances automatically.',
      f5Title: 'Inline Calculator & Visual Insights',
      f5Desc: 'Calculate amounts right on the transfer keypad (e.g. 45.000+12.500), plus daily/monthly/yearly charts and PDF/CSV reports.',
      f6Title: 'Smart Reminders & Auto-Update',
      f6Desc: 'Native Android daily logging reminders at your chosen time, plus seamless 1-tap APK updates directly inside the app.',
      secEyebrow: 'PRIVACY & SECURITY',
      secTitle: 'Your money data stays yours. Encrypted from day one.',
      secDesc: 'Astralith works completely offline-first with portable JSON backups on your phone, plus optional Supabase Row-Level Security cloud sync.',
      readPrivacyBtn: 'Read Privacy Policy →',
      s1Title: 'SQLCipher AES-256 + Android Keystore',
      s1Desc: 'Encrypted local vault backed by hardware keystore protection, plus optional PIN & Biometric lock.',
      s2Title: 'Cloud Sync & Native JSON File Restore',
      s2Desc: 'Sync seamlessly with Email/Google via Supabase RLS or pick a .json backup file directly from phone storage.',
      s3Title: 'Full Control & Permanent Deletion',
      s3Desc: 'Wipe data or permanently delete your account anytime directly inside Profile Settings.',
      instEyebrow: 'DIRECT ANDROID INSTALL',
      instTitle: 'Installed on your Android phone in 30 seconds.',
      instSub: 'No Play Store required. Once installed, future releases download and update smoothly right inside Astralith.',
      step1Title: 'Download Official APK',
      step1Desc: 'Tap Download Astralith APK on this page to grab the latest verified release.',
      step2Title: 'Allow Install Permission',
      step2Desc: 'Open the downloaded APK and allow "Install unknown apps" if prompted by Android.',
      step3Title: 'Launch & Auto-Update',
      step3Desc: 'Start tracking immediately — Astralith notifies you automatically whenever a newer version drops.',
      changelogEyebrow: 'LATEST RELEASE NOTES',
      downloadThisVersion: 'Download This Release',
      ctaTitle: 'Ready to bring clarity to your money?',
      ctaSub: 'Download Astralith free for Android — fast, encrypted, ad-free, and automatically updated.',
      footerTag: 'Offline-first personal money management.',
    },
  };

  let currentLang = localStorage.getItem('astralith_lang') || 'id';
  let latestRelease = {
    version: '2.0.0',
    downloadUrl: FALLBACK_APK_URL,
    changelogId:
      '• Scan Struk Otomatis (100% offline on-device OCR)\n• Target Tabungan / Kantong Impian (Savings Goals)\n• Catat Utang & Piutang lengkap dengan cicilan & status lunas\n• Pengingat Harian native Android (Smart Reminders)\n• Halaman Kebijakan Privasi & Hapus Akun Permanen\n• Welcome Page baru bertema Monochrome Celestial Orbit',
    changelogEn:
      '• 100% Offline On-Device OCR Receipt Scanner\n• Savings Goals with animated progress & wallet top-ups\n• Debts & Receivables tracker with partial payments & due alerts\n• Native Android Daily Smart Reminders\n• In-app Privacy Policy & Permanent Account Deletion\n• Redesigned Monochrome Celestial Orbit Welcome Page',
  };

  function applyTranslations() {
    const dict = i18n[currentLang] || i18n.id;
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) toggleBtn.textContent = currentLang.toUpperCase();
    renderReleaseInfo();
  }

  function renderReleaseInfo() {
    const v = latestRelease.version.replace(/^v/i, '');
    const badge = document.getElementById('versionBadge');
    const btnTag = document.getElementById('btnVersionTag');
    const clVer = document.getElementById('changelogVersion');
    const clBody = document.getElementById('changelogBody');

    if (badge) {
      badge.textContent = currentLang === 'id'
        ? `v${v} Terbaru · Android APK`
        : `v${v} Latest · Android APK`;
    }
    if (btnTag) btnTag.textContent = `v${v}`;
    if (clVer) clVer.textContent = `Astralith v${v}`;
    if (clBody) {
      clBody.textContent = currentLang === 'id'
        ? (latestRelease.changelogId || latestRelease.changelogEn)
        : (latestRelease.changelogEn || latestRelease.changelogId);
    }
    document.querySelectorAll('.js-download-link').forEach((a) => {
      a.setAttribute('href', latestRelease.downloadUrl || FALLBACK_APK_URL);
    });
  }

  async function fetchLiveRelease() {
    // 1. Try Supabase public.app_releases first
    try {
      const res = await fetch(
        `${SUPABASE_URL}/rest/v1/app_releases?select=*&order=build_number.desc&limit=1`,
        { headers: { apikey: SUPABASE_ANON_KEY } }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows.length > 0 && rows[0].download_url) {
          latestRelease = {
            version: rows[0].version || '2.0.0',
            downloadUrl: rows[0].download_url,
            changelogId: rows[0].changelog_id || latestRelease.changelogId,
            changelogEn: rows[0].changelog_en || latestRelease.changelogEn,
          };
          renderReleaseInfo();
          return;
        }
      }
    } catch (_) {}

    // 2. Fallback to public GitHub Releases API (dreverrse/astralith-web)
    try {
      const res = await fetch(GITHUB_RELEASES_API, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (res.ok) {
        const data = await res.json();
        const apkAsset = (data.assets || []).find((a) =>
          (a.name || '').toLowerCase().endsWith('.apk')
        );
        if (data.tag_name) {
          latestRelease = {
            version: data.tag_name.replace(/^v/i, ''),
            downloadUrl: apkAsset?.browser_download_url || data.html_url || FALLBACK_APK_URL,
            changelogId: data.body || latestRelease.changelogId,
            changelogEn: data.body || latestRelease.changelogEn,
          };
          const sizeMeta = document.getElementById('apkSizeMeta');
          if (sizeMeta && apkAsset?.size) {
            const mb = (apkAsset.size / (1024 * 1024)).toFixed(0);
            sizeMeta.textContent = `✓ ${mb} MB · Offline OCR`;
          }
          renderReleaseInfo();
        }
      }
    } catch (_) {}
  }

  // Interactive Astralith Glass Wallet
  function initGlassWallet() {
    const cards = Array.from(document.querySelectorAll('.wallet-card'));
    const pocket = document.getElementById('glassPocket');
    const labelEl = document.getElementById('pocketLabel');
    const balanceEl = document.getElementById('pocketBalance');
    const actionsEl = document.getElementById('pocketActions');
    if (!cards.length || !pocket) return;

    let activeCard = null;

    function resetWallet() {
      activeCard = null;
      cards.forEach((c) => c.classList.remove('selected', 'dimmed'));
      labelEl.textContent = 'Total Balance';
      balanceEl.textContent = 'Rp 24.850.000';
      actionsEl.classList.remove('visible');
    }

    cards.forEach((card) => {
      card.addEventListener('click', (e) => {
        e.stopPropagation();
        if (activeCard === card) {
          resetWallet();
          return;
        }
        activeCard = card;
        cards.forEach((c) => {
          c.classList.toggle('selected', c === card);
          c.classList.toggle('dimmed', c !== card);
        });
        labelEl.textContent = card.dataset.label || 'Wallet Card';
        balanceEl.textContent = card.dataset.balance || 'Rp 0';
        actionsEl.classList.add('visible');
      });
    });

    pocket.addEventListener('click', resetWallet);
  }

  // Celestial Monochrome Starlight Orbit Canvas Backdrop
  function initStarfield() {
    const canvas = document.getElementById('starfield');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let t = 0;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawStar(x, y, r, alpha) {
      const inner = r * 0.26;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x + inner, y - inner, x + r, y);
      ctx.quadraticCurveTo(x + inner, y + inner, x, y + r);
      ctx.quadraticCurveTo(x - inner, y + inner, x - r, y);
      ctx.quadraticCurveTo(x - inner, y - inner, x, y - r);
      ctx.closePath();
      ctx.fillStyle = `rgba(255,255,255,${alpha.toFixed(3)})`;
      ctx.fill();
      ctx.restore();
    }

    const stars = [
      [0.84, 0.14, 7.5, 0.0],
      [0.89, 0.10, 4.5, 1.4],
      [0.87, 0.20, 3.8, 2.6],
      [0.12, 0.22, 4.6, 0.9],
      [0.18, 0.56, 3.4, 3.2],
      [0.76, 0.52, 4.0, 4.1],
      [0.08, 0.78, 3.2, 1.7],
      [0.92, 0.74, 3.6, 5.2],
    ];

    function frame() {
      t += 0.012;
      ctx.clearRect(0, 0, w, h);

      // Subtle monochrome starlight glow
      const cx = w * 0.52;
      const cy = h * 0.28;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.55);
      grad.addColorStop(0, 'rgba(255,255,255,0.06)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.015)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Tilted hairline orbits echoing Astralith icon
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.38);
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.max(w * 0.42, 260), Math.max(w * 0.16, 110), 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.max(w * 0.58, 360), Math.max(w * 0.24, 160), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      for (const [nx, ny, r, off] of stars) {
        const alpha = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2 + off));
        drawStar(w * nx, h * ny, r, alpha);
      }
      requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(frame);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('langToggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        currentLang = currentLang === 'id' ? 'en' : 'id';
        localStorage.setItem('astralith_lang', currentLang);
        applyTranslations();
      });
    }
    applyTranslations();
    initGlassWallet();
    initStarfield();
    fetchLiveRelease();
  });
})();
