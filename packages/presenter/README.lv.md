# OpenCode Notify

[English](./README.md) · [Русский](./README.ru.md) · **Latviešu**

Saņemiet OpenCode v1/v2 paziņojumus VS Code un darbvirsmā. Lai atgrieztos sākotnējā terminālī, izvēlieties **Open OpenCode**. Atļauju pieprasījumi, jautājumi un kļūdas tiek parādīti arī attālinātā darbā.

Instalēšana

1. Lejupielādējiet VSIX no [GitHub Actions](https://github.com/sv-vibe/opencode-notify/actions). Vietējā datorā instalējiet **OpenCode Notify** ar **Extensions: Install from VSIX…**.
2. Atveriet uzticamu darbvietu. VS Code instalē komplektā iekļauto Router darbvietas resursdatorā. Router instalē trūkstošo spraudni. Ja tiek prasīts, pārlādējiet logu.
3. Palaidiet **OpenCode Notify: Test Connection**, tad **OpenCode Notify: Start OpenCode**.

Ja nav paziņojumu, pārbaudiet `opencodeNotify.autoInstallRouter` lokāli un `opencodeNotify.autoInstallPlugin` resursdatorā. Esošie spraudņa faili tiek saglabāti. Palaidiet **OpenCode Notify: Install or Update OpenCode Plugin**, apstipriniet aizstāšanu un pārstartējiet OpenCode. Atspējojiet citus spraudņus, kas dublē paziņojumus.
