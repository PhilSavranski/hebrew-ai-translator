# Hebrew AI Translator

**English** · [Русский](#русский)

A browser extension for Chromium-based browsers (Chrome, Brave, Edge, Opera, Vivaldi) that translates Hebrew web pages into English or Russian using AI.

Some Chromium-based browsers ship a built-in translator that does not always handle Hebrew well: sometimes translation never starts, sometimes it takes a long time. This extension works the same way in any Chromium browser and does not depend on the browser's own translation service.

## Features
- Providers: **Claude** (Anthropic), **ChatGPT** (OpenAI), **Gemini** (Google), using your own API key
- Hebrew → English or Hebrew → Russian
- Automatic translation of Hebrew pages, with per-site "always" / "never" rules
- Instant toggle between original and translation (on-page badge or `Alt+T`)
- Visible part of the page is translated first, then the rest; dynamic content too
- Translation cache; translates attributes (`placeholder`, `title`, `alt`, `aria-label`); switches RTL → LTR
- Interface in English and Russian, following the browser language

## Installation
1. Open `chrome://extensions` (or `brave://extensions`) and turn on **Developer mode**.
2. Click **Load unpacked** and select this folder.
3. In the extension settings, choose a provider, paste your API key and click **Test key**.

Where to get a key: Gemini — free at [Google AI Studio](https://aistudio.google.com/apikey); Claude — [Claude Console](https://platform.claude.com/settings/keys); ChatGPT — [platform.openai.com](https://platform.openai.com/api-keys). Consumer subscriptions (ChatGPT Plus, Claude Pro, Gemini Advanced) do not include API access.

## Privacy
Keys are stored only in your browser; page text is sent directly to the selected provider. No developer servers, analytics or tracking. See [PRIVACY.md](PRIVACY.md).

---

## Русский

Расширение для браузеров на Chromium (Chrome, Brave, Edge, Opera, Vivaldi), которое переводит страницы с иврита на русский или английский с помощью ИИ.

Встроенный переводчик в некоторых браузерах на Chromium плохо справляется с ивритом: иногда перевод не запускается вовсе, иногда приходится долго ждать. Расширение работает одинаково в любом Chromium-браузере и не зависит от встроенного сервиса перевода.

## Возможности
- Провайдеры: **Claude** (Anthropic), **ChatGPT** (OpenAI), **Gemini** (Google), со своим API-ключом
- Иврит → русский или иврит → английский
- Автоперевод страниц на иврите, правила «всегда / никогда» для сайтов
- Мгновенное переключение оригинал ↔ перевод (плашка на странице или `Alt+T`)
- Сначала переводится видимая часть, затем остальное; динамический контент тоже
- Кэш переводов, перевод атрибутов (`placeholder`, `title`, `alt`, `aria-label`), исправление RTL → LTR
- Интерфейс на русском и английском, в зависимости от языка браузера

## Установка
1. `chrome://extensions` (или `brave://extensions`) → включить «Режим разработчика».
2. «Загрузить распакованное» → выбрать эту папку.
3. В настройках расширения выбрать провайдера, вставить API-ключ и нажать «Проверить ключ».

Где взять ключ: Gemini — бесплатно в [Google AI Studio](https://aistudio.google.com/apikey); Claude — [Claude Console](https://platform.claude.com/settings/keys); ChatGPT — [platform.openai.com](https://platform.openai.com/api-keys). Подписки ChatGPT Plus, Claude Pro, Gemini Advanced не дают API-доступа.

## Конфиденциальность
Ключи хранятся только в браузере; текст страниц отправляется напрямую выбранному провайдеру. Нет серверов разработчика, аналитики и трекинга. Подробнее — [PRIVACY.md](PRIVACY.md).
