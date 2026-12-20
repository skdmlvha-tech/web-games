// 표 도우미 (Manifest V3) — 현재 탭에서 가장 큰 표를 찾아 CSV/클립보드로 내보냅니다.
let TABLE = null;

function pickTable() {
  const tables = Array.from(document.querySelectorAll("table"));
  if (!tables.length) return null;
  tables.sort((a, b) => (b.rows.length * b.cells.length) - (a.rows.length * a.cells.length));
  const t = tables[0];
  const head = Array.from(t.tHead ? t.tHead.rows[0].cells : (t.rows[0] ? t.rows[0].cells : [])).map(c => c.innerText.trim());
  const body = Array.from(t.tBodies.length ? t.tBodies[0].rows : t.rows).filter(r => !t.tHead || !t.tHead.contains(r));
  const rows = body.map(r => Array.from(r.cells).map(c => c.innerText.trim()));
  return { head, rows, cols: head.length };
}

async function init() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) return;
  try {
    const [res] = await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: pickTable });
    TABLE = res && res.result;
  } catch (e) {
    TABLE = null;
  }
  const found = document.getElementById("found");
  const colsBox = document.getElementById("cols");
  if (!TABLE || !TABLE.cols) {
    found.textContent = "이 페이지에는 표가 없어요. 표가 있는 화면에서 다시 눌러 주세요.";
    return;
  }
  found.innerHTML = "이 페이지에서 표를 <b>1개</b> 찾았어요<br><b>" + TABLE.rows.length + "행 × " + TABLE.cols + "열</b>";
  colsBox.innerHTML = "";
  TABLE.head.forEach((name, i) => {
    const l = document.createElement("label");
    l.innerHTML = '<input type="checkbox" data-col="' + i + '" checked>' + (name || ("열 " + (i + 1)));
    colsBox.appendChild(l);
  });
}

function selectedCols() {
  return Array.from(document.querySelectorAll("#cols input")).filter(c => c.checked).map(c => +c.dataset.col);
}

function buildCSV() {
  if (!TABLE) return "";
  const idx = selectedCols();
  const lines = [idx.map(i => TABLE.head[i])].concat(TABLE.rows.map(r => idx.map(i => r[i] || "")));
  return lines.map(r => r.map(c => (/[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c)).join(",")).join("\r\n");
}

function setStatus(msg, ok) {
  const el = document.getElementById("status");
  el.textContent = msg;
  el.className = ok ? "ok" : "";
}

document.getElementById("csv").addEventListener("click", () => {
  if (!TABLE) return;
  if (!selectedCols().length) return setStatus("항목을 하나 이상 선택해 주세요");
  const blob = new Blob(["\ufeff" + buildCSV()], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "table_" + new Date().toISOString().slice(0, 10) + ".csv";
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  setStatus("CSV 저장 완료 · " + TABLE.rows.length + "행 × " + selectedCols().length + "열", true);
});

document.getElementById("copy").addEventListener("click", async () => {
  if (!TABLE) return;
  if (!selectedCols().length) return setStatus("항목을 하나 이상 선택해 주세요");
  try {
    await navigator.clipboard.writeText(buildCSV().replace(/\r\n/g, "\n"));
    setStatus("표 내용을 클립보드에 복사했어요 · " + TABLE.rows.length + "행", true);
  } catch (e) {
    setStatus("복사 권한이 없어요. 페이지를 한 번 클릭한 뒤 다시 시도해 주세요");
  }
});

init();
