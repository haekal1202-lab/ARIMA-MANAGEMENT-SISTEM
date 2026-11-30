window.App = (() => {
  "use strict";

  const menus = [
    ["dashboard", "Dashboard", "▦"],
    ["students", "Siswa", "♙"],
    ["sensei", "Sensei", "◎"],
    ["attendance", "Absensi", "✓"],
    ["billing", "Tagihan", "Rp"],
    ["receipts", "Kuitansi", "▣"],
    ["finance", "Mutasi Keuangan", "↔"],
    ["salary", "Payroll Sensei", "¥"],
    ["reports", "Laporan", "▤"],
    ["settings", "Pengaturan", "⚙"]
  ];

  let user = null;

  const FORM_CONFIG = {
    students: {
      title: "Tambah Siswa", editTitle: "Edit Siswa",
      description: "Lengkapi identitas, kontak keluarga, dan program belajar siswa.",
      idField: "ID_SISWA",
      fields: [
        { key: "ID_SISWA", label: "ID Siswa", type: "text", required: false, placeholder: "Kosongkan untuk ID otomatis" },
        { key: "NAMA", label: "Nama Siswa", type: "text", required: true, placeholder: "Nama lengkap siswa" },
        { key: "NIK", label: "NIK", type: "text", required: false, placeholder: "Nomor Induk Kependudukan" },
        { key: "NO_WA", label: "No. WhatsApp", type: "text", required: true, placeholder: "08xxxxxxxxxx" },
        { key: "NAMA_ORANG_TUA", label: "Nama Orang Tua / Wali", type: "text", required: true, placeholder: "Nama orang tua / wali" },
        { key: "NO_WA_ORANG_TUA", label: "No. WhatsApp Orang Tua / Wali", type: "text", required: false, placeholder: "08xxxxxxxxxx" },
        { key: "PROGRAM", label: "Program", type: "select", required: true, options: ["MAGANG", "TOKUTEI GINOU", "ENGINEER"] },
        { key: "ASRAMA", label: "Asrama", type: "select", required: true, options: ["YA", "TIDAK"] },
        { key: "TANGGAL_MASUK", label: "Tanggal Masuk", type: "date", required: true },
        { key: "SSW", label: "Ikut Program SSW", type: "select", required: false, options: ["YA", "TIDAK"] },
        { key: "SSW_DETAIL", label: "Bidang SSW", type: "combo", required: false, placeholder: "Pilih atau ketik bidang...", options: ["KAIGO", "FOOD SERVICE", "CONSTRUCTION", "AGRICULTURE", "BUILDING CLEANING", "MANUFACTURING", "FISHERY", "AUTO MAINTENANCE", "LAINNYA"] },
        { key: "NILAI_SSW", label: "Nilai Ujian SSW", type: "select", required: false, options: ["LULUS", "TIDAK LULUS", "BELUM UJIAN"] },
        { key: "JFT_LEVEL", label: "Sertifikat JFT", type: "combo", required: false, placeholder: "Pilih level JFT...", options: ["A1", "A2", "A2.1", "A2.2", "B1", "B1.1", "B1.2", "B2", "B2.1", "B2.2"] },
        { key: "JLPT_LEVEL", label: "Sertifikat JLPT", type: "combo", required: false, placeholder: "Pilih level JLPT...", options: ["N5", "N4", "N3", "N2", "N1"] },
        { key: "JFT_JLPT_DATE", label: "Tanggal Sertifikat", type: "date", required: false },
        { key: "FOTO_SISWA_URL", label: "Foto Siswa", type: "file", required: false },
        { key: "CV_URL", label: "File CV", type: "file", required: false },
        { key: "STATUS", label: "Status", type: "select", required: true, options: ["AKTIF", "NONAKTIF", "LULUS", "KELUAR"] }
      ]
    },
    sensei: {
      title: "Tambah Sensei", editTitle: "Edit Sensei",
      description: "Simpan profil pengajar dan tarif per JP untuk perhitungan payroll.",
      idField: "ID_SENSEI",
      fields: [
        { key: "ID_SENSEI", label: "ID Sensei", type: "text", required: false, placeholder: "Kosongkan untuk ID otomatis" },
        { key: "NAMA", label: "Nama Sensei", type: "text", required: true, placeholder: "Nama lengkap sensei" },
        { key: "NO_WA", label: "No. WhatsApp", type: "text", required: false, placeholder: "08xxxxxxxxxx" },
        { key: "EMAIL", label: "Email", type: "email", required: false, placeholder: "email@example.com" },
        { key: "TARIF_PER_JAM", label: "Tarif per JP (45 menit)", type: "number", required: false, placeholder: "0" },
        { key: "STATUS", label: "Status", type: "select", required: true, options: ["AKTIF", "NONAKTIF"] }
      ]
    },
    attendance: {
      title: "Catat Absensi", editTitle: "Edit Absensi", idField: "ATTENDANCE_ID",
      fields: [
        { key: "ATTENDANCE_ID", label: "ID Absensi", type: "text", required: false, placeholder: "Kosongkan untuk ID otomatis" },
        { key: "ACTOR_ID", label: "ID Siswa / Sensei", type: "text", required: true, placeholder: "ID aktor" },
        { key: "ACTOR_TYPE", label: "Tipe Aktor", type: "select", required: true, options: ["STUDENT", "SENSEI"] },
        { key: "SESSION_ID", label: "Session ID", type: "text", required: false, placeholder: "Session ID" },
        { key: "CLASS_ID", label: "Class ID", type: "text", required: false, placeholder: "Class ID" },
        { key: "TANGGAL", label: "Tanggal", type: "date", required: true },
        { key: "JAM_MASUK", label: "Jam Masuk", type: "time", required: false },
        { key: "JAM_KELUAR", label: "Jam Keluar", type: "time", required: false },
        { key: "STATUS", label: "Status", type: "select", required: true, options: ["HADIR", "IZIN", "SAKIT", "ALPA", "TERLAMBAT"] },
        { key: "CATATAN", label: "Catatan", type: "textarea", required: false }
      ]
    },
    billing: {
      title: "Tambah Tagihan", editTitle: "Edit Tagihan", idField: "BILLING_ID",
      fields: [
        { key: "ID_SISWA", label: "ID Siswa", type: "text", required: true },
        { key: "DESCRIPTION", label: "Deskripsi", type: "text", required: true, placeholder: "Contoh: Biaya belajar bulan Oktober" },
        { key: "CATEGORY", label: "Kategori", type: "select", required: true, options: ["BELAJAR", "ASRAMA", "JOB", "LAINNYA"] },
        { key: "AMOUNT", label: "Jumlah", type: "number", required: true, placeholder: "0" },
        { key: "DUE_DATE", label: "Jatuh Tempo", type: "date", required: true },
        { key: "STATUS", label: "Status", type: "select", required: true, options: ["BELUM BAYAR", "LUNAS", "TERTUNGGAK", "CICILAN"] },
        { key: "PENERIMA", label: "Penerima / Penanggung Jawab", type: "select", required: false, options: ["Suwardi, S.T. - Direktur", "Rachmat Septiadi Ujianto - Penanggung Jawab", "M Irvan Haekal - Administrasi"] },
        { key: "NOTES", label: "Catatan", type: "textarea", required: false }
      ]
    },
    finance: {
      title: "Tambah Mutasi Keuangan", editTitle: "Edit Mutasi Keuangan",
      description: "Catat pemasukan atau pengeluaran harian.", idField: "TRANSACTION_ID",
      fields: [
        { key: "DATE", label: "Tanggal", type: "date", required: true },
        { key: "TYPE", label: "Jenis Mutasi", type: "select", required: true, options: ["PEMASUKAN", "PENGELUARAN"] },
        { key: "CATEGORY", label: "Kategori", type: "select", required: true, options: ["SPP", "Pendaftaran", "Seragam", "Donasi", "Gaji", "Operasional", "Utilitas", "Transportasi", "Konsumsi", "Perlengkapan", "Lainnya"] },
        { key: "DESCRIPTION", label: "Keterangan", type: "text", required: true, placeholder: "Contoh: pembayaran SPP bulan Oktober" },
        { key: "AMOUNT", label: "Nominal", type: "number", required: true, placeholder: "0" },
        { key: "PAYMENT_METHOD", label: "Metode", type: "select", required: true, options: ["CASH", "TRANSFER", "QRIS", "LAINNYA"] },
        { key: "REFERENCE_NO", label: "No. Referensi", type: "text", required: false },
        { key: "NOTES", label: "Catatan", type: "textarea", required: false }
      ]
    },
    payments: {
      title: "Tambah Pembayaran", editTitle: "Edit Pembayaran", idField: "PAYMENT_ID",
      fields: [
        { key: "ID_SISWA", label: "ID Siswa", type: "text", required: true },
        { key: "BILLING_ID", label: "ID Tagihan", type: "text", required: true },
        { key: "PAYMENT_DATE", label: "Tanggal Pembayaran", type: "date", required: true },
        { key: "AMOUNT", label: "Jumlah Pembayaran", type: "number", required: true },
        { key: "PAYMENT_METHOD", label: "Metode Pembayaran", type: "select", required: true, options: ["CASH", "TRANSFER", "QRIS", "LAINNYA"] },
        { key: "REFERENCE_NO", label: "Penerima", type: "select", required: false, options: ["Suwardi, S.T. - Direktur", "Rachmat Septiadi Ujianto - Penanggung Jawab", "M Irvan Haekal - Administrasi"] },
        { key: "NOTES", label: "Catatan", type: "textarea", required: false }
      ]
    },
    salary: {
      title: "Payroll Sensei", editTitle: "Edit Payroll",
      description: "Pilih sensei dan periode untuk melihat ringkasan gaji dari absensi.", idField: "SALARY_ID",
      fields: [
        { key: "ID_SENSEI", label: "ID Sensei", type: "text", required: true },
        { key: "PERIOD", label: "Periode", type: "date", required: true }, // <-- DIUBAH DARI "month" MENJADI "date"
        { key: "BONUS", label: "Bonus", type: "number", required: false },
        { key: "TRANSPORT", label: "Transport", type: "number", required: false },
        { key: "DEDUCTION", label: "Potongan", type: "number", required: false },
        { key: "PAYMENT_DATE", label: "Tanggal Pembayaran", type: "date", required: false },
        { key: "PAYMENT_STATUS", label: "Status Pembayaran", type: "select", required: true, options: ["PENDING", "DIBAYAR", "LUNAS"] },
        { key: "PENERIMA", label: "Penerima / Penanggung Jawab", type: "select", required: false, options: ["Suwardi, S.T. - Direktur", "Rachmat Septiadi Ujianto - Penanggung Jawab", "M Irvan Haekal - Administrasi"] },
        { key: "NOTES", label: "Catatan", type: "textarea", required: false }
      ]
    }
  };

  function esc(v) { return String(v ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;"); }
  function formatNumber(v) { const n = Number(v||0); return new Intl.NumberFormat("id-ID").format(Number.isFinite(n)?n:0); }
  function formatRupiah(v) { const n = Number(v||0); return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number.isFinite(n)?n:0); }
  function qs(s,root=document){return root.querySelector(s);}
  function qsa(s,root=document){return Array.from(root.querySelectorAll(s));}
  function getAppRoot(){return document.getElementById("app")||document.getElementById("app-root")||document.querySelector("main")||document.body;}
  function getContentRoot(){return document.getElementById("page-content")||document.getElementById("content")||document.getElementById("app-content")||document.querySelector(".page-content")||getAppRoot();}

  function renderError(el, error) {
    console.error("ARIMA APP ERROR:", error);
    el.innerHTML = `<div class="card"><h3>Terjadi kesalahan</h3><p class="muted">${esc(error?.message || error || "Terjadi kesalahan.")}</p></div>`;
  }

  function showToast(message, type = "success") {
    let toast = document.getElementById("arima-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "arima-toast";
      Object.assign(toast.style, {position:"fixed",right:"24px",bottom:"24px",zIndex:"99999",padding:"14px 18px",borderRadius:"10px",boxShadow:"0 10px 30px rgba(0,0,0,.18)",background:"#111827",color:"#fff",fontSize:"14px"});
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.dataset.type = type;
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.remove(), 3000);
  }

  function getStoredUser() {
    try {
      if (window.Auth && typeof window.Auth.current === "function") { const c = window.Auth.current(); if (c) return c; }
      for (const k of ["arima_session","ARIMA_USER","ARIMA_SESSION"]) {
        const raw = localStorage.getItem(k);
        if (!raw) continue;
        const p = JSON.parse(raw);
        if (p && typeof p === "object") return p;
      }
      return null;
    } catch (e) { return null; }
  }

  function requireAuth() {
    const u = getStoredUser();
    if (!u) { window.location.replace("login.html"); return null; }
    user = u;
    try { const v = JSON.stringify(u); localStorage.setItem("arima_session",v); localStorage.setItem("ARIMA_USER",v); } catch(e){}
    return u;
  }

  function isAdminUser() { return String(user?.role || user?.ROLE || "").trim().toUpperCase() === "ADMIN"; }

  function logout() {
    try {
      if (window.Auth && typeof window.Auth.logout === "function") { window.Auth.logout(); return; }
      ["arima_session","ARIMA_USER","ARIMA_SESSION","ARIMA_TOKEN"].forEach(k=>localStorage.removeItem(k));
      sessionStorage.removeItem("ARIMA_TOKEN");
    } catch(e){}
    window.location.replace("login.html");
  }

  function renderLayout() {
    const root = getAppRoot();
    if (!root) return;
    const adminMenus = ["students","sensei","attendance","billing","receipts","finance","salary","reports","settings"];
    const visibleMenus = menus.filter(m => !adminMenus.includes(m[0]) || isAdminUser());
    root.innerHTML = `
      <div class="arima-layout">
        <aside class="sidebar" id="arima-sidebar">
          <div class="sidebar-brand">
            <div class="sidebar-logo"><img src="assets/logo.webp" alt="Logo"></div>
            <div class="brand-copy">
              <div class="brand-title">ARIMA</div>
              <div class="brand-subtitle">MANAGEMENT SYSTEM</div>
            </div>
          </div>
          <nav class="sidebar-nav" id="arima-menu">
            ${visibleMenus.map(m => `<button type="button" class="nav-item" data-page="${esc(m[0])}"><span class="nav-icon">${m[2]}</span><span>${esc(m[1])}</span></button>`).join("")}
          </nav>
          <div class="sidebar-footer">
            <a class="nav-item nav-link" href="attendance.html"><span class="nav-icon">✓</span><span>Absensi Siswa / Sensei</span></a>
            <button type="button" id="btn-logout" class="nav-item logout-button"><span class="nav-icon">⇥</span><span>Keluar</span></button>
          </div>
        </aside>
        <section class="main-area">
          <header class="topbar">
            <div><button type="button" id="btn-sidebar" class="icon-button" aria-label="Menu">☰</button></div>
            <div class="topbar-user"><span id="topbar-user-name">${esc(user?.name || user?.NAME || "")}</span></div>
          </header>
          <main id="page-content" class="page-content"><div class="card">Memuat aplikasi...</div></main>
        </section>
      </div>
    `;
    qs("#arima-menu")?.addEventListener("click", e => {
      const b = e.target.closest("[data-page]");
      if (b) load(b.dataset.page);
    });
    qs("#btn-logout")?.addEventListener("click", logout);
    qs("#btn-sidebar")?.addEventListener("click", () => qs("#arima-sidebar")?.classList.toggle("collapsed"));
  }

  function setActiveMenu(page) {
    qsa("[data-page]").forEach(b => b.classList.toggle("active", b.dataset.page === page));
  }

  async function load(page) {
    const el = getContentRoot();
    if (!el) return;
    setActiveMenu(page);
    el.innerHTML = `<div class="card"><div class="muted">Memuat...</div></div>`;
    try {
      switch (String(page || "").toLowerCase()) {
        case "dashboard": await renderDashboard(el); break;
        case "students": await renderStudents(el); break;
        case "sensei": await renderSensei(el); break;
        case "attendance": await renderAttendance(el); break;
        case "billing": await renderBilling(el); break;
        case "receipts": await renderReceipts(el); break;
        case "finance": await renderFinance(el); break;
        case "salary": await renderSalary(el); break;
        case "reports": await renderReports(el); break;
        case "settings": await renderSettings(el); break;
        default: await renderDashboard(el);
      }
    } catch (e) { renderError(el, e); }
  }

  function pageHeader(title, desc, btnText = "", btnId = "") {
    return `<div class="page-title"><div><h1>${esc(title)}</h1>${desc ? `<p>${esc(desc)}</p>` : ""}</div>${btnText ? `<button type="button" class="btn btn-primary" id="${esc(btnId)}">+ ${esc(btnText)}</button>` : ""}</div>`;
  }

  function renderTable(rows, columns, options = {}) {
    const data = Array.isArray(rows) ? rows : [];
    if (!data.length) return `<div class="card"><div class="muted">${esc(options.emptyText || "Belum ada data.")}</div></div>`;
    return `
      <div class="table-wrap"><table class="data-table">
        <thead><tr>
          ${columns.map(c => `<th>${esc(c.label || c.key)}</th>`).join("")}
          ${options.actions ? "<th>Aksi</th>" : ""}
        </tr></thead>
        <tbody>
          ${data.map((row, i) => `
            <tr>
              ${columns.map(c => {
                let v = row[c.key];
                if (typeof c.render === "function") v = c.render(v, row, i);
                return `<td>${v === null || v === undefined ? "" : v}</td>`;
              }).join("")}
              ${options.actions ? `<td><div class="table-actions">${options.actions(row, i)}</div></td>` : ""}
            </tr>`).join("")}
        </tbody>
      </table></div>`;
  }

  async function renderDashboard(el) {
    try {
      const r = await API.dashboard();
      const d = r?.data || {};
      el.innerHTML = `
        <div class="page-title"><div><h1>Dashboard</h1><p>Ringkasan operasional LPKS Arima Persada.</p></div></div>
        <div class="cards">
          <div class="card"><div class="muted">Siswa Aktif</div><div class="metric">${formatNumber(d.students)}</div></div>
          <div class="card"><div class="muted">Sensei Aktif</div><div class="metric">${formatNumber(d.sensei)}</div></div>
          <div class="card"><div class="muted">Kehadiran</div><div class="metric">${formatNumber(d.attendance)}%</div></div>
          <div class="card"><div class="muted">Tagihan Pending</div><div class="metric">${formatNumber(d.pendingBilling)}</div></div>
        </div>
        <div class="section"><div class="card"><strong>Selamat datang, ${esc(user?.name || user?.NAME || "User")}</strong><p class="muted">Gunakan menu di sebelah kiri.</p></div></div>`;
    } catch (e) { renderError(el, e); }
  }

  async function renderStudents(el) {
    try {
      const r = await API.students();
      const rows = r?.data || [];
      el.innerHTML = `
        ${pageHeader("Data Siswa", "Kelola data siswa LPKS Arima Persada.", "Tambah Siswa", "btn-add-student")}
        <div class="card">${renderTable(rows, [
          { key: "ID_SISWA", label: "ID" },
          { key: "NAMA", label: "Nama" },
          { key: "NIK", label: "NIK" },
          { key: "NO_WA", label: "WhatsApp" },
          { key: "PROGRAM", label: "Program" },
          { key: "ASRAMA", label: "Asrama" },
          { key: "STATUS", label: "Status" }
        ], { actions: row => `
          <button type="button" class="btn btn-small btn-primary" data-detail-student="${esc(row.ID_SISWA)}" data-row-number="${esc(row.__ROW_NUMBER||"")}">Detail</button>
          <button type="button" class="btn btn-small" data-edit-student="${esc(row.ID_SISWA)}" data-row-number="${esc(row.__ROW_NUMBER||"")}">Edit</button>
          <button type="button" class="btn btn-small btn-danger" data-delete-student="${esc(row.ID_SISWA)}" data-row-number="${esc(row.__ROW_NUMBER||"")}">Hapus</button>
        ` })}</div>`;

      qs("#btn-add-student")?.addEventListener("click", () => openFormModal("students"));
      qsa("[data-edit-student]").forEach(b => b.addEventListener("click", () => {
        const row = rows.find(it => String(it.__ROW_NUMBER) === String(b.dataset.rowNumber)) || rows.find(it => String(it.ID_SISWA) === String(b.dataset.editStudent));
        if (row) openFormModal("students", row);
      }));
      qsa("[data-detail-student]").forEach(b => b.addEventListener("click", () => {
        const row = rows.find(it => String(it.__ROW_NUMBER) === String(b.dataset.rowNumber)) || rows.find(it => String(it.ID_SISWA) === String(b.dataset.detailStudent));
        if (row) openStudentDetailModal(row);
      }));
      qsa("[data-delete-student]").forEach(b => b.addEventListener("click", async () => {
        if (!confirm("Hapus data siswa ini?")) return;
        try {
          const res = await API.delete("students", { ID_SISWA: b.dataset.deleteStudent, __ROW_NUMBER: b.dataset.rowNumber });
          if (res?.success === false) throw new Error(res.message);
          showToast("Data siswa berhasil dihapus.");
          await renderStudents(el);
        } catch (e) { showToast(e.message || "Gagal menghapus.", "error"); }
      }));
    } catch (e) { renderError(el, e); }
  }

  let __chartJsPromise = null;
  function ensureChartJs() {
    if (window.Chart) return Promise.resolve(window.Chart);
    if (!__chartJsPromise) {
      __chartJsPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js";
        s.onload = () => window.Chart ? resolve(window.Chart) : reject(new Error("Chart.js tidak tersedia."));
        s.onerror = () => reject(new Error("Chart.js gagal dimuat."));
        document.head.appendChild(s);
      });
    }
    return __chartJsPromise;
  }

  function defaultStartDate() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-01`; }
  function defaultEndDate() { const d = new Date(); const l = new Date(d.getFullYear(), d.getMonth()+1, 0); return `${l.getFullYear()}-${String(l.getMonth()+1).padStart(2,"0")}-${String(l.getDate()).padStart(2,"0")}`; }

  async function openStudentDetailModal(student) {
    if (!student) return;
    document.getElementById("arima-student-detail")?.remove();
    const modal = document.createElement("div");
    modal.id = "arima-student-detail";
    modal.className = "modal-overlay form-modal";
    modal.innerHTML = `
      <div class="modal form-modal-shell student-detail-shell" role="dialog" aria-modal="true">
        <div class="form-modal-header">
          <div class="form-modal-heading">
            <span class="form-modal-kicker">DETAIL SISWA</span>
            <h2>${esc(student.NAMA || "-")}</h2>
            <p>ID ${esc(student.ID_SISWA || "-")} · ${esc(student.PROGRAM || "-")} · ${esc(student.STATUS || "-")}</p>
          </div>
          <button type="button" class="modal-close" id="sd-close">×</button>
        </div>
        <div class="student-detail-body">
          <section class="student-detail-section"><h3>Data Pribadi</h3>
            <div class="student-detail-grid">
              <div><span>Nama</span><strong>${esc(student.NAMA || "-")}</strong></div>
              <div><span>ID</span><strong>${esc(student.ID_SISWA || "-")}</strong></div>
              <div><span>NIK</span><strong>${esc(student.NIK || "-")}</strong></div>
              <div><span>WhatsApp</span><strong>${esc(student.NO_WA || "-")}</strong></div>
              <div><span>Orang Tua</span><strong>${esc(student.NAMA_ORANG_TUA || "-")}</strong></div>
              <div><span>WA Ortu</span><strong>${esc(student.NO_WA_ORANG_TUA || "-")}</strong></div>
              <div><span>Asrama</span><strong>${esc(student.ASRAMA || "-")}</strong></div>
              <div><span>Tgl Masuk</span><strong>${esc(String(student.TANGGAL_MASUK||"").slice(0,10) || "-")}</strong></div>
            </div>
          </section>
          <section class="student-detail-section"><h3>Program SSW & Sertifikat</h3>
            <div class="student-detail-grid">
              <div><span>Ikut SSW</span><strong>${esc(student.SSW || "Belum diisi")}</strong></div>
              <div><span>Bidang SSW</span><strong>${esc(student.SSW_DETAIL || "-")}</strong></div>
              <div><span>Nilai SSW</span><strong>${esc(student.NILAI_SSW || "-")}</strong></div>
              <div><span>Level JFT</span><strong>${esc(student.JFT_LEVEL || "-")}</strong></div>
              <div><span>Level JLPT</span><strong>${esc(student.JLPT_LEVEL || "-")}</strong></div>
              <div><span>Tgl Sertifikat</span><strong>${esc(String(student.JFT_JLPT_DATE||"").slice(0,10) || "-")}</strong></div>
            </div>
          </section>
          <section class="student-detail-section"><h3>Berkas Siswa</h3>
            <div class="student-detail-grid">
              <div><span>Foto Siswa</span><strong>${student.FOTO_SISWA_URL ? `<a href="${esc(student.FOTO_SISWA_URL)}" target="_blank" rel="noopener">Lihat Foto</a>` : "-"}</strong></div>
              <div><span>File CV</span><strong>${student.CV_URL ? `<a href="${esc(student.CV_URL)}" target="_blank" rel="noopener">Lihat CV</a>` : "-"}</strong></div>
            </div>
          </section>
          <section class="student-detail-section"><h3>Rekap Absensi</h3>
            <div class="student-attendance-filter">
              <label>Dari<input type="date" id="sd-from" value="${defaultStartDate()}"></label>
              <label>Sampai<input type="date" id="sd-to" value="${defaultEndDate()}"></label>
              <button type="button" class="btn btn-primary" id="sd-apply">Terapkan</button>
            </div>
            <div id="sd-attendance-content"><div class="muted" style="padding:20px 0;text-align:center;">Memuat...</div></div>
          </section>
        </div>
      </div>`;
    document.body.appendChild(modal);
    const close = () => { if (modal._chart) { try { modal._chart.destroy(); } catch(_){} } modal.remove(); };
    qs("#sd-close", modal).addEventListener("click", close);
    modal.addEventListener("click", e => { if (e.target === modal) close(); });

    const content = qs("#sd-attendance-content", modal);
    const fromInput = qs("#sd-from", modal);
    const toInput = qs("#sd-to", modal);

    async function loadAttendance() {
      content.innerHTML = `<div class="muted" style="padding:20px 0;text-align:center;">Memuat...</div>`;
      try {
        const r = await API.attendance();
        if (r?.success === false) throw new Error(r.message);
        const from = fromInput.value, to = toInput.value;
        const all = Array.isArray(r?.data) ? r.data : [];
        const sid = String(student.ID_SISWA || "").trim().toUpperCase();
        const filtered = all.filter(row => {
          if (String(row.ACTOR_ID || "").trim().toUpperCase() !== sid) return false;
          if (String(row.ACTOR_TYPE || "").trim().toUpperCase() !== "STUDENT") return false;
          const tgl = String(row.TANGGAL || "").slice(0, 10);
          if (from && tgl < from) return false;
          if (to && tgl > to) return false;
          return true;
        }).sort((a,b) => String(b.TANGGAL||"").localeCompare(String(a.TANGGAL||"")));
        const counts = { HADIR:0, IZIN:0, SAKIT:0, ALPA:0, TERLAMBAT:0 };
        filtered.forEach(row => { const s = String(row.STATUS||"").trim().toUpperCase(); if (counts[s] !== undefined) counts[s]++; });
        const total = filtered.length;
        const totalHadir = counts.HADIR + counts.TERLAMBAT;
        const pct = total ? Math.round(totalHadir / total * 100) : 0;
        if (!total) { content.innerHTML = `<div class="muted" style="padding:20px 0;text-align:center;">Tidak ada data absensi.</div>`; return; }
        content.innerHTML = `
          <div class="student-attendance-stats">
            <div class="stat-card hadir"><strong>${formatNumber(counts.HADIR+counts.TERLAMBAT)}</strong><span>Hadir</span></div>
            <div class="stat-card izin"><strong>${formatNumber(counts.IZIN+counts.SAKIT)}</strong><span>Izin/Sakit</
