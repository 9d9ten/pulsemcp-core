export enum LogLevel {
  Debug = "debug",
  Info = "info",
  Warn = "warn",
  Error = "error",
}

export enum TaskStatus {
  Pending = "pending",
  Running = "running",
  Completed = "completed",
  Failed = "failed",
  Cancelled = "cancelled",
}

export interface PulseMCPError {
  code: string;
  message: string;
  details?: unknown;
}

export type Result<T> =
  | { ok: true; value: T }
  | { ok: false; error: PulseMCPError };

export interface Task<T = unknown> {
  id: string;
  name: string;
  status: TaskStatus;
  data?: T;
  createdAt: Date;
  updatedAt: Date;
}

export type EventCallback = (data: unknown) => void;
