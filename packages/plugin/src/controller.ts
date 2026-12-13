import { isRecord } from "../../protocol/src/index.js";
import type { NotificationDependencies } from "./notifications.js";
import { createRunPolicy, type RunState } from "./run-policy.js";
export type { SessionInfo } from "./notifications.js";

interface Run extends RunState {
  idle: boolean;
  success: boolean;
  failed: boolean;
  errorSent: boolean;
  userId?: string;
}

export function createController(deps: NotificationDependencies) {
  const { notify, sessions, remember, ask, reply, complete } = createRunPolicy(deps);
  const runs = new Map<string, Run>();
  function run(id: string): Run {
    let value = runs.get(id);
    if (!value) {
      value = {
        started: deps.now(),
        active: false,
        idle: false,
        success: false,
        failed: false,
        errorSent: false,
        pending: new Set(),
      };
      runs.set(id, value);
    }
    return value;
  }

  async function finish(id: string, state: Run): Promise<void> {
    if (state.idle && state.success && !state.failed) await complete(id, state);
  }

  async function event(value: unknown): Promise<void> {
    if (!isRecord(value) || !isRecord(value.properties) || typeof value.type !== "string") return;
    const p = value.properties;
    const info = isRecord(p.info) ? p.info : undefined;
    const id =
      typeof p.sessionID === "string"
        ? p.sessionID
        : typeof info?.sessionID === "string"
          ? info.sessionID
          : value.type.startsWith("session.") && typeof info?.id === "string"
            ? info.id
            : undefined;
    if (!id) return;
    if (value.type === "session.deleted") {
      runs.delete(id);
      sessions.delete(id);
      return;
    }
    if ((value.type === "session.created" || value.type === "session.updated") && info) {
      sessions.set(id, {
        id,
        ...(typeof info.title === "string" ? { title: info.title } : {}),
        ...(typeof info.parentID === "string" ? { parentID: info.parentID } : {}),
      });
      return;
    }
    const state = run(id);
    const status = isRecord(p.status) ? p.status.type : undefined;
    if (value.type === "session.status" && (status === "busy" || status === "retry")) {
      if (!state.active) {
        state.started = deps.now();
        state.active = true;
        state.success = false;
        state.failed = false;
        state.errorSent = false;
      }
      state.idle = false;
    } else if (value.type === "session.idle" || (value.type === "session.status" && status === "idle")) {
      state.idle = true;
      await finish(id, state);
    } else if (value.type === "message.updated" && info?.role === "user" && typeof info.id === "string") {
      if (state.userId !== info.id) {
        state.success = false;
        state.idle = false;
        if (state.active) state.started = deps.now();
      }
      state.userId = info.id;
    } else if (value.type === "message.updated" && info?.role === "assistant" && isRecord(info.time)) {
      const created = info.time.created;
      // Parent identity survives delayed event delivery and wall-clock adjustments.
      // Timestamp fallback covers sessions attached after their user message event.
      const current = state.userId
        ? info.parentID === state.userId
        : typeof created === "number" && created >= state.started;
      if (current && info.error) {
        state.failed = true;
        state.active = false;
        state.success = false;
        state.pending.clear();
        const aborted = isRecord(info.error) && ["MessageAbortedError", "AbortError"].includes(String(info.error.name));
        if (!aborted && !state.errorSent) {
          state.errorSent = true;
          await notify("error", id);
        }
      } else if (
        state.active &&
        current &&
        info.summary !== true &&
        typeof info.time.completed === "number" &&
        !info.error &&
        typeof info.finish === "string" &&
        (info.structured !== undefined || (info.finish !== "tool-calls" && info.finish !== "unknown")) &&
        typeof info.id === "string" &&
        remember(`${id}:assistant:${info.id}`)
      ) {
        state.success = true;
        await finish(id, state);
      }
    } else if (
      value.type === "question.asked" ||
      value.type === "permission.asked" ||
      value.type === "permission.updated"
    ) {
      const kind = value.type === "question.asked" ? "question" : "permission";
      const request = typeof p.id === "string" ? p.id : undefined;
      if (!request) return;
      await ask(state, id, kind, request);
    } else if (["question.replied", "question.rejected", "permission.replied"].includes(value.type)) {
      const request = p.requestID ?? p.permissionID ?? p.id;
      reply(state, value.type.startsWith("question.") ? "question" : "permission", request);
      // Wait for the run's own next idle/final-message signal, not a human reply.
    } else if (value.type === "session.error") {
      state.failed = true;
      state.active = false;
      state.pending.clear();
      const aborted = isRecord(p.error) && ["MessageAbortedError", "AbortError"].includes(String(p.error.name));
      if (!aborted && !state.errorSent) {
        state.errorSent = true;
        await notify("error", id);
      }
    }
  }
  return { event };
}
