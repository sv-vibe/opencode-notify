# OpenCode Notify

**English** · [Русский](./README.ru.md) · [Latviešu](./README.lv.md)

Receive OpenCode v1/v2 notifications in VS Code and on your desktop. Choose **Open OpenCode** to return to the original terminal. Requests for permission, questions and errors appear even when working remotely.

## Installation

1. Download the VSIX from [GitHub Actions](https://github.com/sv-vibe/opencode-notify/actions). Install **OpenCode Notify** on your local computer using **Extensions: Install from VSIX…**.
2. Open a trusted workspace. VS Code installs the bundled Router on the workspace host. Router installs the plugin if missing. Reload the window if prompted.
3. Run **OpenCode Notify: Test Connection**, then **OpenCode Notify: Start OpenCode**.

If notifications are missing, check `opencodeNotify.autoInstallRouter` locally and `opencodeNotify.autoInstallPlugin` on the host. Existing plugin files are preserved. Run **OpenCode Notify: Install or Update OpenCode Plugin**, confirm replacement and restart OpenCode. Disable any duplicate notifier.

## Missing notifications

Use desktop VS Code 1.90 or later. Run **OpenCode Notify: Set Up Workspace** and confirm the local extension and remote Router are enabled. If automatic setup fails, install the Router VSIX in the connected window. Test the connection and inspect both **OpenCode Notify Router** and **OpenCode Notify** in **Output**. Start a new terminal, check `opencodeNotify.enabled` and OS notification permissions. Plugin errors appear under `opencode-notify` in the OpenCode log.

To uninstall, turn off automatic installation first. Disable both extensions and remove only the installed `opencode-notify.js` plugin. You can keep your settings.

## VS Code

```json
{
  "opencodeNotify.systemNotifications": "both",
  "opencodeNotify.sound": true,
  "opencodeNotify.enabled": true,
  "opencodeNotify.events.complete": true,
  "opencodeNotify.events.question": true,
  "opencodeNotify.events.permission": true,
  "opencodeNotify.events.error": true
}
```

## OpenCode · `~/.config/opencode/opencode-notify.json`

```json
{
  "enabled": true,
  "showProjectName": true,
  "showSessionTitle": true,
  "minDurationMs": 10000,
  "display": "auto",
  "events": {
    "complete": true,
    "question": true,
    "permission": true,
    "error": true,
    "subagent_complete": false
  }
}
```

## Scripts

```bash
opencode-notify "Сборка завершена"
opencode-notify -d system "Обучение" "Модель готова"
opencode-notify -d app "Тесты" "Все проверки пройдены"
```

## Development

```bash
npm ci --ignore-scripts
npm run check
npm run package
npm run test:native
xvfb-run -a npm run test:extension
```
