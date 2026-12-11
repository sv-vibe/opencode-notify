# Deliver the workspace components with the desktop extension

The presenter VSIX embeds the exact Router VSIX built alongside it. The Router carries the script CLI and standalone plugin. This permits setup on a remote workspace from the user's local installation without fetching a plugin from the remote host. The presenter checks placement and installed versions in a trusted workspace, installs a missing or older Router, and offers a reload when needed. Uncertain inventory leaves a manual recovery path.

The Router automatically creates a missing plugin and accepts an identical existing file. Replacing a differing file requires the explicit update command and confirmation. Users can opt out of either automatic installation step. The tag workflow packages the artifacts, checks version agreement and exercises pinned VS Code versions.

[Presenter setup](../../packages/presenter/src/setup.ts) · [Plugin installation](../../packages/router/src/install.ts) · [Packaging](../../scripts/package.mjs) · [Release workflow](../../.github/workflows/release.yml) · [Setup tests](../../packages/presenter/test/setup.test.ts)
