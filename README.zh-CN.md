# @9d9/pulsemcp-core

<p align="center">
  <strong>PulseMCP 核心工具库 — 模型上下文协议自动化框架</strong>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@9d9/pulsemcp-core"><img src="https://img.shields.io/npm/v/@9d9/pulsemcp-core?color=blue" alt="npm"></a>
  <a href="https://github.com/9d9ten/pulsemcp-core/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@9d9/pulsemcp-core" alt="License"></a>
</p>

## 为什么选择 PulseMCP？

构建 AI 代理系统？你需要可靠的基础工具。PulseMCP 提供：

- **类型安全的错误处理** — Result 模式替代 try/catch
- **弹性异步操作** — 指数退避重试、超时、Promise
- **事件驱动架构** — 轻量级 EventEmitter 用于代理协调
- **任务管理** — 自动生成 ID 的任务生命周期追踪
- **零依赖** — 纯 TypeScript，极小体积

## 安装

```bash
npm install @9d9/pulsemcp-core
```

## 快速开始

```ts
import { ok, err, retry, withTimeout, EventEmitter, createTask, DefaultLogger } from "@9d9/pulsemcp-core";

// 类型安全的错误处理
function divide(a: number, b: number) {
  if (b === 0) return err("DIV_ZERO", "不能除以零");
  return ok(a / b);
}

// 指数退避重试
const data = await retry(() => fetchData(), { maxAttempts: 3 });

// 超时包装
const response = await withTimeout(fetch(url), 5000);

// 事件系统
const emitter = new EventEmitter();
emitter.on("task:complete", (data) => console.log("完成:", data));
emitter.emit("task:complete", { id: "123" });

// 任务管理
const task = createTask("process-data", { items: [1, 2, 3] });
```

## API 参考

| 函数 | 描述 |
|---|---|
| `ok(value)` | 创建成功结果 |
| `err(code, message)` | 创建错误结果 |
| `sleep(ms)` | 基于 Promise 的延迟 |
| `withTimeout(promise, ms)` | 超时后拒绝 |
| `retry(fn, opts?)` | 指数退避重试 |
| `createTask(name, data?)` | 创建带自动 ID 的任务 |
| `generateId(prefix?)` | 生成唯一 ID |
| `formatDuration(ms)` | 可读的持续时间字符串 |

## 类型

```ts
enum TaskStatus { Pending, Running, Completed, Failed, Cancelled }
enum LogLevel { Debug, Info, Warn, Error }
type Result<T> = { ok: true; value: T } | { ok: false; error: PulseMCPError }
```

## 生态系统

| 包 | 描述 |
|---|---|
| [`@9d9/pulsemcp-core`](https://npmjs.com/package/@9d9/pulsemcp-core) | 核心工具库（本包） |
| [`@9d9/openclaw-utils`](https://npmjs.com/package/@9d9/openclaw-utils) | OpenClaw 插件/技能工具 |
| [`@9d9/mcp-automation`](https://npmjs.com/package/@9d9/mcp-automation) | MCP 工作流自动化 |

## 许可证

MIT © [9d9 LLC](https://github.com/9d9ten)
