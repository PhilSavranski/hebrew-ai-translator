# Contributing

Thanks for your interest in Hebrew AI Translator! Issues and pull requests in English or Russian are welcome.

## Reporting bugs
Open an [issue](https://github.com/PhilSavranski/hebrew-ai-translator/issues/new/choose) using the **Bug report** template. Please include:
- browser and version (Chrome, Brave, Edge…);
- AI provider and model;
- a link to the page (if public) and what went wrong.

**Never paste your API key** into issues, screenshots or logs.

## Suggesting features
Use the **Feature request** template and describe the problem you want to solve.

## Development
The extension is plain JavaScript (Manifest V3) with no build step.
1. Fork and clone the repository.
2. Open `chrome://extensions`, enable **Developer mode**, click **Load unpacked** and select the repository folder.
3. After changing files, click the reload icon on the extension card.

Code layout:
- `background.js` — AI provider calls and translation cache
- `content.js` — finding Hebrew text on the page, replacing and restoring it
- `popup.*`, `options.*` — UI
- `_locales/en`, `_locales/ru` — UI strings (add any new string to **both** files)

## Pull requests
- Keep each PR focused on one change.
- Test on at least one Hebrew website with the provider you changed.
- Do not request new browser permissions unless they are essential — explain why in the PR.
- By contributing you agree that your code is released under the [MIT License](LICENSE).
