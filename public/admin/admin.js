(() => {
  const LS_URL = 'astralith_admin_supa_url';
  const LS_ANON = 'astralith_admin_supa_anon';
  const LS_EMAIL = 'astralith_admin_email';

  const DONUT_PALETTE = [
    '#FFE033', // Solar Yellow
    '#2CE5A7', // Mint Emerald
    '#2AA8FF', // Sky Cyan
    '#9B6BFF', // Astral Violet
    '#FF6B6B', // Nova Coral
    '#FFB020', // Warning Amber
  ];

  let sb = null;
  let summaryData = null;
  let errFilter = 'open';
  let liveFeed = null;
  let selectedVersionIdx = null;

  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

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

  // ---------------- TAB NAVIGATION + SLIDING FLOATING PILL DOCK ----------------
  function switchTab(tabName) {
    const items = Array.from(document.querySelectorAll('.dock-item'));
    const targetBtn = items.find((b) => b.getAttribute('data-tab') === tabName);
    if (!targetBtn) return;

    const idx = Number(targetBtn.getAttribute('data-idx') || 0);
    items.forEach((b) => b.classList.toggle('active', b === targetBtn));

    const indicator = $('dock-indicator');
    if (indicator) {
      // itemWidth (58) + gap (8) = 66px per slot
      indicator.style.transform = `translateX(${idx * 66}px)`;
    }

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
        const badge = `v${liveFeed.version}`;
        $('auth-live-version').textContent = `Rilis live: v${liveFeed.version}+${liveFeed.buildNumber}`;
        $('live-ver-pill').textContent = badge;
        $('kpi-live-ver').textContent = badge;
        $('kpi-live-build').textContent = `Build ${liveFeed.buildNumber}`;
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
        '<div class="empty-sheet">Gagal memuat riwayat GitHub.</div>';
    }
  }

  function renderVercelFeed() {
    if (!liveFeed) return;
    $('vercel-feed-card').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
        <strong style="font-size:15px;">Astralith v${esc(liveFeed.version)} <span class="mono-muted">(+${esc(liveFeed.buildNumber)})</span></strong>
        <span class="ltag ${liveFeed.isMandatory ? 'ltag-warning' : 'ltag-update'}">
          ${liveFeed.isMandatory ? 'WAJIB UPDATE' : 'LIVE'}
        </span>
      </div>
      <div style="font-size:12px;color:#9a9aa0;margin-bottom:8px;">Dirilis: ${esc(fmtDate(liveFeed.publishedAt))}</div>
      <div style="white-space:pre-line;font-size:12.5px;color:#e4e4ec;margin-bottom:10px;">${esc(liveFeed.changelogId || liveFeed.changelogEn)}</div>
      <a href="${esc(liveFeed.downloadUrl)}" class="link-subtle" target="_blank" rel="noopener">Unduh APK Live ↗</a>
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
      list.innerHTML = '<div class="empty-sheet">Belum ada riwayat publish.</div>';
      return;
    }
    list.innerHTML = commits
      .map((c) => {
        const sha = (c.sha || '').slice(0, 7);
        const msg = (c.commit?.message || '').split('\n')[0];
        const dt = fmtDate(c.commit?.author?.date);
        return `
          <div class="sheet-item">
            <div class="sheet-item-top">
              <strong style="font-size:13.5px;color:#111;">${esc(msg)}</strong>
              <span class="ltag ltag-muted mono">${esc(sha)}</span>
            </div>
            <div style="font-size:12px;color:#8e8e93;">${esc(dt)}</div>
          </div>
        `;
      })
      .join('');
  }

  // ---------------- DASHBOARD DATA FETCH ----------------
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

    // Hero + 4 Wallet Cards
    $('kpi-users').textContent = fmtNum(u.total_registered);
    $('kpi-users-delta').textContent = `+${fmtNum(u.new_7d)} minggu ini · +${fmtNum(u.new_24h)} (24j)`;

    $('kpi-dau').textContent = fmtNum(a.dau);
    $('kpi-wau-mau').textContent = `WAU ${fmtNum(a.wau)} · MAU ${fmtNum(a.mau)}`;

    $('kpi-installs').textContent = fmtNum(a.total_installs);
    $('kpi-sessions').textContent = `${fmtNum(a.total_sessions)} sesi · ${fmtNum(a.demo_installs)} demo`;

    const unresolved = Number(e.unresolved_count || 0);
    $('kpi-errors').textContent = fmtNum(unresolved);
    $('kpi-errors-sub').textContent = `Total ${fmtNum(e.total_count)} log`;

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

    renderActivityChart(summaryData.daily_active_14d || []);
    renderVersionDonut(summaryData.versions || []);
    renderVaultRows(v, u);

    renderLightDistBars(
      'lang-bars',
      (summaryData.languages || []).map((r) => ({
        label: r.language_code === 'id' ? 'Bahasa Indonesia' : 'English',
        value: Number(r.installs || 0),
      }))
    );
    renderLightDistBars(
      'curr-bars',
      (summaryData.currencies || []).map((r) => ({
        label: r.primary_currency || 'USD',
        value: Number(r.installs || 0),
      }))
    );

    renderErrors(e.recent || []);
    renderAnnouncements(summaryData.announcements || []);
    renderSupabaseReleases(summaryData.releases || []);
  }

  function renderActivityChart(series) {
    const el = $('activity-chart');
    if (!series.length) {
      el.innerHTML =
        '<div style="grid-column:1/-1;text-align:center;color:#9a9aa0;font-size:13px;padding:30px 0;">Belum ada data aktivitas.</div>';
      return;
    }
    const maxVal = Math.max(
      1,
      ...series.map((d) => Math.max(Number(d.active_installs || 0), Number(d.new_users || 0)))
    );
    el.innerHTML = series
      .map((d) => {
        const act = Number(d.active_installs || 0);
        const nw = Number(d.new_users || 0);
        const actPct = Math.max(5, Math.round((act / maxVal) * 100));
        const newPct = Math.max(5, Math.round((nw / maxVal) * 100));
        const dayNum = String(d.day || '').slice(8, 10);
        return `
          <div class="bar-col" title="${esc(d.day)}: ${act} aktif, ${nw} akun baru">
            <div class="bar-pair">
              <div class="bar-stick bar-active" style="height:${actPct}%"></div>
              <div class="bar-stick bar-new" style="height:${newPct}%"></div>
            </div>
            <span class="bar-day">${esc(dayNum)}</span>
          </div>
        `;
      })
      .join('');
  }

  function renderVersionDonut(versions) {
    const donutEl = $('version-donut');
    const legendEl = $('version-legend');

    if (!versions.length) {
      donutEl.innerHTML = `
        <svg class="donut-svg" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="46" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="14"/>
        </svg>
        <div class="donut-center"><strong>0</strong><span>Perangkat</span></div>
      `;
      legendEl.innerHTML = '<div style="font-size:12.5px;color:#9a9aa0;">Menunggu heartbeat pertama dari APK v2.3.0+.</div>';
      return;
    }

    const total = versions.reduce((sum, r) => sum + Number(r.installs || 0), 0) || 1;
    const radius = 46;
    const circ = 2 * Math.PI * radius;
    let offset = 0;

    if (selectedVersionIdx !== null && selectedVersionIdx >= versions.length) {
      selectedVersionIdx = null;
    }

    const circles = versions
      .map((r, i) => {
        const val = Number(r.installs || 0);
        const frac = val / total;
        const dash = Math.max(2, frac * circ - 3);
        const color = DONUT_PALETTE[i % DONUT_PALETTE.length];
        const strokeW = selectedVersionIdx === i ? 17 : 13.5;
        const opacity = selectedVersionIdx === null || selectedVersionIdx === i ? 1 : 0.35;
        const svg = `
          <circle cx="60" cy="60" r="${radius}" fill="none"
            stroke="${color}" stroke-width="${strokeW}" stroke-linecap="round"
            stroke-dasharray="${dash} ${circ}" stroke-dashoffset="${-offset}"
            opacity="${opacity}" style="transition:all 0.25s ease;" />
        `;
        offset += frac * circ;
        return svg;
      })
      .join('');

    const activeItem = selectedVersionIdx !== null ? versions[selectedVersionIdx] : null;
    const centerVal = activeItem ? fmtNum(activeItem.installs) : fmtNum(total);
    const centerLbl = activeItem ? `v${activeItem.app_version}` : 'Total Install';

    donutEl.innerHTML = `
      <svg class="donut-svg" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="${radius}" fill="none" stroke="rgba(255,255,255,0.07)" stroke-width="13.5"/>
        ${circles}
      </svg>
      <div class="donut-center">
        <strong>${esc(centerVal)}</strong>
        <span>${esc(centerLbl)}</span>
      </div>
    `;

    legendEl.innerHTML = versions
      .slice(0, 5)
      .map((r, i) => {
        const val = Number(r.installs || 0);
        const pct = Math.round((val / total) * 100);
        const color = DONUT_PALETTE[i % DONUT_PALETTE.length];
        return `
          <div class="donut-row ${selectedVersionIdx === i ? 'selected' : ''}" data-ver-idx="${i}">
            <div class="donut-row-left">
              <span class="donut-swatch" style="background:${color};"></span>
              <span>v${esc(r.app_version)} <span style="color:#9a9aa0;font-weight:500;">+${esc(r.build_number)}</span></span>
            </div>
            <span class="donut-row-right">${fmtNum(val)} · ${pct}%</span>
          </div>
        `;
      })
      .join('');

    legendEl.querySelectorAll('[data-ver-idx]').forEach((row) => {
      row.addEventListener('click', () => {
        const i = Number(row.getAttribute('data-ver-idx'));
        selectedVersionIdx = selectedVersionIdx === i ? null : i;
        renderVersionDonut(versions);
      });
    });
  }

  function renderVaultRows(v, u) {
    const rows = [
      {
        title: 'Dompet & Kartu',
        sub: 'Rekening bank & e-wallet tersinkron',
        val: v.cards,
        dot: '#FFE033',
        icon: '<rect x="2" y="5" width="20" height="14" rx="3"/><line x1="2" y1="10" x2="22" y2="10"/>',
      },
      {
        title: 'Transaksi Tercatat',
        sub: 'Total riwayat keluar, masuk & transfer',
        val: v.transactions,
        dot: '#2CE5A7',
        icon: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
      },
      {
        title: 'Target Tabungan',
        sub: 'Kantong impian aktif pengguna',
        val: v.savings_goals,
        dot: '#2AA8FF',
        icon: '<path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/>',
      },
      {
        title: 'Utang & Piutang',
        sub: 'Catatan pinjaman & piutang tersimpan',
        val: v.debt_records,
        dot: '#9B6BFF',
        icon: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
      },
      {
        title: 'Tagihan Berulang',
        sub: 'Langganan & cicilan rutin terjadwal',
        val: v.recurring_bills,
        dot: '#FF6B6B',
        icon: '<rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
      },
      {
        title: 'Profil Cloud Sync',
        sub: 'Akun aktif terhubung Supabase',
        val: u.synced_profiles,
        dot: '#16DB29',
        icon: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
      },
    ];

    $('vault-rows').innerHTML = rows
      .map(
        (r) => `
      <div class="tx-row">
        <div class="tx-squircle">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${r.icon}</svg>
          <span class="tx-dot" style="background:${r.dot};"></span>
        </div>
        <div class="tx-info">
          <strong>${esc(r.title)}</strong>
          <span>${esc(r.sub)}</span>
        </div>
        <div class="tx-amount">${fmtNum(r.val)}</div>
      </div>
    `
      )
      .join('');
  }

  function renderLightDistBars(containerId, rows) {
    const el = $(containerId);
    if (!rows.length) {
      el.innerHTML = '<div style="font-size:12.5px;color:#8e8e93;">Belum ada data.</div>';
      return;
    }
    const total = rows.reduce((acc, r) => acc + r.value, 0) || 1;
    el.innerHTML = rows
      .map((r) => {
        const pct = Math.round((r.value / total) * 100);
        return `
          <div>
            <div class="ldist-meta">
              <span>${esc(r.label)}</span>
              <span style="color:#8e8e93;font-family:'JetBrains Mono',monospace;font-size:12px;">${fmtNum(r.value)} (${pct}%)</span>
            </div>
            <div class="ldist-track">
              <div class="ldist-fill" style="width:${Math.max(5, pct)}%"></div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderErrors(items) {
    const el = $('error-list');
    const filtered = errFilter === 'open' ? items.filter((i) => !i.resolved) : items;
    if (!filtered.length) {
      el.innerHTML = `<div class="empty-sheet">${
        errFilter === 'open'
          ? 'Mantap! Tidak ada error aktif yang perlu ditangani.'
          : 'Belum ada error log yang tercatat.'
      }</div>`;
      return;
    }

    el.innerHTML = filtered
      .map(
        (err) => `
      <article class="sheet-item ${err.resolved ? 'is-resolved' : ''}">
        <div class="sheet-item-top">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="ltag ${err.resolved ? 'ltag-update' : 'ltag-error'}">
              ${err.resolved ? 'Selesai' : esc(err.error_type || 'Error')}
            </span>
            <span class="ltag ltag-muted">v${esc(err.app_version)}+${esc(err.build_number)} · ${esc(err.platform)}</span>
            ${err.context ? `<span class="ltag ltag-muted">${esc(err.context)}</span>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:11.5px;color:#8e8e93;">${esc(fmtDate(err.created_at))}</span>
            <button class="btn-sheet-mini" data-toggle-err="${esc(err.id)}" data-next-resolved="${!err.resolved}">
              ${err.resolved ? 'Buka Lagi' : 'Tandai Selesai'}
            </button>
          </div>
        </div>
        <div style="font-size:13.5px;font-weight:700;color:#111;word-break:break-word;">${esc(err.error_message)}</div>
        ${
          err.stack_trace
            ? `<details><summary style="font-size:12px;color:#0066b8;font-weight:700;cursor:pointer;">Lihat Stack Trace</summary><pre class="trace-box" style="margin-top:8px;">${esc(err.stack_trace)}</pre></details>`
            : ''
        }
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

  function renderAnnouncements(items) {
    const el = $('ann-list');
    if (!items.length) {
      el.innerHTML = '<div class="empty-sheet">Belum ada pengumuman. Buat dari formulir di samping.</div>';
      return;
    }

    el.innerHTML = items
      .map((a) => {
        const sevClass =
          a.severity === 'warning'
            ? 'ltag-warning'
            : a.severity === 'update'
              ? 'ltag-update'
              : 'ltag-info';
        return `
          <article class="sheet-item ${a.is_active ? '' : 'is-resolved'}">
            <div class="sheet-item-top">
              <div style="display:flex;gap:6px;">
                <span class="ltag ${sevClass}">${esc(a.severity.toUpperCase())}</span>
                <span class="ltag ${a.is_active ? 'ltag-update' : 'ltag-muted'}">
                  ${a.is_active ? 'AKTIF' : 'NONAKTIF'}
                </span>
              </div>
              <span style="font-size:11.5px;color:#8e8e93;">${esc(fmtDate(a.created_at))}</span>
            </div>
            <strong style="font-size:14.5px;color:#111;">${esc(a.title_id || a.title_en)}</strong>
            <p style="font-size:13px;color:#4a4a55;line-height:1.45;">${esc(a.body_id || a.body_en)}</p>
            <div style="display:flex;gap:8px;margin-top:4px;">
              <button class="btn-sheet-mini" data-toggle-ann="${esc(a.id)}">
                ${a.is_active ? 'Nonaktifkan' : 'Aktifkan'}
              </button>
              <button class="btn-sheet-mini btn-sheet-danger" data-del-ann="${esc(a.id)}">
                Hapus
              </button>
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
      el.innerHTML = '<div class="empty-sheet">Belum ada rilis di tabel app_releases.</div>';
      return;
    }
    el.innerHTML = items
      .map(
        (r) => `
      <div class="sheet-item">
        <div class="sheet-item-top">
          <strong style="font-size:14px;color:#111;">v${esc(r.version)} <span style="color:#8e8e93;font-family:'JetBrains Mono',monospace;font-size:12px;">(+${esc(r.build_number)})</span></strong>
          <span class="ltag ${r.is_mandatory ? 'ltag-warning' : 'ltag-update'}">
            ${r.is_mandatory ? 'WAJIB UPDATE' : 'Opsional'}
          </span>
        </div>
        <div style="font-size:11.5px;color:#8e8e93;">${esc(fmtDate(r.published_at))}</div>
        ${r.changelog_id ? `<div style="font-size:12.5px;color:#3a3a44;white-space:pre-line;">${esc(r.changelog_id)}</div>` : ''}
      </div>
    `
      )
      .join('');
  }

  // ---------------- AUTH & SESSION LIFECYCLE ----------------
  async function enterConsole(user) {
    $('auth-view').classList.add('hidden');
    $('dashboard-view').classList.remove('hidden');
    $('admin-email-label').textContent = user?.email || 'Admin';
    await loadDashboard();
  }

  function leaveConsole() {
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

    const btn = $('btn-login');
    btn.disabled = true;
    btn.querySelector('span').textContent = 'Memverifikasi...';

    try {
      sb = createClient(url, anon);
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      localStorage.setItem(LS_URL, url);
      localStorage.setItem(LS_ANON, anon);
      localStorage.setItem(LS_EMAIL, email);
      await enterConsole(data.user);
    } catch (e) {
      showAlert('auth-error', e.message || 'Login gagal. Periksa konfigurasi & kredensial.');
    } finally {
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Masuk ke Console';
    }
  });

  $('btn-logout').addEventListener('click', async () => {
    try {
      if (sb) await sb.auth.signOut();
    } catch (_) {}
    leaveConsole();
  });

  $('btn-refresh').addEventListener('click', async () => {
    await Promise.all([loadDashboard(), loadPublicReleaseFeeds()]);
    showToast('Data diperbarui');
  });

  $('btn-bell-errors').addEventListener('click', () => switchTab('errors'));

  // Floating Pill Dock clicks
  document.querySelectorAll('.dock-item').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.getAttribute('data-tab')));
  });

  // Hero Quick-Action pills & clickable KPI cards
  document.querySelectorAll('[data-jump]').forEach((el) => {
    el.addEventListener('click', () => switchTab(el.getAttribute('data-jump')));
  });

  // Error filter segmented control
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

  // Announcement publish form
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
      showToast('Pengumuman dipublikasikan ke semua pengguna!');
      await loadDashboard();
    }
  });

  // Release control form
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
      showToast('Rilis disimpan ke Supabase app_releases!');
      await loadDashboard();
    }
  });

  bootstrap();
})();
