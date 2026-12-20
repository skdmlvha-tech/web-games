// 표 도우미 content script — 페이지 오른쪽 아래에 "표 추출" 버튼을 띄우고, 누르면 작은 패널을 엽니다.
// 보고 있는 페이지의 가장 큰 표만 다룹니다. 자동으로 페이지를 넘기거나 대량 수집하지 않습니다.
(function () {
  if (window.__pyoDoumiInjected) return;
  window.__pyoDoumiInjected = true;

  function pickTable() {
    var tables = Array.prototype.slice.call(document.querySelectorAll("table"));
    if (!tables.length) return null;
    tables.sort(function (a, b) { return (b.rows.length * b.cells.length) - (a.rows.length * a.cells.length); });
    var t = tables[0];
    var headRow = t.tHead && t.tHead.rows[0] ? t.tHead.rows[0] : (t.rows[0] || null);
    var head = headRow ? Array.prototype.map.call(headRow.cells, function (c) { return c.innerText.trim(); }) : [];
    var body = Array.prototype.slice.call(t.tBodies.length ? t.tBodies[0].rows : t.rows)
      .filter(function (r) { return !(t.tHead && t.tHead.contains(r)); });
    var rows = body.map(function (r) {
      return Array.prototype.map.call(r.cells, function (c) { return c.innerText.trim(); });
    });
    return { head: head, rows: rows, cols: head.length };
  }

  function makeButton() {
    var b = document.createElement("button");
    b.id = "__pyd_fab";
    b.type = "button";
    b.textContent = "⊞ 표 추출";
    b.style.cssText = "position:fixed;right:24px;bottom:24px;z-index:2147483646;padding:10px 15px;border:none;border-radius:99px;background:#111c2b;color:#fff;font:600 13px/1 system-ui,sans-serif;box-shadow:0 8px 22px rgba(16,26,39,.32);cursor:pointer";
    return b;
  }

  function csvOf(T, idx) {
    var lines = [idx.map(function (i) { return T.head[i]; })].concat(T.rows.map(function (r) {
      return idx.map(function (i) { return r[i] || ""; });
    }));
    return lines.map(function (r) {
      return r.map(function (c) { return /[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(",");
    }).join("\r\n");
  }

  function openPanel(T) {
    var old = document.getElementById("__pyd_panel");
    if (old) old.remove();
    var p = document.createElement("div");
    p.id = "__pyd_panel";
    p.style.cssText = "position:fixed;right:24px;bottom:74px;z-index:2147483646;width:320px;background:#fff;border:1px solid #d7dee8;border-radius:12px;box-shadow:0 16px 40px rgba(16,26,39,.28);font:400 12px/1.5 system-ui,sans-serif;color:#15212e;overflow:hidden";
    var head = '<div style="display:flex;align-items:center;gap:8px;padding:11px 13px;background:#111c2b;color:#fff;font-weight:700">⊞ 표 도우미<span style="margin-left:auto;cursor:pointer" id="__pyd_x">✕</span></div>';
    var body = '<div style="padding:12px 13px">' +
      '<div style="background:#f3f6fb;border:1px solid #e1e8f2;border-radius:9px;padding:9px 11px;margin-bottom:10px">이 페이지에서 표를 <b>1개</b> 찾았어요 · <b>' + T.rows.length + '행 × ' + T.cols + '열</b></div>' +
      '<div id="__pyd_cols" style="display:grid;grid-template-columns:1fr 1fr;gap:4px 8px;margin-bottom:10px"></div>' +
      '<div style="display:flex;gap:8px">' +
      '<button id="__pyd_csv" style="flex:1;padding:9px;border-radius:8px;border:none;background:#2f5bea;color:#fff;font-weight:700;cursor:pointer">CSV로 저장</button>' +
      '<button id="__pyd_copy" style="flex:1;padding:9px;border-radius:8px;border:1px solid #d7dee8;background:#fff;font-weight:700;cursor:pointer">표로 복사</button>' +
      '</div><div id="__pyd_st" style="margin-top:8px;font-size:11px;color:#7c8b9a">항목을 고르고 저장할 형식을 누르세요</div></div>';
    p.innerHTML = head + body;
    document.body.appendChild(p);
    var cols = p.querySelector("#__pyd_cols");
    T.head.forEach(function (name, i) {
      var l = document.createElement("label");
      l.style.cssText = "display:flex;gap:6px;align-items:center";
      l.innerHTML = '<input type="checkbox" data-col="' + i + '" checked>' + (name || ("열 " + (i + 1)));
      cols.appendChild(l);
    });
    var sel = function () {
      return Array.prototype.slice.call(cols.querySelectorAll("input")).filter(function (c) { return c.checked; })
        .map(function (c) { return +c.dataset.col; });
    };
    var st = p.querySelector("#__pyd_st");
    p.querySelector("#__pyd_x").onclick = function () { p.remove(); };
    p.querySelector("#__pyd_csv").onclick = function () {
      var idx = sel();
      if (!idx.length) { st.textContent = "항목을 하나 이상 선택해 주세요"; return; }
      var blob = new Blob(["\ufeff" + csvOf(T, idx)], { type: "text/csv;charset=utf-8" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "table_" + new Date().toISOString().slice(0, 10) + ".csv";
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      st.textContent = "CSV 저장 완료 · " + T.rows.length + "행 × " + idx.length + "열";
      st.style.color = "#12805c";
    };
    p.querySelector("#__pyd_copy").onclick = function () {
      var idx = sel();
      if (!idx.length) { st.textContent = "항목을 하나 이상 선택해 주세요"; return; }
      navigator.clipboard.writeText(csvOf(T, idx).replace(/\r\n/g, "\n")).then(function () {
        st.textContent = "표 내용을 클립보드에 복사했어요 · " + T.rows.length + "행";
        st.style.color = "#12805c";
      }).catch(function () {
        st.textContent = "복사 권한이 없어요. 페이지를 한 번 클릭한 뒤 다시 시도해 주세요";
      });
    };
  }

  function mount() {
    if (document.getElementById("__pyd_fab")) return;
    var fab = makeButton();
    fab.addEventListener("click", function () {
      var T = pickTable();
      if (!T) { fab.textContent = "⊞ 표 없음"; return; }
      openPanel(T);
    });
    document.body.appendChild(fab);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
