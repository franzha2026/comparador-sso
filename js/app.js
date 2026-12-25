(() => {
  "use strict";

  const NORMAS = {
    ley: { corto: "Ley 29783", mini: "Ley", largo: "Ley N° 29783 – Ley de Seguridad y Salud en el Trabajo" },
    ds005: { corto: "DS 005-2012-TR", mini: "DS 005", largo: "D.S. N° 005-2012-TR – Reglamento de la Ley 29783" },
    ds024: { corto: "DS 024-2016-EM", mini: "DS 024", largo: "D.S. N° 024-2016-EM – Reglamento de SSO en Minería" },
  };
  const N_KEYS = ["ley", "ds005", "ds024"];

  const COMPARACION = {
    igual: { label: "Igual", corto: "Igual", icon: "🟰", color: "var(--c-igual)" },
    ds024: { label: "DS 024 más exigente", corto: "DS 024 +", icon: "⬆", color: "var(--c-ds024)" },
    general: { label: "Ley / DS 005 más exigente", corto: "General +", icon: "⬆", color: "var(--c-general)" },
    solo024: { label: "Solo DS 024", corto: "Solo DS 024", icon: "⛏", color: "var(--c-solo024)" },
    sologeneral: { label: "Solo Ley / DS 005", corto: "Solo general", icon: "📘", color: "var(--c-sologeneral)" },
  };

  const ESTADOS = {
    cumple: { label: "Cumple", icon: "✓" },
    parcial: { label: "Parcial", icon: "½" },
    no: { label: "No cumple", icon: "✗" },
    na: { label: "No aplica", icon: "N/A" },
  };

  // Elementos del SGSST (los que no tienen datos aparecen como "Próximamente")
  const TEMAS_PLAN = [
    { id: "capacitacion", nombre: "Capacitación", icono: "🎓" },
    { id: "comite", nombre: "Comité de SST", icono: "👥" },
    { id: "politica", nombre: "Política y planificación", icono: "📜" },
    { id: "iperc", nombre: "IPERC y control de riesgos", icono: "⚠️" },
    { id: "inspecciones", nombre: "Inspecciones", icono: "🔍" },
    { id: "epp", nombre: "EPP", icono: "🦺" },
    { id: "examenes", nombre: "Exámenes médicos", icono: "🩺" },
    { id: "accidentes", nombre: "Investigación de accidentes", icono: "📋" },
    { id: "emergencias", nombre: "Plan de emergencias", icono: "🚨" },
    { id: "registros", nombre: "Registros y auditorías", icono: "🗃️" },
  ];

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = { tema: "capacitacion", vista: "matriz", filtroComp: null, grupo: "", q: "", abiertos: new Set() };

  const STORE_KEY = "sso-checklist-v1";
  let store = (() => {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { return {}; }
  })();
  const saveStore = () => localStorage.setItem(STORE_KEY, JSON.stringify(store));
  const keyFor = (req) => `${state.tema}:${req.id}`;
  const tema = () => window.SSO_TEMAS[state.tema];

  // ---------- helpers ----------
  const refLabel = ([art, det]) => (/^anexo/i.test(art) ? art : `Art. ${art}`) + (det ? ` ${det}` : "");
  const shortDet = (det) =>
    det
      .replace(/^lit\. /, "")
      .replace(/num\. /g, "n.")
      .replace("penúltimo párrafo", "penúlt. párr.")
      .replace("último párrafo", "últ. párr.")
      .replace(/^párrafo /, "párr. ");
  const refShort = ([art, det]) => (/^anexo/i.test(art) ? art : art) + (det ? ` ${shortDet(det)}` : "");

  const refBtn = (norma, r, short = false) =>
    `<button class="ref ref--${norma}" data-norma="${norma}" data-art="${esc(r[0])}" title="${esc(
      NORMAS[norma].corto + " · " + refLabel(r)
    )} — ver texto oficial">${esc(short ? refShort(r) : refLabel(r))}</button>`;

  const matches = (req) => {
    if (state.filtroComp && req.comparacion !== state.filtroComp) return false;
    if (state.grupo && req.grupo !== state.grupo) return false;
    if (!state.q) return true;
    const hay = [req.requisito, req.nota, req.responsable, req.evidencia, req.grupo];
    N_KEYS.forEach((n) => {
      if (req[n]) {
        hay.push(req[n].texto);
        req[n].refs.forEach((r) => hay.push(refLabel(r), r[0]));
      }
    });
    return hay.join(" ").toLowerCase().includes(state.q.toLowerCase());
  };

  const badge = (key, short = false) => {
    const c = COMPARACION[key];
    return `<span class="badge" style="--bc:${c.color}" title="${esc(c.label)}">${c.icon} ${esc(short ? c.corto : c.label)}</span>`;
  };

  const byGroup = (reqs) => {
    const out = new Map(tema().grupos.map((g) => [g, []]));
    reqs.forEach((r) => out.get(r.grupo).push(r));
    return [...out].filter(([, list]) => list.length);
  };

  // ---------- topics ----------
  function renderTopics() {
    $("#topics").innerHTML = TEMAS_PLAN.map((t) => {
      const data = window.SSO_TEMAS[t.id];
      return `<button class="topic-card ${t.id === state.tema ? "is-active" : ""}" data-tema="${t.id}" ${data ? "" : "disabled"}>
        <span class="topic-card__icon">${t.icono}</span>
        <span class="topic-card__name">${esc(t.nombre)}</span>
        <span class="topic-card__meta">${data ? `${data.requisitos.length} requisitos` : "Próximamente"}</span>
      </button>`;
    }).join("");
  }

  // ---------- overview (visual summary) ----------
  function renderOverview() {
    const reqs = tema().requisitos;
    const total = reqs.length;
    const cov = (n) => reqs.filter((r) => r[n]).length;
    const bars = N_KEYS.map((n) => {
      const c = cov(n);
      return `<div class="cov">
        <div class="cov__top"><span class="cov__name col-${n}">${NORMAS[n].corto}</span><b>${c}<small>/${total}</small></b></div>
        <div class="cov__bar"><span class="cov__fill cov__fill--${n}" style="width:${(c / total) * 100}%"></span></div>
      </div>`;
    }).join("");
    const seg = Object.entries(COMPARACION)
      .map(([k, c]) => {
        const n = reqs.filter((r) => r.comparacion === k).length;
        return n ? `<span class="stack__seg" style="flex:${n};background:${c.color}" title="${esc(c.label)}: ${n}">${n}</span>` : "";
      })
      .join("");
    $("#overview").innerHTML = `
      <div class="ov-card">
        <h4>¿Cuántos requisitos regula cada norma?</h4>
        ${bars}
      </div>
      <div class="ov-card">
        <h4>¿Cómo se comparan?</h4>
        <div class="stack">${seg}</div>
        <div class="stack__legend">${Object.entries(COMPARACION)
          .map(([k, c]) => `<span><i style="background:${c.color}"></i>${esc(c.label)}</span>`)
          .join("")}</div>
      </div>`;
  }

  function renderLegend() {
    const reqs = tema().requisitos;
    const count = (k) => reqs.filter((r) => r.comparacion === k).length;
    $("#legend").innerHTML =
      `<span class="legend__label">Filtrar:</span>` +
      `<button class="chip ${state.filtroComp ? "" : "is-active"}" data-comp="">Todos <b>${reqs.length}</b></button>` +
      Object.entries(COMPARACION)
        .map(
          ([k, c]) =>
            `<button class="chip ${state.filtroComp === k ? "is-active" : ""}" data-comp="${k}" style="--cc:${c.color}"><span class="dot"></span>${esc(
              c.label
            )} <b>${count(k)}</b></button>`
        )
        .join("");
  }

  function renderGroupFilter() {
    $("#groupFilter").innerHTML =
      `<option value="">Todos los grupos</option>` +
      tema().grupos.map((g) => `<option ${g === state.grupo ? "selected" : ""}>${esc(g)}</option>`).join("");
  }

  // ---------- detail panel (shared) ----------
  function detailHtml(r, withChecklist) {
    const boxes = N_KEYS.map((n) => {
      const d = r[n];
      if (!d) return `<div class="dbox dbox--none"><span class="dbox__h col-${n}">${NORMAS[n].corto}</span><em>— No lo regula</em></div>`;
      return `<div class="dbox dbox--${n}">
        <span class="dbox__h col-${n}">${NORMAS[n].corto}</span>
        <p>${esc(d.texto)}</p>
        <div class="refs">${d.refs.map((x) => refBtn(n, x)).join("")}</div>
      </div>`;
    }).join("");
    const s = store[keyFor(r)] || {};
    return `<div class="detail">
      <div class="detail__boxes">${boxes}</div>
      <div class="detail__meta">
        ${r.nota ? `<div class="detail__note">💡 ${esc(r.nota)}</div>` : ""}
        <div class="kv"><small>Responsable</small><span>${esc(r.responsable)}</span></div>
        <div class="kv"><small>Evidencia para el auditor</small><span>${esc(r.evidencia)}</span></div>
        ${
          withChecklist
            ? `<div class="kv kv--wide"><small>Observaciones / hallazgos</small><textarea data-id="${r.id}" rows="2" placeholder="Escribe aquí lo encontrado en la verificación…">${esc(
                s.obs || ""
              )}</textarea></div>`
            : ""
        }
      </div>
    </div>`;
  }

  const toggleCell = (r, cols) =>
    `<td class="mx-toggle"><span class="caret">${state.abiertos.has(r.id) ? "▾" : "▸"}</span></td>`;

  // ---------- matrix ----------
  function renderMatrix() {
    const reqs = tema().requisitos.filter(matches);
    const COLS = 7;
    let n = 0;
    const head = `<thead><tr>
      <th class="c-num">#</th><th class="c-req">Requisito</th>
      <th class="c-norm col-ley">Ley 29783</th><th class="c-norm col-ds005">DS 005-2012-TR</th><th class="c-norm col-ds024">DS 024-2016-EM</th>
      <th class="c-cmp">Comparación</th><th class="c-tg"></th></tr></thead>`;
    const body = reqs.length
      ? byGroup(reqs)
          .map(
            ([g, list]) =>
              `<tr class="mx-group"><td colspan="${COLS}">${esc(g)} <span>${list.length}</span></td></tr>` +
              list
                .map((r) => {
                  n++;
                  const open = state.abiertos.has(r.id);
                  const cells = N_KEYS.map((k) =>
                    r[k]
                      ? `<td class="c-norm"><span class="has has--${k}">●</span>${r[k].refs.map((x) => refBtn(k, x, true)).join("")}</td>`
                      : `<td class="c-norm c-none"><span title="No lo regula">—</span></td>`
                  ).join("");
                  return `<tr class="mx-row ${open ? "is-open" : ""}" data-id="${r.id}" style="--rc:${COMPARACION[r.comparacion].color}">
                    <td class="c-num">${n}</td>
                    <td class="c-req">${esc(r.requisito)}</td>
                    ${cells}
                    <td class="c-cmp">${badge(r.comparacion, true)}</td>
                    ${toggleCell(r)}
                  </tr>
                  ${open ? `<tr class="mx-detail"><td colspan="${COLS}"><div class="sticky-detail">${detailHtml(r, false)}</div></td></tr>` : ""}`;
                })
                .join("")
          )
          .join("")
      : `<tr><td colspan="${COLS}" class="empty">No hay requisitos que coincidan con el filtro.</td></tr>`;
    $("#mxTable").innerHTML = head + `<tbody>${body}</tbody>`;
  }

  // ---------- checklist ----------
  function renderChecklist() {
    const reqs = tema().requisitos.filter(matches);
    const COLS = 6;
    let n = 0;
    const head = `<thead><tr>
      <th class="c-num">#</th><th class="c-req">Requisito</th><th class="c-basis">Base legal</th>
      <th class="c-resp">Responsable</th><th class="c-status">Estado</th><th class="c-tg"></th></tr></thead>`;
    const body = reqs.length
      ? byGroup(reqs)
          .map(
            ([g, list]) =>
              `<tr class="mx-group"><td colspan="${COLS}">${esc(g)} <span>${list.length}</span></td></tr>` +
              list
                .map((r) => {
                  n++;
                  const s = store[keyFor(r)] || {};
                  const open = state.abiertos.has(r.id);
                  const basis = N_KEYS.filter((k) => r[k])
                    .map((k) => r[k].refs.map((x) => `<span class="bwrap"><i class="bnorm col-${k}">${NORMAS[k].mini}</i>${refBtn(k, x, true)}</span>`).join(""))
                    .join("");
                  return `<tr class="mx-row ${open ? "is-open" : ""}" data-id="${r.id}" data-status="${s.estado || ""}">
                    <td class="c-num">${n}</td>
                    <td class="c-req">${esc(r.requisito)}${s.obs ? ` <span class="has-obs" title="Tiene observaciones">📝</span>` : ""}</td>
                    <td class="c-basis">${basis}</td>
                    <td class="c-resp">${esc(r.responsable)}</td>
                    <td class="c-status"><div class="status">${Object.entries(ESTADOS)
                      .map(
                        ([k, v]) =>
                          `<button data-s="${k}" class="${s.estado === k ? "on" : ""}" title="${v.label}" aria-label="${v.label}">${v.icon}</button>`
                      )
                      .join("")}</div></td>
                    ${toggleCell(r)}
                  </tr>
                  ${open ? `<tr class="mx-detail"><td colspan="${COLS}"><div class="sticky-detail">${detailHtml(r, true)}</div></td></tr>` : ""}`;
                })
                .join("")
          )
          .join("")
      : `<tr><td colspan="${COLS}" class="empty">No hay requisitos que coincidan con el filtro.</td></tr>`;
    $("#chkTable").innerHTML = head + `<tbody>${body}</tbody>`;
    renderProgress();
  }

  function renderProgress() {
    const reqs = tema().requisitos;
    const c = { cumple: 0, parcial: 0, no: 0, na: 0, pendiente: 0 };
    reqs.forEach((r) => c[(store[keyFor(r)] || {}).estado || "pendiente"]++);
    const pctOf = (list) => {
      const ap = list.filter((r) => (store[keyFor(r)] || {}).estado !== "na");
      if (!ap.length) return 0;
      const pts = ap.reduce((a, r) => {
        const e = (store[keyFor(r)] || {}).estado;
        return a + (e === "cumple" ? 1 : e === "parcial" ? 0.5 : 0);
      }, 0);
      return Math.round((pts / ap.length) * 100);
    };
    const pct = pctOf(reqs);
    const color = (p) => (p >= 80 ? "var(--ok)" : p >= 50 ? "var(--partial)" : "#7c3aed");
    const ring = $("#ring");
    ring.style.setProperty("--p", pct);
    ring.style.setProperty("--ring-color", color(pct));
    $("#ringValue").textContent = `${pct}%`;
    $("#counters").innerHTML = [
      ["✅ Cumple", c.cumple],
      ["🟡 Parcial", c.parcial],
      ["❌ No cumple", c.no],
      ["➖ No aplica", c.na],
      ["⏳ Pendiente", c.pendiente],
    ]
      .map(([l, n]) => `<span class="counter">${l} <b>${n}</b></span>`)
      .join("");
    $("#groupBars").innerHTML = byGroup(reqs)
      .map(([g, list]) => {
        const p = pctOf(list);
        return `<div class="gbar"><span class="gbar__name">${esc(g)}</span><span class="gbar__track"><span style="width:${p}%;background:${color(
          p
        )}"></span></span><b>${p}%</b></div>`;
      })
      .join("");
  }

  // ---------- resources ----------
  function renderResources() {
    const R = window.SSO_RECURSOS;
    $("#resLinks").innerHTML = R.enlaces
      .map(
        (l) => `<a class="res-card res-card--${l.tag}" href="${l.url}" target="_blank" rel="noopener">
          <span class="res-card__icon">${l.icono}</span>
          <span><b>${esc(l.titulo)}</b><small>${esc(l.desc)}</small></span>
          <span class="res-card__go">↗</span></a>`
      )
      .join("");
    $("#resAnexos").innerHTML = R.anexos
      .map((a) =>
        a.items
          ? `<button class="res-card res-card--ds024" data-anexo="${a.id}">
              <span class="res-card__icon">${a.icono}</span>
              <span><b>${esc(a.titulo)}</b><small>${esc(a.sub)} · ${a.items.length} temas</small></span>
              <span class="res-card__go">👁</span></button>`
          : `<a class="res-card res-card--ds024" href="${a.enlace}" target="_blank" rel="noopener">
              <span class="res-card__icon">${a.icono}</span>
              <span><b>${esc(a.titulo)}</b><small>${esc(a.sub)} · ${esc(a.nota)}</small></span>
              <span class="res-card__go">↗</span></a>`
      )
      .join("");
    $("#resGlosario").innerHTML = R.glosario
      .map(([t, d]) => `<details class="gloss"><summary>${esc(t)}</summary><p>${esc(d)}</p></details>`)
      .join("");
  }

  // ---------- render ----------
  function renderView() {
    state.vista === "matriz" ? renderMatrix() : renderChecklist();
    $("#btnExpand").textContent =
      state.abiertos.size && tema().requisitos.filter(matches).every((r) => state.abiertos.has(r.id)) ? "⤡ Contraer todo" : "⤢ Expandir todo";
  }

  function render() {
    const t = tema();
    $("#topicTitle").textContent = `${t.icono} ${t.nombre}`;
    $("#topicSummary").textContent = t.resumen;
    renderTopics();
    renderOverview();
    renderLegend();
    renderGroupFilter();
    document.querySelectorAll(".tab").forEach((b) => {
      const on = b.dataset.view === state.vista;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on);
    });
    $("#view-matriz").hidden = state.vista !== "matriz";
    $("#view-checklist").hidden = state.vista !== "checklist";
    $("#overview").hidden = state.vista !== "matriz";
    renderView();
  }

  // ---------- modal ----------
  function openModal(pillClass, pillText, title, html) {
    $("#artNorm").className = `norm-pill ${pillClass}`;
    $("#artNorm").textContent = pillText;
    $("#artTitle").textContent = title;
    $("#artText").innerHTML = html;
    $("#artModal").showModal();
  }
  function openArticle(norma, art) {
    const a = window.SSO_ARTICULOS[`${norma}-${art}`];
    openModal(`norm-pill--${norma}`, NORMAS[norma].largo, a ? a.titulo : `Artículo ${art}`, esc(a ? a.texto : "Texto no disponible."));
  }
  function openAnexo(id) {
    const a = window.SSO_RECURSOS.anexos.find((x) => x.id === id);
    openModal(
      "norm-pill--ds024",
      NORMAS.ds024.largo,
      a.titulo,
      `<p class="muted">${esc(a.sub)}</p><ol class="anexo-list">${a.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ol><p class="muted small">${esc(
        a.firma
      )}</p>`
    );
  }

  // ---------- export ----------
  function exportCsv() {
    const t = tema();
    const head = ["#", "Grupo", "Requisito", "Ley 29783", "DS 005-2012-TR", "DS 024-2016-EM", "Comparación", "Responsable", "Evidencia", "Estado", "Observaciones"];
    const refsTxt = (d) => (d ? d.refs.map(refLabel).join("; ") : "No lo regula");
    const rows = t.requisitos.map((r, i) => {
      const s = store[keyFor(r)] || {};
      return [
        i + 1, r.grupo, r.requisito, refsTxt(r.ley), refsTxt(r.ds005), refsTxt(r.ds024),
        COMPARACION[r.comparacion].label, r.responsable, r.evidencia,
        s.estado ? ESTADOS[s.estado].label : "Pendiente", s.obs || "",
      ];
    });
    const csv = [head, ...rows].map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + csv], { type: "text/csv;charset=utf-8" }));
    a.download = `matriz-sso-${t.id}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  // ---------- events ----------
  document.addEventListener("click", (e) => {
    const ref = e.target.closest(".ref");
    if (ref) return openArticle(ref.dataset.norma, ref.dataset.art);

    const anexo = e.target.closest("[data-anexo]");
    if (anexo) return openAnexo(anexo.dataset.anexo);

    const topic = e.target.closest(".topic-card");
    if (topic && !topic.disabled) {
      Object.assign(state, { tema: topic.dataset.tema, filtroComp: null, grupo: "" });
      state.abiertos.clear();
      return render();
    }

    const tab = e.target.closest(".tab");
    if (tab) {
      state.vista = tab.dataset.view;
      return render();
    }

    const chip = e.target.closest(".chip");
    if (chip) {
      state.filtroComp = chip.dataset.comp || null;
      renderLegend();
      return renderView();
    }

    const sbtn = e.target.closest(".status button");
    if (sbtn) {
      const row = sbtn.closest(".mx-row");
      const key = `${state.tema}:${row.dataset.id}`;
      const cur = store[key] || {};
      cur.estado = cur.estado === sbtn.dataset.s ? undefined : sbtn.dataset.s;
      store[key] = cur;
      saveStore();
      row.dataset.status = cur.estado || "";
      row.querySelectorAll(".status button").forEach((b) => b.classList.toggle("on", b.dataset.s === cur.estado));
      return renderProgress();
    }

    const row = e.target.closest(".mx-row");
    if (row && !e.target.closest("textarea")) {
      const id = row.dataset.id;
      state.abiertos.has(id) ? state.abiertos.delete(id) : state.abiertos.add(id);
      return renderView();
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target.matches(".detail textarea")) {
      const key = `${state.tema}:${e.target.dataset.id}`;
      store[key] = { ...(store[key] || {}), obs: e.target.value };
      saveStore();
      // update the 📝 marker in place (no re-render, keeps focus)
      const cell = document.querySelector(`#chkTable .mx-row[data-id="${e.target.dataset.id}"] .c-req`);
      if (cell) {
        const mark = cell.querySelector(".has-obs");
        if (e.target.value && !mark) cell.insertAdjacentHTML("beforeend", ` <span class="has-obs" title="Tiene observaciones">📝</span>`);
        if (!e.target.value && mark) mark.remove();
      }
    }
  });

  $("#search").addEventListener("input", (e) => {
    state.q = e.target.value.trim();
    renderView();
  });
  $("#groupFilter").addEventListener("change", (e) => {
    state.grupo = e.target.value;
    renderView();
  });
  $("#btnExpand").addEventListener("click", () => {
    const vis = tema().requisitos.filter(matches);
    const all = vis.length && vis.every((r) => state.abiertos.has(r.id));
    vis.forEach((r) => (all ? state.abiertos.delete(r.id) : state.abiertos.add(r.id)));
    renderView();
  });
  $("#btnCsv").addEventListener("click", exportCsv);
  $("#btnPrint").addEventListener("click", () => window.print());
  $("#btnReset").addEventListener("click", () => {
    if (!confirm("¿Borrar el avance de este elemento guardado en este navegador?")) return;
    Object.keys(store).filter((k) => k.startsWith(state.tema + ":")).forEach((k) => delete store[k]);
    saveStore();
    renderChecklist();
  });
  $("#artModal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  });

  renderResources();
  render();
})();
