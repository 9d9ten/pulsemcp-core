declare enum LogLevel {
    Debug = "debug",
    Info = "info",
    Warn = "warn",
    Error = "error"
}
declare enum TaskStatus {
    Pending = "pending",
    Running = "running",
    Completed = "completed",
    Failed = "failed",
    Cancelled = "cancelled"
}
interface PulseMCPError {
    code: string;
    message: string;
    details?: unknown;
}
type Result<T> = {
    ok: true;
    value: T;
} | {
    ok: false;
    error: PulseMCPError;
};
interface Task<T = unknown> {
    id: string;
    name: string;
    status: TaskStatus;
    data?: T;
    createdAt: Date;
    updatedAt: Date;
}
type EventCallback = (data: unknown) => void;

declare function ok<T>(value: T): {
    ok: true;
    value: T;
};
declare function err(code: string, message: string, details?: unknown): {
    ok: false;
    error: {
        code: string;
        message: string;
        details?: unknown;
    };
};
declare function sleep(ms: number): Promise<void>;
declare function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T>;
declare function retry<T>(fn: () => Promise<T>, opts?: {
    maxAttempts?: number;
    baseDelay?: number;
    maxDelay?: number;
}): Promise<T>;
declare function generateId(prefix?: string): string;
declare class EventEmitter {
    private listeners;
    on(event: string, callback: (data: unknown) => void): () => void;
    off(event: string, callback: (data: unknown) => void): void;
    emit(event: string, data?: unknown): void;
}
declare function createTask<T = unknown>(name: string, data?: T): Task<T>;
declare class DefaultLogger {
    private level;
    constructor(level?: LogLevel);
    debug(msg: string, ...args: unknown[]): void;
    info(msg: string, ...args: unknown[]): void;
    warn(msg: string, ...args: unknown[]): void;
    error(msg: string, ...args: unknown[]): void;
    private shouldLog;
}
declare function validateNotNull<T>(value: T, name: string): T;
declare function formatDuration(ms: number): string;

export { DefaultLogger, type EventCallback, EventEmitter, LogLevel, type PulseMCPError, type Result, type Task, TaskStatus, createTask, err, formatDuration, generateId, ok, retry, sleep, validateNotNull, withTimeout };
