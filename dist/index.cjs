"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  DefaultLogger: () => DefaultLogger,
  EventEmitter: () => EventEmitter,
  LogLevel: () => LogLevel,
  TaskStatus: () => TaskStatus,
  createTask: () => createTask,
  err: () => err,
  formatDuration: () => formatDuration,
  generateId: () => generateId,
  ok: () => ok,
  retry: () => retry,
  sleep: () => sleep,
  validateNotNull: () => validateNotNull,
  withTimeout: () => withTimeout
});
module.exports = __toCommonJS(index_exports);

// src/types.ts
var LogLevel = /* @__PURE__ */ ((LogLevel2) => {
  LogLevel2["Debug"] = "debug";
  LogLevel2["Info"] = "info";
  LogLevel2["Warn"] = "warn";
  LogLevel2["Error"] = "error";
  return LogLevel2;
})(LogLevel || {});
var TaskStatus = /* @__PURE__ */ ((TaskStatus3) => {
  TaskStatus3["Pending"] = "pending";
  TaskStatus3["Running"] = "running";
  TaskStatus3["Completed"] = "completed";
  TaskStatus3["Failed"] = "failed";
  TaskStatus3["Cancelled"] = "cancelled";
  return TaskStatus3;
})(TaskStatus || {});

// src/index.ts
function ok(value) {
  return { ok: true, value };
}
function err(code, message, details) {
  return { ok: false, error: { code, message, details } };
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
async function withTimeout(promise, ms) {
  let timeout;
  const timeoutPromise = new Promise((_, reject) => {
    timeout = setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timeout);
  }
}
async function retry(fn, opts = {}) {
  const { maxAttempts = 3, baseDelay = 1e3, maxDelay = 3e4 } = opts;
  let lastError;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (e) {
      lastError = e;
      if (attempt < maxAttempts) {
        const delay = Math.min(baseDelay * 2 ** (attempt - 1), maxDelay);
        await sleep(delay);
      }
    }
  }
  throw lastError;
}
function generateId(prefix = "pulse") {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
var EventEmitter = class {
  listeners = /* @__PURE__ */ new Map();
  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, /* @__PURE__ */ new Set());
    }
    this.listeners.get(event).add(callback);
    return () => this.off(event, callback);
  }
  off(event, callback) {
    this.listeners.get(event)?.delete(callback);
  }
  emit(event, data) {
    this.listeners.get(event)?.forEach((cb) => cb(data));
  }
};
function createTask(name, data) {
  const now = /* @__PURE__ */ new Date();
  return {
    id: generateId("task"),
    name,
    status: "pending",
    data,
    createdAt: now,
    updatedAt: now
  };
}
var DefaultLogger = class {
  constructor(level = "info" /* Info */) {
    this.level = level;
  }
  level;
  debug(msg, ...args) {
    if (this.shouldLog("debug" /* Debug */)) console.debug(`[debug] ${msg}`, ...args);
  }
  info(msg, ...args) {
    if (this.shouldLog("info" /* Info */)) console.info(`[info] ${msg}`, ...args);
  }
  warn(msg, ...args) {
    if (this.shouldLog("warn" /* Warn */)) console.warn(`[warn] ${msg}`, ...args);
  }
  error(msg, ...args) {
    if (this.shouldLog("error" /* Error */)) console.error(`[error] ${msg}`, ...args);
  }
  shouldLog(level) {
    const order = ["debug", "info", "warn", "error"];
    return order.indexOf(level) >= order.indexOf(this.level);
  }
};
function validateNotNull(value, name) {
  if (value == null) throw new Error(`${name} must not be null`);
  return value;
}
function formatDuration(ms) {
  if (ms < 1e3) return `${ms}ms`;
  if (ms < 6e4) return `${(ms / 1e3).toFixed(1)}s`;
  const min = Math.floor(ms / 6e4);
  const sec = (ms % 6e4 / 1e3).toFixed(0);
  return `${min}m ${sec}s`;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DefaultLogger,
  EventEmitter,
  LogLevel,
  TaskStatus,
  createTask,
  err,
  formatDuration,
  generateId,
  ok,
  retry,
  sleep,
  validateNotNull,
  withTimeout
});
//# sourceMappingURL=index.cjs.map