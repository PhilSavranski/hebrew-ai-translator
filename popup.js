const $ = id => document.getElementById(id);
const ALL_SITES = { origins: ["<all_urls>"] };

(async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const host = (() => { try { return new URL(tab.url).hostname; } catch { return ""; } })();
  const s = await chrome.runtime.sendMessage({ type: "getSettings" });

  // Режим без доступа ко всем сайтам невозможен — откатываем на «по кнопке».
  if (s.mode !== "manual" && !(await chrome.permissions.contains(ALL_SITES))) {
    s.mode = "manual";
    await chrome.storage.local.set({ mode: "manual" });
  }

  $("targetLang").value = s.targetLang;
  $("mode").value = s.mode;
  $("siteRule").value = s.siteRules?.[host] || "";
  $("siteRow").hidden = s.mode === "manual";
  $("provider").textContent = { claude: "Claude", openai: "ChatGPT", gemini: "Gemini" }[s.provider] || "Claude";
  const key = s[(s.provider || "claude") + "Key"];

  // Открытие окна расширения даёт activeTab — внедряем скрипт в текущую вкладку.
  let injected = true;
  try {
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, func: () => { window.__heOnDemand = true; } });
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ["content.js"] });
  } catch { injected = false; }

  const send = msg => chrome.tabs.sendMessage(tab.id, msg).catch(() => null);
  const st = injected ? await send({ type: "status" }) : null;
  $("status").textContent = !key ? t("statusNoKey")
    : !st ? t("statusUnavailable")
    : st.active ? (st.showingOriginal ? t("statusOriginal") : t("statusProgress", [String(st.done), String(st.total)]))
    : st.hasHebrew ? t("statusHebrewFound") : t("statusNoHebrew");
  $("translate").disabled = $("toggle").disabled = !st;

  // Токены: текущая страница и итог за сегодня
  const fmt = n => n.toLocaleString(chrome.i18n.getUILanguage());
  const stats = await chrome.runtime.sendMessage({ type: "getTokenStats" });
  const todayTokens = stats ? stats.today.in + stats.today.out : 0;
  $("tokens").textContent = (st?.active ? t("tokensPage", [fmt(st.pageTokens || 0)]) + " · " : "") + t("tokensToday", [fmt(todayTokens)]);

  $("translate").onclick = () => { send({ type: "start" }); window.close(); };
  $("toggle").onclick = () => { send({ type: "toggle" }); window.close(); };
  $("openOptions").onclick = e => { e.preventDefault(); chrome.runtime.openOptionsPage(); };
  $("targetLang").onchange = e => chrome.storage.local.set({ targetLang: e.target.value });

  $("mode").onchange = async e => {
    const mode = e.target.value;
    if (mode === "manual") {
      await chrome.storage.local.set({ mode });
      chrome.permissions.remove(ALL_SITES); // освобождаем доступ ко всем сайтам
      $("siteRow").hidden = true;
      return;
    }
    // Запрос разрешения должен идти сразу из жеста пользователя, до любых await.
    const req = chrome.permissions.request(ALL_SITES);
    chrome.storage.local.set({ mode });
    const granted = await req.catch(() => false);
    if (!granted) {
      await chrome.storage.local.set({ mode: "manual" });
      e.target.value = "manual";
      $("status").textContent = t("permDenied");
      return;
    }
    $("siteRow").hidden = false;
  };

  $("siteRule").onchange = e =>
    chrome.runtime.sendMessage({ type: "setSiteRule", host, rule: e.target.value });
})();
