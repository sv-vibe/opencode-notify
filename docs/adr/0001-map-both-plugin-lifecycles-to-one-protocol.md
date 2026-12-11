# Map both OpenCode lifecycles to one notification protocol

A quiet terminal can mean completion, interruption or a pending question. The standalone plugin uses the host's event model to tell these cases apart. In v1 it associates the current assistant response with the run and waits for idle. In v2 it consumes the execution outcome and tracks outstanding input requests. Both emit version 1 notification messages, so the Router and presenter can consume events from either major through one interface.

Questions and permissions are delivered independently of the completion duration filter. Child completions are opt-in. The plugin config controls event selection, display hints, project name and session title. Invalid configuration disables the plugin with a diagnostic. Delivery failures leave the agent run intact.

[V1 controller](../../packages/plugin/src/controller.ts) · [V2 controller](../../packages/plugin/src/v2.ts) · [Configuration](../../packages/plugin/src/config.ts) · [Event formatting](../../packages/plugin/src/notifications.ts) · [Shared protocol](../../packages/protocol/src/index.ts) · [Native smoke harness](../../tests/native/smoke.ts)
