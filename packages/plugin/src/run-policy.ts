import { createNotificationSender, type NotificationDependencies } from "./notifications.js";

export interface RunState {
  started: number;
  active: boolean;
  pending: Set<string>;
}

type RequestKind = "question" | "permission";

// Each lifecycle owns its event translation and success evidence. Both use the same
// per-controller history, pending requests and completion consumption rules.
export function createRunPolicy(deps: NotificationDependencies) {
  const { notify, sessions } = createNotificationSender(deps);
  const seen = new Set<string>();

  function remember(key: string): boolean {
    if (seen.has(key)) return false;
    seen.add(key);
    if (seen.size > 4096) {
      const oldest = seen.values().next();
      if (!oldest.done) seen.delete(oldest.value);
    }
    return true;
  }

  async function ask(state: RunState, id: string, kind: RequestKind, request: string): Promise<void> {
    const key = `${kind}:${request}`;
    state.pending.add(key);
    if (remember(`${id}:${key}`)) await notify(kind, id);
  }

  function reply(state: RunState | undefined, kind: RequestKind, request: unknown): void {
    if (typeof request === "string") state?.pending.delete(`${kind}:${request}`);
  }

  async function complete(id: string, state: RunState): Promise<void> {
    if (!state.active || state.pending.size > 0) return;
    // Consume before IO. In particular, OpenCode v1 does not await event hooks.
    state.active = false;
    if (deps.now() - state.started >= deps.config.minDurationMs) await notify("complete", id);
  }

  return { notify, sessions, remember, ask, reply, complete };
}
