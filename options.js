const $ = id => document.getElementById(id);
const FIELDS = ["provider", "claudeKey", "claudeModel", "geminiKey", "geminiModel", "openaiKey", "openaiModel"];

function showBoxes() {
  $("claudeBox").hidden = $("provider").value !== "claude";
  $("geminiBox").hidden = $("provider").value !== "gemini";
  $("openaiBox").hidden = $("provider").value !== "openai";
}

(async () => {
  const s = await chrome.runtime.sendMessage({ type: "getSettings" });
  for (const f of FIELDS) $(f).value = s[f] ?? "";
  showBoxes();
  for (const f of FIELDS) $(f).addEventListener("change", () => {
    chrome.storage.local.set({ [f]: $(f).value.trim() });
    showBoxes();
    $("msg").textContent = t("msgSaved");
  });

  $("test").onclick = async () => {
    for (const f of FIELDS) await chrome.storage.local.set({ [f]: $(f).value.trim() });
    $("msg").textContent = t("msgTesting");
    const probe = "שלום עולם " + Date.now() % 1000; // уникально, чтобы не попасть в кэш
    const r = await chrome.runtime.sendMessage({ type: "translate", texts: [probe] });
    $("msg").textContent = r.ok ? t("msgWorks", [probe, r.result[0]]) : `✗ ${r.error}`;
  };

  $("clearCache").onclick = async () => {
    const all = await chrome.storage.local.get(null);
    await chrome.storage.local.remove(Object.keys(all).filter(k => k.startsWith("c_")));
    $("msg").textContent = t("msgCacheCleared");
  };
})();

// ---------- Статистика токенов ----------
const fmtNum = n => n.toLocaleString(chrome.i18n.getUILanguage());
async function renderTokens() {
  const st = await chrome.runtime.sendMessage({ type: "getTokenStats" });
  const body = document.querySelector("#tokenTable tbody");
  body.textContent = "";
  const rows = Object.entries(st?.models || {});
  let tin = 0, tout = 0, treq = 0;
  for (const [model, m] of rows) {
    tin += m.in; tout += m.out; treq += m.requests;
    const tr = document.createElement("tr");
    for (const v of [model, fmtNum(m.in), fmtNum(m.out), fmtNum(m.requests)]) {
      const td = document.createElement("td"); td.textContent = v; tr.append(td);
    }
    body.append(tr);
  }
  if (rows.length > 1) {
    const tr = document.createElement("tr"); tr.className = "total";
    for (const v of [t("tokensTotal"), fmtNum(tin), fmtNum(tout), fmtNum(treq)]) {
      const td = document.createElement("td"); td.textContent = v; tr.append(td);
    }
    body.append(tr);
  }
  $("tokenTable").hidden = !rows.length;
  $("tokenSummary").textContent = !st ? t("tokensEmpty") : [
    t("tokensToday", [fmtNum(st.today.in + st.today.out)]),
    t("tokensCached", [fmtNum(st.cachedFragments)]),
    t("tokensSince", [new Date(st.since).toLocaleDateString(chrome.i18n.getUILanguage())])
  ].join(" · ");
}
renderTokens();
$("resetTokens").onclick = async () => {
  await chrome.runtime.sendMessage({ type: "resetTokenStats" });
  renderTokens();
  $("msg").textContent = t("msgTokensReset");
};
chrome.storage.onChanged.addListener(ch => { if (ch.tokenStats) renderTokens(); });
