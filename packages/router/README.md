# OpenCode Notify Router

**English** · [Русский](./README.ru.md) · [Latviešu](./README.lv.md)

The Router runs on the workspace host and forwards OpenCode v1/v2 events to local VS Code. Install it on the SSH, WSL, container or tunnel host if automatic installation is disabled.

## Installation

1. Download the VSIX from [GitHub Actions](https://github.com/sv-vibe/opencode-notify/actions). Install **OpenCode Notify** on your local computer using **Extensions: Install from VSIX…**.
2. Open a trusted workspace. VS Code installs the bundled Router on the workspace host. Router installs the plugin if missing. Reload the window if prompted.
3. Run **OpenCode Notify: Test Connection**, then **OpenCode Notify: Start OpenCode**.

If notifications are missing, check `opencodeNotify.autoInstallRouter` locally and `opencodeNotify.autoInstallPlugin` on the host. Existing plugin files are preserved. Run **OpenCode Notify: Install or Update OpenCode Plugin**, confirm replacement and restart OpenCode. Disable any duplicate notifier.
