# study-claude

一个 Node.js + TypeScript 的命令行/库型项目骨架。

## 技术栈

| 工具 | 用途 |
| --- | --- |
| Node.js >= 22.13 | 运行环境 |
| pnpm 11 | 包管理 |
| TypeScript 6 | 主要语言 |
| tsx | 开发时直接运行 TypeScript |
| tsdown | 构建 ESM 产物和类型声明 |
| cac | 命令行参数解析 |
| dotenv | 环境变量加载 |
| picocolors | 终端彩色输出 |
| Vitest | 单元测试 |
| ESLint + typescript-eslint | 代码检查 |
| Prettier | 代码格式化 |

## 项目结构

```text
study-claude/
├── src/
│   ├── cli.ts       # CLI 入口
│   └── index.ts     # 库入口
├── tests/
│   └── index.test.ts
├── package.json
├── tsconfig.json
├── tsdown.config.ts
├── eslint.config.mjs
└── README.md
```

## 安装步骤

### 1. 进入项目目录

```bash
cd D:\LearningDocument\prClone\study-claude
```

### 2. 确认 Node.js 版本

```bash
node -v
```

需要 `v22.13.0` 或更高版本。当前机器如果还是 Node.js 16，需要先升级 Node.js。

### 3. 启用 Corepack

```bash
corepack enable
```

### 4. 安装依赖

```bash
pnpm install
```

### 5. 开发运行 CLI

```bash
pnpm dev
pnpm dev Claude
pnpm dev Claude --shout
```

### 6. 类型检查

```bash
pnpm typecheck
```

### 7. 运行测试

```bash
pnpm test
```

### 8. 代码检查与格式化

```bash
pnpm lint
pnpm format
```

### 9. 构建

```bash
pnpm build
```

构建后会生成：

```text
dist/
├── cli.mjs
├── cli.d.mts
├── index.mjs
└── index.d.mts
```

### 10. 运行构建产物

```bash
pnpm start
```

## 常用指令

```bash
pnpm dev          # 开发模式运行 CLI
pnpm build        # 构建 dist
pnpm start        # 运行 dist/cli.js
pnpm test         # 运行单元测试
pnpm typecheck    # TypeScript 类型检查
pnpm lint         # ESLint 检查
pnpm lint:fix     # ESLint 自动修复
pnpm format       # Prettier 格式化
pnpm format:check # Prettier 格式检查
```
