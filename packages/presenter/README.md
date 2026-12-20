# OpenCode Notify

**English** · [Русский](./README.ru.md) · [Latviešu](./README.lv.md)

Receive OpenCode v1/v2 notifications in VS Code and on your desktop. Choose **Open OpenCode** to return to the original terminal. Requests for permission, questions and errors appear even when working remotely.

## Installation

1. Download the VSIX from [GitHub Actions](https://github.com/sv-vibe/opencode-notify/actions). Install **OpenCode Notify** on your local computer using **Extensions: Install from VSIX…**.
2. Open a trusted workspace. VS Code installs the bundled Router on the workspace host. Router installs the plugin if missing. Reload the window if prompted.
3. Run **OpenCode Notify: Test Connection**, then **OpenCode Notify: Start OpenCode**.

If notifications are missing, check `opencodeNotify.autoInstallRouter` locally and `opencodeNotify.autoInstallPlugin` on the host. Existing plugin files are preserved. Run **OpenCode Notify: Install or Update OpenCode Plugin**, confirm replacement and restart OpenCode. Disable any duplicate notifier.
