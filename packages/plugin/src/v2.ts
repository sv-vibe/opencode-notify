import { isRecord } from "../../protocol/src/index.js";
import type { NotificationDependencies } from "./notifications.js";
import { createRunPolicy, type RunState } from "./run-policy.js";

// Public v2 execution events describe a busy period, rather than individual model steps.
export function createV2Controller(deps: NotificationDependencies) {
  const { notify, sessions, remember, ask, reply, complete } = createRunPolicy(deps);
  const runs = new Map<string, RunState>();
  async function event(value: unknown): Promise<void> {
    if (!isRecord(value) || typeof value.type !== "string" || !isRecord(value.data)) return;
    const type = value.type;
    const data = value.data;
    const form = isRecord(data.form) ? data.form : undefined;
    const id =
      type === "form.created"
        ? typeof form?.sessionID === "string"
          ? form.sessionID
          : undefined
        : typeof data.sessionID === "string"
          ? data.sessionID
          : undefined;
    if (!id || id === "global") return;
    if (typeof value.id === "string" && !remember(`event:${value.id}`)) return;
    if (type === "session.deleted") {
      runs.delete(id);
      sessions.delete(id);
      return;
    }
    if (type === "session.created" || type === "session.renamed") {
      let info = sessions.get(id);
      if (!info && type === "session.renamed") {
        try {
          info = await deps.session(id);
        } catch {
          deps.log(`Session metadata unavailable for ${id}`);
        }
      }
      sessions.set(id, {
        ...info,
        id,
        ...(typeof data.title === "string" ? { title: data.title } : {}),
        ...(typeof data.parentID === "string" ? { parentID: data.parentID } : {}),
      });
      return;
    }
    let state = runs.get(id);
    if (type === "session.execution.started") {
      // Duplicate starts with different envelopes must not reset the duration or pending input.
      if (!state?.active) runs.set(id, { started: deps.now(), active: true, pending: new Set() });
      return;
    }
    if (type === "permission.asked" || type === "form.created") {
      const kind = type === "permission.asked" ? "permission" : "question";
      if (kind === "question" && (!form || !isRecord(form.metadata) || form.metadata.kind !== "question")) return;
      const request = kind === "question" ? form?.id : data.id;
      if (typeof request !== "string") return;
      if (!state) {
        state = { started: deps.now(), active: false, pending: new Set() };
        runs.set(id, state);
      }
      await ask(state, id, kind, request);
      return;
    }
    if (["permission.replied", "form.replied", "form.cancelled"].includes(type)) {
      const request = type === "permission.replied" ? data.requestID : data.id;
      reply(state, type === "permission.replied" ? "permission" : "question", request);
      return;
    }
    if (!state?.active) return;
    if (type === "session.execution.failed" || type === "session.execution.interrupted") {
      state.active = false;
      state.pending.clear();
      if (type === "session.execution.failed") await notify("error", id);
    } else if (type === "session.execution.succeeded") {
      await complete(id, state);
    }
  }
  return { event };
}
