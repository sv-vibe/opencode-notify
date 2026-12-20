# OpenCode Notify Router

[English](./README.md) · [Русский](./README.ru.md) · **Latviešu**

Router darbojas darbvietas resursdatorā un pārsūta OpenCode v1/v2 notikumus vietējam VS Code. Ja automātiskā instalēšana ir atspējota, instalējiet to SSH, WSL, konteinera vai tuneļa resursdatorā.

Instalēšana

1. Lejupielādējiet VSIX no [GitHub Actions](https://github.com/sv-vibe/opencode-notify/actions). Vietējā datorā instalējiet **OpenCode Notify** ar **Extensions: Install from VSIX…**.
2. Atveriet uzticamu darbvietu. VS Code instalē komplektā iekļauto Router darbvietas resursdatorā. Router instalē trūkstošo spraudni. Ja tiek prasīts, pārlādējiet logu.
3. Palaidiet **OpenCode Notify: Test Connection**, tad **OpenCode Notify: Start OpenCode**.

Ja nav paziņojumu, pārbaudiet `opencodeNotify.autoInstallRouter` lokāli un `opencodeNotify.autoInstallPlugin` resursdatorā. Esošie spraudņa faili tiek saglabāti. Palaidiet **OpenCode Notify: Install or Update OpenCode Plugin**, apstipriniet aizstāšanu un pārstartējiet OpenCode. Atspējojiet citus spraudņus, kas dublē paziņojumus.
