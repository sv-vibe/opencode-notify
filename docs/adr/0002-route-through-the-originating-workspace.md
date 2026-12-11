# Give each workspace window its own notification route

OpenCode runs beside the workspace, which may be on SSH, WSL, in a container or behind a tunnel. Desktop notification APIs belong to the UI host. Each window's Router therefore accepts authenticated loopback requests on the workspace host and passes validated messages to the presenter through VS Code. New terminals inherit the window's endpoint and credential. The script CLI uses this same route for title, message and display hints. Restarted windows require fresh terminal credentials.

A registered source gives the Router enough identity to bind a notification to an integrated terminal. The start command supplies an explicit terminal ID. Other supported sessions can be matched using process identity and ancestry. When a match is ambiguous the user can choose among related candidates. Older protocol messages and script alerts still display when they lack an identifiable source. Closing the window ends its route and activation targets.

[Router endpoints](../../packages/router/src/server.ts) · [Commands and terminal environment](../../packages/router/src/extension.ts) · [Bindings](../../packages/router/src/sources.ts) · [Script CLI](../../packages/router/src/cli.ts) · [Binding tests](../../packages/router/test/sources.test.ts)
