(() => {
  const LS_URL = 'astralith_admin_supa_url';
  const LS_ANON = 'astralith_admin_supa_anon';
  const LS_EMAIL = 'astralith_admin_email';

  let sb = null;
  let summaryData = null;
  let liveFeed = null;

  let errFilter = 'open';
  let chartRange = '14'; // '7' | '14' | 'versions' | 'prefs'
  let chartMetric = 'active'; // 'active' | 'new' | 'total'
  let activeBarIdx = null;

  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeHttpsUrl(raw, fallback = '#') {
    try {
      const parsed = new URL(String(raw || '').trim());
      if (parsed.protocol !== 'https:') return fallback;
      return parsed.href;
    } catch (_) {
      return fallback;
    }
  }

  function isValidSupabaseUrl(raw) {
    return /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(String(raw || '').trim());
  }

  // Idle auto-logout (30 minutes) + brute-force login throttle
  const IDLE_TIMEOUT_MS = 30 * 60 * 1000;
  let idleTimer = null;
  let failedLoginAttempts = 0;
  let loginLockedUntil = 0;

  function resetIdleTimer() {
    if ($('dashboard-view').classList.contains('hidden')) return;
    clearTimeout(idleTimer);
    idleTimer = setTimeout(async () => {
      try {
        if (sb) await sb.auth.signOut();
      } catch (_) {}
      leaveConsole();
      showAlert('auth-error', 'Sesi admin berakhir otomatis karena tidak aktif selama 30 menit.');
    }, IDLE_TIMEOUT_MS);
  }

  ['pointerdown', 'keydown', 'scroll'].forEach((evt) => {
    window.addEventListener(evt, resetIdleTimer, { passive: true });
  });

  function fmtNum(n) {
    return new Intl.NumberFormat('id-ID').format(Number(n) || 0);
  }

  function fmtDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function dayShortName(isoDay) {
    const d = new Date(isoDay + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return String(isoDay).slice(8, 10);
    const names = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    return names[d.getDay()];
  }

  function showToast(msg) {
    const el = $('console-toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function showAlert(targetId, msg) {
    const el = $(targetId);
    if (!msg) {
      el.classList.add('hidden');
      el.textContent = '';
      return;
    }
    el.textContent = msg;
    el.classList.remove('hidden');
  }

  function createClient(url, anon) {
    if (!window.supabase || !window.supabase.createClient) {
      throw new Error('Supabase SDK gagal dimuat. Periksa koneksi internet.');
    }
    return window.supabase.createClient(url.trim(), anon.trim(), {
      auth: { persistSession: true, autoRefreshToken: true },
    });
  }

  // ---------------- TAB NAVIGATION (FLOATING WHITE DOCK) ----------------
  function switchTab(tabName) {
    document.querySelectorAll('.dock-btn').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    const panel = $(`tab-${tabName}`);
    if (panel) panel.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------------- LIVE VERCEL FEED & GITHUB COMMITS ----------------
  async function loadPublicReleaseFeeds() {
    try {
      const res = await fetch('/version.json?ts=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        liveFeed = await res.json();
        const ver = `v${liveFeed.version}`;
        $('auth-live-version').textContent = `Rilis live: ${ver}+${liveFeed.buildNumber}`;
        $('chip-live-ver').textContent = `Android · ${ver}`;
        $('al-live-ver').textContent = ver;
        renderVercelFeed();
      }
    } catch (_) {
      $('auth-live-version').textContent = 'version.json tidak tersedia';
    }

    try {
      const gh = await fetch(
        'https://api.github.com/repos/dreverrse/astralith-web/commits?per_page=8'
      );
      if (gh.ok) {
        const commits = await gh.json();
        renderGithubCommits(commits);
      }
    } catch (_) {
      $('gh-commits-list').innerHTML =
        '<div class="empty-state">Gagal memuat riwayat GitHub.</div>';
    }
  }

  function renderVercelFeed() {
    if (!liveFeed) return;
    $('vercel-feed-card').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
        <strong style="font-size:16px;">Astralith v${esc(liveFeed.version)} <span class="mono-muted">(+${esc(liveFeed.buildNumber)})</span></strong>
        <span class="${liveFeed.isMandatory ? 'peach-pill' : 'mint-pill'}">
          ${liveFeed.isMandatory ? 'WAJIB UPDATE' : 'LIVE VERCEL'}
        </span>
      </div>
      <div class="tiny-muted" style="margin-bottom:8px;">Dirilis: ${esc(fmtDate(liveFeed.publishedAt))}</div>
      <div style="white-space:pre-line;font-size:13px;color:#2e3240;margin-bottom:10px;line-height:1.5;">${esc(liveFeed.changelogId || liveFeed.changelogEn)}</div>
      <a href="${esc(safeHttpsUrl(liveFeed.downloadUrl, '/downloads/astralith-latest.apk'))}" class="link-ink" target="_blank" rel="noopener noreferrer" style="font-size:13px;">Unduh APK Live ↗</a>
    `;

    if (!$('rel-version').value) $('rel-version').value = liveFeed.version || '';
    if (!$('rel-build').value) $('rel-build').value = liveFeed.buildNumber || '';
    if (!$('rel-url').value) {
      $('rel-url').value =
        liveFeed.downloadUrl ||
        'https://astralith-web-theta.vercel.app/downloads/astralith-latest.apk';
    }
  }

  function renderGithubCommits(commits) {
    const list = $('gh-commits-list');
    if (!Array.isArray(commits) || commits.length === 0) {
      list.innerHTML = '<div class="empty-state">Belum ada riwayat publish.</div>';
      return;
    }
    const sqClasses = ['sq-blue', 'sq-yellow', 'sq-peach', 'sq-mint', 'sq-pink'];
    list.innerHTML = commits
      .map((c, idx) => {
        const sha = (c.sha || '').slice(0, 7);
        const msg = (c.commit?.message || '').split('\n')[0];
        const dt = fmtDate(c.commit?.author?.date);
        const num = String(idx + 1).padStart(2, '0');
        return `
          <div class="ranked-card">
            <div class="ranked-main">
              <span class="rank-num">${num}</span>
              <div class="pastel-sq ${sqClasses[idx % sqClasses.length]}">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="1.05" y1="12" x2="7" y2="12"/><line x1="17.01" y1="12" x2="22.96" y2="12"/></svg>
              </div>
              <div class="ranked-info">
                <strong>${esc(msg)}</strong>
                <span>${esc(dt)}</span>
              </div>
              <div class="ranked-right">
                <span class="mint-pill mono">${esc(sha)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // ---------------- LOAD DASHBOARD SUMMARY ----------------
  async function loadDashboard() {
    if (!sb) return;
    showAlert('console-alert', '');
    const refreshBtn = $('btn-refresh');
    refreshBtn.disabled = true;
    refreshBtn.classList.add('is-spinning');
    try {
      const { data, error } = await sb.rpc('admin_get_dashboard_summary');
      if (error) {
        if (String(error.message || '').toLowerCase().includes('access denied')) {
          showAlert(
            'console-alert',
            'Akses ditolak: email akun ini belum terdaftar di public.admin_users Supabase.'
          );
        } else {
          showAlert('console-alert', `Gagal memuat ringkasan (${error.message}).`);
        }
        return;
      }
      summaryData = data;
      renderAll();
    } catch (e) {
      showAlert('console-alert', `Error koneksi: ${e.message || e}`);
    } finally {
      refreshBtn.disabled = false;
      refreshBtn.classList.remove('is-spinning');
    }
  }

  function renderAll() {
    if (!summaryData) return;
    const u = summaryData.users || {};
    const a = summaryData.activity || {};
    const v = summaryData.vault_aggregates || {};
    const e = summaryData.errors || {};
    const anns = summaryData.announcements || [];

    const totalUsers = Number(u.total_registered || 0);
    const unresolved = Number(e.unresolved_count || 0);
    const activeAnns = anns.filter((x) => x.is_active).length;

    // Overview KPIs
    $('kpi-users').textContent = fmtNum(totalUsers);
    $('kpi-users-sub').textContent = `+${fmtNum(u.new_7d)} minggu ini`;
    $('stack-more-pill').textContent = `+${Math.max(0, totalUsers)}`;
    $('updated-at-label').textContent = `Diperbarui ${fmtDate(summaryData.generated_at)}`;

    $('kpi-dau').textContent = fmtNum(a.dau);
    $('kpi-wau-mau').textContent = `WAU ${fmtNum(a.wau)} · MAU ${fmtNum(a.mau)}`;

    $('kpi-installs').textContent = fmtNum(a.total_installs);
    $('kpi-sessions').textContent = `${fmtNum(a.total_sessions)} sesi · ${fmtNum(a.demo_installs)} demo`;

    $('kpi-errors').textContent = fmtNum(unresolved);
    $('kpi-errors-sub').textContent = `Total ${fmtNum(e.total_count)} log`;

    // Badges
    const badgeTxt = unresolved > 99 ? '99+' : String(unresolved);
    ['bell-badge', 'dock-error-dot'].forEach((id) => {
      const el = $(id);
      if (unresolved > 0) {
        el.textContent = badgeTxt;
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    });

    // Alerts tab summary
    $('al-open-err').textContent = fmtNum(unresolved);
    $('al-total-err').textContent = fmtNum(e.total_count);
    $('al-active-ann').textContent = fmtNum(activeAnns);
    $('alerts-summary-meta').textContent = `${fmtNum(unresolved)} error aktif · ${fmtNum(activeAnns)} pengumuman aktif`;

    // Vault totals in Analytics secondary card
    const coreCount = Number(v.transactions || 0) + Number(v.cards || 0);
    const toolsCount =
      Number(v.savings_goals || 0) +
      Number(v.debt_records || 0) +
      Number(v.recurring_bills || 0);
    const grandTotal = coreCount + toolsCount + Number(u.synced_profiles || 0);
    $('vault-grand-total').textContent = fmtNum(grandTotal);
    $('cbar-core-val').textContent = fmtNum(coreCount);
    $('cbar-tools-val').textContent = fmtNum(toolsCount);
    const denom = Math.max(1, coreCount + toolsCount);
    $('cbar-core-fill').style.width = `${Math.max(8, Math.round((coreCount / denom) * 100))}%`;
    $('cbar-tools-fill').style.width = `${Math.max(8, Math.round((toolsCount / denom) * 100))}%`;

    renderOverviewSpark(summaryData.daily_active_14d || []);
    renderCapsuleChart();
    renderVaultRankedList(v, u);
    renderErrors(e.recent || []);
    renderAnnouncements(anns);
    renderSupabaseReleases(summaryData.releases || []);
  }

  function renderOverviewSpark(series) {
    const el = $('overview-mini-bars');
    const slice = series.slice(-10);
    if (!slice.length) {
      el.innerHTML = '<span class="tiny-muted">Menunggu data aktivitas pertama...</span>';
      return;
    }
    const vals = slice.map((d) => Number(d.active_installs || 0) + Number(d.new_users || 0));
    const maxV = Math.max(1, ...vals);
    let peakIdx = 0;
    vals.forEach((val, i) => {
      if (val >= vals[peakIdx]) peakIdx = i;
    });
    el.innerHTML = vals
      .map((val, i) => {
        const pct = Math.max(18, Math.round((val / maxV) * 100));
        return `<div class="mini-spark-bar ${i === peakIdx ? 'is-peak' : ''}" style="height:${pct}%"></div>`;
      })
      .join('');
  }

  // ---------------- SIGNATURE CAPSULE BAR CHART (PRD CENTER PHONE) ----------------
  function renderCapsuleChart() {
    if (!summaryData) return;
    const container = $('capsule-chart');
    const segWrap = $('chart-metric-seg');

    let bars = [];
    if (chartRange === '7' || chartRange === '14') {
      segWrap.classList.remove('hidden');
      const series = (summaryData.daily_active_14d || []).slice(chartRange === '7' ? -7 : -10);
      $('chart-card-title').textContent = 'Performa Aktivitas';
      $('chart-card-sub').textContent =
        chartMetric === 'new'
          ? 'Akun baru terdaftar per hari'
          : chartMetric === 'total'
            ? 'Gabungan perangkat aktif & akun baru'
            : 'Perangkat aktif per hari';

      bars = series.map((d) => {
        const act = Number(d.active_installs || 0);
        const nw = Number(d.new_users || 0);
        const val = chartMetric === 'new' ? nw : chartMetric === 'total' ? act + nw : act;
        return {
          label: chartRange === '7' ? dayShortName(d.day) : String(d.day || '').slice(8, 10),
          value: val,
          fullLabel: d.day,
        };
      });
    } else if (chartRange === 'versions') {
      segWrap.classList.add('hidden');
      $('chart-card-title').textContent = 'Distribusi Versi APK';
      $('chart-card-sub').textContent = 'Jumlah install per versi rilis';
      bars = (summaryData.versions || []).slice(0, 7).map((r) => ({
        label: `v${r.app_version}`,
        value: Number(r.installs || 0),
        fullLabel: `v${r.app_version} (+${r.build_number})`,
      }));
    } else {
      segWrap.classList.add('hidden');
      $('chart-card-title').textContent = 'Bahasa & Mata Uang';
      $('chart-card-sub').textContent = 'Preferensi perangkat aktif';
      const langs = (summaryData.languages || []).map((r) => ({
        label: (r.language_code || 'EN').toUpperCase(),
        value: Number(r.installs || 0),
        fullLabel: r.language_code === 'id' ? 'Indonesia' : 'English',
      }));
      const currs = (summaryData.currencies || []).map((r) => ({
        label: r.primary_currency || 'USD',
        value: Number(r.installs || 0),
        fullLabel: r.primary_currency || 'USD',
      }));
      bars = [...langs, ...currs];
    }

    if (!bars.length) {
      container.innerHTML =
        '<div style="width:100%;text-align:center;color:#7f8799;font-size:13px;align-self:center;">Belum ada data perangkat. Buka APK v2.3.0+ untuk mulai mencatat.</div>';
      return;
    }

    const maxV = Math.max(1, ...bars.map((b) => b.value));
    if (activeBarIdx === null || activeBarIdx >= bars.length) {
      // Auto-highlight highest bar (just like Friday in the PRD!)
      let best = bars.length - 1;
      bars.forEach((b, i) => {
        if (b.value >= bars[best].value) best = i;
      });
      activeBarIdx = best;
    }

    container.innerHTML = bars
      .map((b, i) => {
        const pct = Math.max(18, Math.round((b.value / maxV) * 100));
        const isActive = i === activeBarIdx;
        return `
          <div class="cap-col ${isActive ? 'is-active' : ''}" data-bar-idx="${i}" title="${esc(b.fullLabel)}: ${fmtNum(b.value)}">
            <div class="cap-bar-wrap">
              ${isActive ? `<span class="cap-callout">${fmtNum(b.value)}</span>` : ''}
              <div class="cap-bar" style="height:${pct}%"></div>
            </div>
            <span class="cap-lbl">${esc(b.label)}</span>
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('[data-bar-idx]').forEach((col) => {
      col.addEventListener('click', () => {
        activeBarIdx = Number(col.getAttribute('data-bar-idx'));
        renderCapsuleChart();
      });
    });
  }

  // ---------------- RANKED PASTEL SQUIRCLE VAULT LIST (PRD RIGHT PHONE) ----------------
  function renderVaultRankedList(v, u) {
    const items = [
      {
        title: 'Dompet & Kartu',
        sub: 'Rekening bank & e-wallet',
        val: Number(v.cards || 0),
        sq: 'sq-yellow',
        tag: 'Tersinkron',
        icon: '<rect x="2" y="5" width="20" height="14" rx="3"/><line x1="2" y1="10" x2="22" y2="10"/>',
      },
      {
        title: 'Transaksi Tercatat',
        sub: 'Keluar, masuk & transfer',
        val: Number(v.transactions || 0),
        sq: 'sq-pink',
        tag: 'RLS Aktif',
        icon: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
      },
      {
        title: 'Target Tabungan',
        sub: 'Kantong impian pengguna',
        val: Number(v.savings_goals || 0),
        sq: 'sq-peach',
        tag: 'Goals',
        icon: '<path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/>',
      },
      {
        title: 'Utang & Piutang',
        sub: 'Catatan pinjaman aktif',
        val: Number(v.debt_records || 0),
        sq: 'sq-blue',
        tag: 'Debts',
        icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>',
      },
      {
        title: 'Tagihan Berulang',
        sub: 'Langganan rutin terjadwal',
        val: Number(v.recurring_bills || 0),
        sq: 'sq-mint',
        tag: 'Auto',
        icon: '<rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
      },
      {
        title: 'Profil Cloud Sync',
        sub: 'Akun aktif terhubung cloud',
        val: Number(u.synced_profiles || 0),
        sq: 'sq-blue',
        tag: 'Synced',
        icon: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
      },
    ];

    $('vault-ranked-list').innerHTML = items
      .map(
        (it, idx) => `
      <div class="ranked-card">
        <div class="ranked-main">
          <span class="rank-num">${String(idx + 1).padStart(2, '0')}</span>
          <div class="pastel-sq ${it.sq}">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${it.icon}</svg>
          </div>
          <div class="ranked-info">
            <strong>${esc(it.title)}</strong>
            <span>${esc(it.sub)}</span>
          </div>
          <div class="ranked-right">
            <span class="ranked-val">${fmtNum(it.val)}</span>
            <span class="mint-pill">↗ ${esc(it.tag)}</span>
          </div>
        </div>
      </div>
    `
      )
      .join('');
  }

  // ---------------- ERRORS LIST ----------------
  function renderErrors(items) {
    const el = $('error-list');
    const filtered = errFilter === 'open' ? items.filter((i) => !i.resolved) : items;
    if (!filtered.length) {
      el.innerHTML = `<div class="empty-state">${
        errFilter === 'open'
          ? 'Mantap! Tidak ada error aktif yang perlu ditangani.'
          : 'Belum ada error log yang tercatat.'
      }</div>`;
      return;
    }

    el.innerHTML = filtered
      .map(
        (err, idx) => `
      <article class="ranked-card ${err.resolved ? 'is-muted' : ''}">
        <div class="ranked-main">
          <span class="rank-num">${String(idx + 1).padStart(2, '0')}</span>
          <div class="pastel-sq ${err.resolved ? 'sq-mint' : 'sq-coral'}">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <div class="ranked-info">
            <strong>${esc(err.error_type || 'Error')}</strong>
            <span>v${esc(err.app_version)}+${esc(err.build_number)} · ${esc(fmtDate(err.created_at))}</span>
          </div>
          <div class="ranked-right">
            <span class="${err.resolved ? 'mint-pill' : 'coral-pill'}">${err.resolved ? 'Selesai' : 'Aktif'}</span>
          </div>
        </div>
        <div style="font-size:13px;color:#2e3240;word-break:break-word;line-height:1.45;">${esc(err.error_message)}</div>
        ${
          err.stack_trace
            ? `<details><summary style="font-size:12px;color:#4c6fff;font-weight:700;cursor:pointer;">Lihat Stack Trace</summary><pre class="trace-box" style="margin-top:8px;">${esc(err.stack_trace)}</pre></details>`
            : ''
        }
        <div class="action-row">
          <button class="btn-soft-sm" data-toggle-err="${esc(err.id)}" data-next-resolved="${!err.resolved}">
            ${err.resolved ? 'Buka Kembali' : 'Tandai Selesai'}
          </button>
        </div>
      </article>
    `
      )
      .join('');

    el.querySelectorAll('[data-toggle-err]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-toggle-err');
        const nextVal = btn.getAttribute('data-next-resolved') === 'true';
        btn.disabled = true;
        const { error } = await sb.rpc('admin_toggle_error_resolved', {
          p_error_id: id,
          p_resolved: nextVal,
        });
        if (error) showAlert('console-alert', error.message);
        else {
          showToast(nextVal ? 'Error ditandai selesai' : 'Error dibuka kembali');
          await loadDashboard();
        }
      });
    });
  }

  // ---------------- ANNOUNCEMENTS LIST ----------------
  function renderAnnouncements(items) {
    const el = $('ann-list');
    if (!items.length) {
      el.innerHTML = '<div class="empty-state">Belum ada pengumuman. Klik "+ Buat Baru" di atas.</div>';
      return;
    }

    el.innerHTML = items
      .map((a, idx) => {
        const sq =
          a.severity === 'warning'
            ? 'sq-peach'
            : a.severity === 'update'
              ? 'sq-mint'
              : 'sq-blue';
        const pill =
          a.severity === 'warning'
            ? 'peach-pill'
            : a.severity === 'update'
              ? 'mint-pill'
              : 'mint-pill';
        return `
          <article class="ranked-card ${a.is_active ? '' : 'is-muted'}">
            <div class="ranked-main">
              <span class="rank-num">${String(idx + 1).padStart(2, '0')}</span>
              <div class="pastel-sq ${sq}">
                <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              </div>
              <div class="ranked-info">
                <strong>${esc(a.title_id || a.title_en)}</strong>
                <span>${esc(fmtDate(a.created_at))}</span>
              </div>
              <div class="ranked-right">
                <span class="${a.is_active ? pill : 'coral-pill'}">${a.is_active ? 'AKTIF' : 'OFF'}</span>
              </div>
            </div>
            <p style="font-size:13px;color:#4a5064;line-height:1.48;">${esc(a.body_id || a.body_en)}</p>
            <div class="action-row">
              <button class="btn-soft-sm" data-toggle-ann="${esc(a.id)}">
                ${a.is_active ? 'Nonaktifkan' : 'Aktifkan'}
              </button>
              <button class="btn-soft-sm btn-soft-danger" data-del-ann="${esc(a.id)}">Hapus</button>
            </div>
          </article>
        `;
      })
      .join('');

    el.querySelectorAll('[data-toggle-ann]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-toggle-ann');
        const target = items.find((x) => x.id === id);
        if (!target) return;
        btn.disabled = true;
        const { error } = await sb.rpc('admin_upsert_announcement', {
          p_id: target.id,
          p_title_id: target.title_id,
          p_title_en: target.title_en,
          p_body_id: target.body_id,
          p_body_en: target.body_en,
          p_severity: target.severity,
          p_action_url: target.action_url,
          p_is_active: !target.is_active,
        });
        if (error) showAlert('console-alert', error.message);
        else {
          showToast(target.is_active ? 'Pengumuman dinonaktifkan' : 'Pengumuman diaktifkan');
          await loadDashboard();
        }
      });
    });

    el.querySelectorAll('[data-del-ann]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-del-ann');
        if (!confirm('Hapus pengumuman ini permanen?')) return;
        btn.disabled = true;
        const { error } = await sb.rpc('admin_delete_announcement', { p_id: id });
        if (error) showAlert('console-alert', error.message);
        else {
          showToast('Pengumuman dihapus');
          await loadDashboard();
        }
      });
    });
  }

  function renderSupabaseReleases(items) {
    const el = $('supabase-releases-list');
    if (!items.length) {
      el.innerHTML = '<div class="empty-state">Belum ada entri di app_releases.</div>';
      return;
    }
    el.innerHTML = items
      .map(
        (r, idx) => `
      <div class="ranked-card">
        <div class="ranked-main">
          <span class="rank-num">${String(idx + 1).padStart(2, '0')}</span>
          <div class="pastel-sq sq-peach">
            <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v14"/><path d="m7 11 5 5 5-5"/><path d="M5 20h14"/></svg>
          </div>
          <div class="ranked-info">
            <strong>Astralith v${esc(r.version)}</strong>
            <span>Build ${esc(r.build_number)} · ${esc(fmtDate(r.published_at))}</span>
          </div>
          <div class="ranked-right">
            <span class="${r.is_mandatory ? 'peach-pill' : 'mint-pill'}">
              ${r.is_mandatory ? 'WAJIB' : 'Opsional'}
            </span>
          </div>
        </div>
        ${r.changelog_id ? `<div style="font-size:12.5px;color:#4a5064;white-space:pre-line;line-height:1.45;">${esc(r.changelog_id)}</div>` : ''}
      </div>
    `
      )
      .join('');
  }

  // ---------------- AUTH LIFECYCLE ----------------
  async function enterConsole(user) {
    $('auth-view').classList.add('hidden');
    $('dashboard-view').classList.remove('hidden');
    const email = user?.email || 'admin';
    $('admin-email-chip').textContent = email.split('@')[0];
    $('admin-initials').textContent = email.slice(0, 2).toUpperCase();
    resetIdleTimer();
    await loadDashboard();
  }

  function leaveConsole() {
    clearTimeout(idleTimer);
    summaryData = null;
    $('dashboard-view').classList.add('hidden');
    $('auth-view').classList.remove('hidden');
  }

  async function bootstrap() {
    loadPublicReleaseFeeds();

    const savedUrl = localStorage.getItem(LS_URL) || '';
    const savedAnon = localStorage.getItem(LS_ANON) || '';
    const savedEmail = localStorage.getItem(LS_EMAIL) || '';

    if (savedUrl) $('input-url').value = savedUrl;
    if (savedAnon) $('input-anon').value = savedAnon;
    if (savedEmail) $('input-email').value = savedEmail;
    if (savedUrl && savedAnon) $('config-details').open = false;

    if (savedUrl && savedAnon) {
      try {
        sb = createClient(savedUrl, savedAnon);
        const { data } = await sb.auth.getSession();
        if (data?.session?.user) {
          await enterConsole(data.session.user);
        }
      } catch (_) {}
    }
  }

  // ---------------- EVENT LISTENERS ----------------
  $('login-form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    showAlert('auth-error', '');
    const url = $('input-url').value.trim();
    const anon = $('input-anon').value.trim();
    const email = $('input-email').value.trim();
    const password = $('input-password').value;

    if (Date.now() < loginLockedUntil) {
      const waitSec = Math.ceil((loginLockedUntil - Date.now()) / 1000);
      showAlert('auth-error', `Terlalu banyak percobaan gagal. Coba lagi dalam ${waitSec} detik.`);
      return;
    }

    if (!isValidSupabaseUrl(url)) {
      showAlert('auth-error', 'URL Supabase tidak valid. Harus HTTPS resmi (*.supabase.co).');
      return;
    }

    const btn = $('btn-login');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Memverifikasi...';

    try {
      sb = createClient(url, anon);
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;

      // Enforce server-side admin verification BEFORE entering console
      const { data: isAdmin, error: adminErr } = await sb.rpc('is_astralith_admin');
      if (adminErr || !isAdmin) {
        await sb.auth.signOut();
        throw new Error('Akses ditolak: akun ini bukan admin terverifikasi Astralith.');
      }

      failedLoginAttempts = 0;
      loginLockedUntil = 0;
      $('input-password').value = '';
      localStorage.setItem(LS_URL, url);
      localStorage.setItem(LS_ANON, anon);
      localStorage.setItem(LS_EMAIL, email);
      await enterConsole(data.user);
    } catch (e) {
      failedLoginAttempts += 1;
      if (failedLoginAttempts >= 5) {
        loginLockedUntil = Date.now() + 60 * 1000;
        failedLoginAttempts = 0;
      }
      showAlert('auth-error', e.message || 'Login gagal. Periksa konfigurasi & kredensial.');
    } finally {
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Masuk ke Console';
    }
  });

  $('btn-logout').addEventListener('click', async () => {
    if (!confirm('Keluar dari Developer Console?')) return;
    try {
      if (sb) await sb.auth.signOut();
    } catch (_) {}
    leaveConsole();
  });

  async function doRefresh() {
    await Promise.all([loadDashboard(), loadPublicReleaseFeeds()]);
    showToast('Data diperbarui');
  }

  $('btn-refresh').addEventListener('click', doRefresh);
  document.querySelectorAll('.js-refresh-trigger').forEach((b) =>
    b.addEventListener('click', doRefresh)
  );
  $('btn-bell-errors').addEventListener('click', () => switchTab('alerts'));

  // Floating White Pill Dock
  document.querySelectorAll('.dock-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  // Jump triggers
  document.querySelectorAll('[data-jump]').forEach((el) => {
    el.addEventListener('click', () => switchTab(el.getAttribute('data-jump')));
  });

  // Analytics period pills
  document.querySelectorAll('.p-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      chartRange = btn.getAttribute('data-range');
      activeBarIdx = null;
      document.querySelectorAll('.p-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCapsuleChart();
    });
  });

  // Analytics inner segmented control
  document.querySelectorAll('.iseg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      chartMetric = btn.getAttribute('data-metric');
      activeBarIdx = null;
      document.querySelectorAll('.iseg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCapsuleChart();
    });
  });

  // Alerts subtabs
  document.querySelectorAll('[data-al-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-al-tab');
      document.querySelectorAll('[data-al-tab]').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.al-subview').forEach((v) => v.classList.remove('active'));
      btn.classList.add('active');
      $(`al-view-${target}`).classList.add('active');
    });
  });

  // Releases subtabs
  document.querySelectorAll('[data-rel-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-rel-tab');
      document.querySelectorAll('[data-rel-tab]').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.rel-subview').forEach((v) => v.classList.remove('active'));
      btn.classList.add('active');
      $(`rel-view-${target}`).classList.add('active');
    });
  });

  // Error filter
  document.querySelectorAll('[data-err-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      errFilter = btn.getAttribute('data-err-filter');
      document.querySelectorAll('[data-err-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (summaryData?.errors) renderErrors(summaryData.errors.recent || []);
    });
  });

  $('btn-clear-resolved').addEventListener('click', async () => {
    if (!sb) return;
    if (!confirm('Hapus semua error log yang sudah selesai?')) return;
    const { data, error } = await sb.rpc('admin_clear_resolved_errors');
    if (error) showAlert('console-alert', error.message);
    else {
      showToast(`${data || 0} log selesai dibersihkan`);
      await loadDashboard();
    }
  });

  // Publish Announcement
  $('ann-form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (!sb) return;
    const titleId = $('ann-title-id').value.trim();
    const bodyId = $('ann-body-id').value.trim();
    const titleEn = $('ann-title-en').value.trim() || titleId;
    const bodyEn = $('ann-body-en').value.trim() || bodyId;
    const severity = $('ann-severity').value;

    const { error } = await sb.rpc('admin_upsert_announcement', {
      p_title_id: titleId,
      p_title_en: titleEn,
      p_body_id: bodyId,
      p_body_en: bodyEn,
      p_severity: severity,
      p_is_active: true,
    });
    if (error) showAlert('console-alert', error.message);
    else {
      $('ann-form').reset();
      showToast('Pengumuman dipublikasikan!');
      await loadDashboard();
      // Jump straight to announcements list
      document.querySelector('[data-al-tab="announcements"]')?.click();
    }
  });

  // Publish Release
  $('release-form').addEventListener('submit', async (ev) => {
    ev.preventDefault();
    if (!sb) return;
    const { error } = await sb.rpc('admin_publish_release', {
      p_version: $('rel-version').value.trim(),
      p_build_number: Number($('rel-build').value),
      p_download_url: $('rel-url').value.trim(),
      p_changelog_id: $('rel-notes-id').value.trim(),
      p_changelog_en: $('rel-notes-en').value.trim(),
      p_is_mandatory: $('rel-mandatory').checked,
    });
    if (error) showAlert('console-alert', error.message);
    else {
      showToast('Rilis disimpan ke Supabase!');
      await loadDashboard();
    }
  });

  bootstrap();
})();
