# 技术设计

## 技术栈

| 类别 | 选型 | 理由 |
|-----|------|-----|
| 框架 | React 18 + TypeScript | 类型安全，生态好 |
| 构建 | Vite | 快，真的快 |
| 样式 | Tailwind CSS | 原子化，改起来方便 |
| Markdown | react-markdown + remark-gfm | 支持 GFM 语法 |
| 代码高亮 | react-syntax-highlighter | 主题多，语言全 |
| 存储 | LocalStorage | 零配置，够用 |
| 图标 | @iconify/react | 海量图标，按需加载 |

## 项目结构

```
src/
├── components/           # 组件
│   ├── Layout/          # 布局组件
│   │   ├── Header.tsx       # 顶部栏
│   │   ├── Sidebar.tsx      # 侧边笔记列表
│   │   └── StatusBar.tsx    # 底部状态栏
│   ├── Editor/          # 编辑器组件
│   │   ├── MarkdownEditor.tsx   # 编辑区
│   │   ├── Preview.tsx          # 预览区
│   │   └── ResizablePanes.tsx   # 可调整分栏
│   ├── NoteList/        # 笔记列表组件
│   │   ├── NoteItem.tsx     # 单条笔记
│   │   └── SearchBar.tsx    # 搜索框
│   └── common/          # 通用组件
│       ├── Button.tsx
│       ├── Modal.tsx
│       └── CodeBlock.tsx    # 代码块（带复制）
├── hooks/               # 自定义 Hook
│   ├── useNotes.ts          # 笔记 CRUD
│   ├── useSearch.ts         # 搜索逻辑
│   ├── useLocalStorage.ts   # 存储封装
│   └── useDebounce.ts       # 防抖
├── types/               # 类型定义
│   └── index.ts
├── utils/               # 工具函数
│   ├── storage.ts           # LocalStorage 操作
│   ├── markdown.ts          # Markdown 处理
│   └── date.ts              # 日期格式化
├── styles/              # 样式
│   └── globals.css          # 全局样式 + Tailwind
├── App.tsx              # 根组件
└── main.tsx             # 入口
```

## 数据结构

### Note 类型

```typescript
interface Note {
  id: string;           // nanoid 生成
  title: string;        // 标题，默认"无标题"
  content: string;      // Markdown 内容
  createdAt: number;    // 创建时间戳
  updatedAt: number;    // 更新时间戳
}
```

### LocalStorage 结构

```typescript
// key: 'markdown-notes'
// value: Note[]
{
  "markdown-notes": [
    { id: "abc123", title: "...", content: "...", ... },
    { id: "def456", title: "...", content: "...", ... }
  ]
}
```

## 核心 Hook 设计

### useNotes

```typescript
function useNotes() {
  return {
    notes: Note[];           // 所有笔记
    currentNote: Note | null; // 当前编辑的笔记
    createNote: () => void;
    updateNote: (id: string, data: Partial<Note>) => void;
    deleteNote: (id: string) => void;
    selectNote: (id: string) => void;
  }
}
```

### useSearch

```typescript
function useSearch(notes: Note[], query: string) {
  // 防抖 300ms
  // 搜索标题和内容
  return filteredNotes: Note[];
}
```

## 组件通信

```
App (状态管理)
 ├── Header
 │    ├── SearchBar → 搜索关键词 ↑
 │    └── Buttons → 新建/导出 ↑
 ├── Sidebar
 │    └── NoteList → 选中笔记 ↑
 └── MainArea
      ├── Editor → 内容变化 ↑
      └── Preview ← 实时内容
```

## 性能优化

1. **防抖保存**：输入停止 500ms 后才写入 Storage
2. **虚拟滚动**：笔记超过 50 条启用（暂不实现）
3. **代码分割**：语法高亮库按需加载
4. **memo 优化**：笔记列表项用 React.memo

## 样式规范

### 配色方案（遵循 AGENTS.md）

```css
/* 主色调：温暖的米色系 */
--bg-primary: #FAF8F5;      /* 主背景 */
--bg-secondary: #F0EDE8;    /* 次级背景 */
--bg-accent: #E8E4DD;       /* 强调背景 */

/* 文字 */
--text-primary: #2D2A26;    /* 主文字 */
--text-secondary: #6B6560;  /* 次级文字 */
--text-muted: #9C9691;      /* 弱化文字 */

/* 强调色：暖橙色 */
--accent: #E07A5F;          /* 主强调 */
--accent-hover: #C96A52;    /* 悬停状态 */

/* 边框和分割线 */
--border: #DDD8D0;
```

### 字体

```css
font-family: "Inter", "Noto Sans SC", system-ui, sans-serif;
```

### 间距

- 基础单位：4px
- 常用：8px / 12px / 16px / 24px / 32px

## 开发顺序

1. 项目初始化 + 基础布局
2. LocalStorage + useNotes Hook
3. 笔记列表 + CRUD
4. Markdown 编辑器 + 预览
5. 搜索功能
6. 代码高亮 + 复制
7. 导出功能
8. 样式打磨 + 细节优化

