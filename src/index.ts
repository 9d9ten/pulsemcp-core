import { LogLevel, TaskStatus, type EventCallback } from "./types.js";
export * from "./types.js";

// --- Result helpers ---
export function ok<T>(value: T): { ok: true; value: T } {
  return { ok: true, value };
}

export function err(
  code: string,
  message: string,
  details?: unknown
): { ok: false; error: { code: string; message: string; details?: unknown } } {
  return { ok: false, error: { code, message, details } };
}

// --- Async utilities ---
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function withTimeout<T>(
  promise: Promise<T>,
  ms: number
): Promise<T> {
  let timeout: ReturnType<typeof setTimeout>;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timeout = setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    clearTimeout(timeout!);
  }
}

export async function retry<T>(
  fn: () => Promise<T>,
  opts: { maxAttempts?: number; baseDelay?: number; maxDelay?: number } = {}
): Promise<T> {
  const { maxAttempts = 3, baseDelay = 1000, maxDelay = 30000 } = opts;
  let lastError: unknown;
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

// --- ID generation ---
export function generateId(prefix = "pulse"): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

// --- EventEmitter ---
export class EventEmitter {
  private listeners = new Map<string, Set<(data: unknown) => void>>();

  on(event: string, callback: (data: unknown) => void): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
    return () => this.off(event, callback);
  }

  off(event: string, callback: (data: unknown) => void): void {
    this.listeners.get(event)?.delete(callback);
  }

  emit(event: string, data?: unknown): void {
    this.listeners.get(event)?.forEach((cb) => cb(data));
  }
}

// --- Task ---
export function createTask<T = unknown>(
  name: string,
  data?: T
): import("./types.js").Task<T> {
  const now = new Date();
  return {
    id: generateId("task"),
    name,
    status: "pending" as import("./types.js").TaskStatus,
    data,
    createdAt: now,
    updatedAt: now,
  };
}

// --- Logger ---
export class DefaultLogger {
  constructor(private level: LogLevel = LogLevel.Info) {}

  debug(msg: string, ...args: unknown[]): void {
    if (this.shouldLog(LogLevel.Debug)) console.debug(`[debug] ${msg}`, ...args);
  }

  info(msg: string, ...args: unknown[]): void {
    if (this.shouldLog(LogLevel.Info)) console.info(`[info] ${msg}`, ...args);
  }

  warn(msg: string, ...args: unknown[]): void {
    if (this.shouldLog(LogLevel.Warn)) console.warn(`[warn] ${msg}`, ...args);
  }

  error(msg: string, ...args: unknown[]): void {
    if (this.shouldLog(LogLevel.Error)) console.error(`[error] ${msg}`, ...args);
  }

  private shouldLog(level: string): boolean {
    const order = ["debug", "info", "warn", "error"];
    return order.indexOf(level) >= order.indexOf(this.level);
  }
}

// --- Utilities ---
export function validateNotNull<T>(value: T, name: string): T {
  if (value == null) throw new Error(`${name} must not be null`);
  return value;
}

export function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  if (ms < 60000) return `${(ms / 1000).toFixed(1)}s`;
  const min = Math.floor(ms / 60000);
  const sec = ((ms % 60000) / 1000).toFixed(0);
  return `${min}m ${sec}s`;
}
