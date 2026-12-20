# OpenCode Notify

[English](./README.md) · [Русский](./README.ru.md) · **Latviešu**

Saņemiet OpenCode v1/v2 paziņojumus VS Code un darbvirsmā. Lai atgrieztos sākotnējā terminālī, izvēlieties **Open OpenCode**. Atļauju pieprasījumi, jautājumi un kļūdas tiek parādīti arī attālinātā darbā.

Instalēšana

1. Lejupielādējiet VSIX no [GitHub Actions](https://github.com/sv-vibe/opencode-notify/actions). Vietējā datorā instalējiet **OpenCode Notify** ar **Extensions: Install from VSIX…**.
2. Atveriet uzticamu darbvietu. VS Code instalē komplektā iekļauto Router darbvietas resursdatorā. Router instalē trūkstošo spraudni. Ja tiek prasīts, pārlādējiet logu.
3. Palaidiet **OpenCode Notify: Test Connection**, tad **OpenCode Notify: Start OpenCode**.

Ja nav paziņojumu, pārbaudiet `opencodeNotify.autoInstallRouter` lokāli un `opencodeNotify.autoInstallPlugin` resursdatorā. Esošie spraudņa faili tiek saglabāti. Palaidiet **OpenCode Notify: Install or Update OpenCode Plugin**, apstipriniet aizstāšanu un pārstartējiet OpenCode. Atspējojiet citus spraudņus, kas dublē paziņojumus.

## Ja paziņojumi netiek saņemti

Izmantojiet VS Code darbvirsmas versiju 1.90 vai jaunāku. Palaidiet **OpenCode Notify: Set Up Workspace** un pārliecinieties, ka vietējais paplašinājums un attālais Router ir iespējoti. Ja automātiskā iestatīšana neizdodas, savienotajā logā instalējiet Router VSIX. Pārbaudiet savienojumu un sadaļā **Output** skatiet **OpenCode Notify Router** un **OpenCode Notify**. Atveriet jaunu termināli un pārbaudiet `opencodeNotify.enabled` un operētājsistēmas paziņojumu atļaujas. OpenCode žurnālā meklējiet `opencode-notify`.

Pirms atinstalēšanas izslēdziet automātisko instalēšanu. Atspējojiet abus paplašinājumus un izdzēsiet tikai instalēto spraudni `opencode-notify.js`. Iestatījumus var saglabāt.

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

Skripti

```bash
opencode-notify "Сборка завершена"
opencode-notify -d system "Обучение" "Модель готова"
opencode-notify -d app "Тесты" "Все проверки пройдены"
```

Izstrāde

```bash
npm ci --ignore-scripts
npm run check
npm run package
npm run test:native
xvfb-run -a npm run test:extension
```
