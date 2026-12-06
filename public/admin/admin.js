(() => {
  const LS_URL = 'astralith_admin_supa_url';
  const LS_ANON = 'astralith_admin_supa_anon';
  const LS_EMAIL = 'astralith_admin_email';

  let sb = null;
  let summaryData = null;
  let errFilter = 'open';
  let liveFeed = null;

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
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2600);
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

  // ---------------- LIVE VERCEL FEED & GITHUB COMMITS ----------------
  async function loadPublicReleaseFeeds() {
    try {
      const res = await fetch('/version.json?ts=' + Date.now(), { cache: 'no-store' });
      if (res.ok) {
        liveFeed = await res.json();
        const badge = `v${liveFeed.version}+${liveFeed.buildNumber}`;
        $('auth-live-version').textContent = `Rilis live: ${badge}`;
        $('live-ver-pill').textContent = badge;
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
      <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
        <strong>Astralith v${esc(liveFeed.version)} <span class="mono-muted">(build ${esc(liveFeed.buildNumber)})</span></strong>
        <span class="tag ${liveFeed.isMandatory ? 'tag-warning' : 'tag-update'}">
          ${liveFeed.isMandatory ? 'Mandatory' : 'Opsional'}
        </span>
      </div>
      <div class="muted" style="margin-bottom:8px;">Dirilis: ${esc(fmtDate(liveFeed.publishedAt))}</div>
      <div style="white-space:pre-line;font-size:12.5px;color:#dedee8;margin-bottom:10px;">${esc(liveFeed.changelogId || liveFeed.changelogEn)}</div>
      <a href="${esc(liveFeed.downloadUrl)}" class="link-muted" target="_blank" rel="noopener">Unduh APK Live ↗</a>
    `;

    // Pre-fill release form defaults if empty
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
      list.innerHTML = '<div class="empty-state">Belum ada riwayat commit.</div>';
      return;
    }
    list.innerHTML = commits
      .map((c) => {
        const sha = (c.sha || '').slice(0, 7);
        const msg = (c.commit?.message || '').split('\n')[0];
        const dt = fmtDate(c.commit?.author?.date);
        return `
          <div class="item-card">
            <div class="item-top">
              <strong style="font-size:13px;">${esc(msg)}</strong>
              <span class="mono-muted">${esc(sha)}</span>
            </div>
            <div class="muted">${esc(dt)}</div>
          </div>
        `;
      })
      .join('');
  }

  // ---------------- DASHBOARD DATA FETCH ----------------
  async function loadDashboard() {
    if (!sb) return;
    showAlert('console-alert', '');
    $('btn-refresh').disabled = true;
    try {
      const { data, error } = await sb.rpc('admin_get_dashboard_summary');
      if (error) {
        if (String(error.message || '').toLowerCase().includes('access denied')) {
          showAlert(
            'console-alert',
            'Akses ditolak: email akun ini belum terdaftar di tabel public.admin_users Supabase.'
          );
        } else {
          showAlert(
            'console-alert',
            `Gagal memuat ringkasan (${error.message}). Pastikan migrasi SQL developer_monitoring sudah dijalankan di Supabase SQL Editor.`
          );
        }
        return;
      }
      summaryData = data;
      renderAll();
    } catch (e) {
      showAlert('console-alert', `Error koneksi: ${e.message || e}`);
    } finally {
      $('btn-refresh').disabled = false;
    }
  }

  function renderAll() {
    if (!summaryData) return;
    const u = summaryData.users || {};
    const a = summaryData.activity || {};
    const v = summaryData.vault_aggregates || {};
    const e = summaryData.errors || {};

    $('kpi-users').textContent = fmtNum(u.total_registered);
    $('kpi-users-sub').textContent = `+${fmtNum(u.new_7d)} dalam 7 hari · +${fmtNum(u.new_24h)} (24j)`;

    $('kpi-dau').textContent = fmtNum(a.dau);
    $('kpi-wau-mau').textContent = `WAU: ${fmtNum(a.wau)} · MAU: ${fmtNum(a.mau)}`;

    $('kpi-installs').textContent = fmtNum(a.total_installs);
    $('kpi-sessions').textContent = `${fmtNum(a.total_sessions)} sesi · ${fmtNum(a.demo_installs)} demo`;

    const unresolved = Number(e.unresolved_count || 0);
    $('kpi-errors').textContent = fmtNum(unresolved);
    $('kpi-errors-sub').textContent = `Total ${fmtNum(e.total_count)} log tercatat`;

    const badge = $('tab-error-badge');
    if (unresolved > 0) {
      badge.textContent = unresolved > 99 ? '99+' : String(unresolved);
      badge.classList.remove('hidden');
    } else {
      badge.classList.add('hidden');
    }

    // Aggregates
    $('agg-cards').textContent = fmtNum(v.cards);
    $('agg-txs').textContent = fmtNum(v.transactions);
    $('agg-goals').textContent = fmtNum(v.savings_goals);
    $('agg-debts').textContent = fmtNum(v.debt_records);
    $('agg-bills').textContent = fmtNum(v.recurring_bills);
    $('agg-profiles').textContent = fmtNum(u.synced_profiles);

    renderActivityChart(summaryData.daily_active_14d || []);
    renderDistBars(
      'version-bars',
      (summaryData.versions || []).map((r) => ({
        label: `v${r.app_version} (+${r.build_number})`,
        value: Number(r.installs || 0),
      }))
    );
    renderDistBars(
      'lang-bars',
      (summaryData.languages || []).map((r) => ({
        label: r.language_code === 'id' ? 'Indonesia (ID)' : 'English (EN)',
        value: Number(r.installs || 0),
      }))
    );
    renderDistBars(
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
      el.innerHTML = '<div class="empty-state" style="grid-column:1/-1;">Belum ada data aktivitas.</div>';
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
        const actPct = Math.max(3, Math.round((act / maxVal) * 100));
        const newPct = Math.max(3, Math.round((nw / maxVal) * 100));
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

  function renderDistBars(containerId, rows) {
    const el = $(containerId);
    if (!rows.length) {
      el.innerHTML = '<div class="empty-state">Belum ada data perangkat.</div>';
      return;
    }
    const total = rows.reduce((acc, r) => acc + r.value, 0) || 1;
    el.innerHTML = rows
      .map((r) => {
        const pct = Math.round((r.value / total) * 100);
        return `
          <div class="dist-row">
            <div class="dist-meta">
              <span>${esc(r.label)}</span>
              <span class="mono-muted">${fmtNum(r.value)} (${pct}%)</span>
            </div>
            <div class="dist-track">
              <div class="dist-fill" style="width:${Math.max(4, pct)}%"></div>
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
      el.innerHTML = `<div class="empty-state">${
        errFilter === 'open'
          ? 'Mantap! Tidak ada error yang belum terselesaikan.'
          : 'Belum ada error log yang tercatat.'
      }</div>`;
      return;
    }

    el.innerHTML = filtered
      .map(
        (err) => `
      <article class="item-card ${err.resolved ? 'is-resolved' : ''}">
        <div class="item-top">
          <div>
            <span class="tag ${err.resolved ? 'tag-update' : 'tag-error'}">
              ${err.resolved ? 'Selesai' : esc(err.error_type || 'Error')}
            </span>
            <span class="tag tag-muted">v${esc(err.app_version)}+${esc(err.build_number)} · ${esc(err.platform)}</span>
            ${err.context ? `<span class="tag tag-muted">${esc(err.context)}</span>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="muted">${esc(fmtDate(err.created_at))}</span>
            <button class="btn-mini" data-toggle-err="${esc(err.id)}" data-next-resolved="${!err.resolved}">
              ${err.resolved ? 'Buka Lagi' : 'Tandai Selesai'}
            </button>
          </div>
        </div>
        <div style="font-size:13px;font-weight:600;word-break:break-word;">${esc(err.error_message)}</div>
        ${
          err.stack_trace
            ? `<details><summary class="muted" style="cursor:pointer;">Lihat Stack Trace</summary><pre class="trace-box" style="margin-top:8px;">${esc(err.stack_trace)}</pre></details>`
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
        if (error) {
          showAlert('console-alert', error.message);
        } else {
          showToast(nextVal ? 'Error ditandai selesai' : 'Error dibuka kembali');
          await loadDashboard();
        }
      });
    });
  }

  function renderAnnouncements(items) {
    const el = $('ann-list');
    if (!items.length) {
      el.innerHTML = '<div class="empty-state">Belum ada pengumuman. Buat dari formulir di samping.</div>';
      return;
    }

    el.innerHTML = items
      .map((a) => {
        const sevClass =
          a.severity === 'warning'
            ? 'tag-warning'
            : a.severity === 'update'
              ? 'tag-update'
              : 'tag-info';
        return `
          <article class="item-card ${a.is_active ? '' : 'is-resolved'}">
            <div class="item-top">
              <div>
                <span class="tag ${sevClass}">${esc(a.severity.toUpperCase())}</span>
                <span class="tag ${a.is_active ? 'tag-update' : 'tag-muted'}">
                  ${a.is_active ? 'AKTIF' : 'NONAKTIF'}
                </span>
              </div>
              <span class="muted">${esc(fmtDate(a.created_at))}</span>
            </div>
            <strong style="font-size:14px;">${esc(a.title_id || a.title_en)}</strong>
            <p style="font-size:12.5px;color:#cfcfe0;line-height:1.45;">${esc(a.body_id || a.body_en)}</p>
            <div style="display:flex;gap:8px;margin-top:4px;">
              <button class="btn-mini" data-toggle-ann="${esc(a.id)}">
                ${a.is_active ? 'Nonaktifkan' : 'Aktifkan'}
              </button>
              <button class="btn-mini" style="color:var(--coral);border-color:rgba(255,107,107,0.3);" data-del-ann="${esc(a.id)}">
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
      el.innerHTML = '<div class="empty-state">Belum ada entri di tabel app_releases Supabase.</div>';
      return;
    }
    el.innerHTML = items
      .map(
        (r) => `
      <div class="item-card">
        <div class="item-top">
          <strong>v${esc(r.version)} <span class="mono-muted">(+${esc(r.build_number)})</span></strong>
          <span class="tag ${r.is_mandatory ? 'tag-warning' : 'tag-update'}">
            ${r.is_mandatory ? 'WAJIB UPDATE' : 'Opsional'}
          </span>
        </div>
        <div class="muted">${esc(fmtDate(r.published_at))}</div>
        ${r.changelog_id ? `<div style="font-size:12px;color:#d2d2df;white-space:pre-line;">${esc(r.changelog_id)}</div>` : ''}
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
      } catch (_) {
        // Stay on login view
      }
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
    btn.textContent = 'Memverifikasi...';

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
      btn.textContent = 'Masuk ke Console';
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

  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      $(`tab-${target}`).classList.add('active');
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
    if (error) {
      showAlert('console-alert', error.message);
    } else {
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
    if (error) {
      showAlert('console-alert', error.message);
    } else {
      showToast('Rilis disimpan ke Supabase app_releases!');
      await loadDashboard();
    }
  });

  bootstrap();
})();
