const $ = id => document.getElementById(id);

(async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const host = (() => { try { return new URL(tab.url).hostname; } catch { return ""; } })();
  const s = await chrome.runtime.sendMessage({ type: "getSettings" });

  $("targetLang").value = s.targetLang;
  $("autoTranslate").checked = s.autoTranslate;
  $("siteRule").value = s.siteRules?.[host] || "";
  $("provider").textContent = { claude: "Claude", openai: "ChatGPT", gemini: "Gemini" }[s.provider] || "Claude";
  const key = s[(s.provider || "claude") + "Key"];

  const send = msg => chrome.tabs.sendMessage(tab.id, msg).catch(() => null);
  const st = await send({ type: "status" });
  $("status").textContent = !key ? "⚠️ Укажите API-ключ в настройках"
    : !st ? "Страница недоступна для расширения"
    : st.active ? (st.showingOriginal ? "Показан оригинал" : `Перевод: ${st.done}/${st.total}`)
    : st.hasHebrew ? "Найден текст на иврите" : "Иврит на странице не найден";

  $("translate").onclick = () => { send({ type: "start" }); window.close(); };
  $("toggle").onclick = () => { send({ type: "toggle" }); window.close(); };
  $("openOptions").onclick = e => { e.preventDefault(); chrome.runtime.openOptionsPage(); };
  $("targetLang").onchange = e => chrome.storage.local.set({ targetLang: e.target.value });
  $("autoTranslate").onchange = e => chrome.storage.local.set({ autoTranslate: e.target.checked });
  $("siteRule").onchange = async e => {
    const { siteRules = {} } = await chrome.storage.local.get("siteRules");
    if (e.target.value) siteRules[host] = e.target.value; else delete siteRules[host];
    chrome.storage.local.set({ siteRules });
  };
})();
