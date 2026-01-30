/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 深色主题配色
        bg: {
          primary: '#0d1117',      // 最深背景
          secondary: '#161b22',    // 次级背景（侧边栏）
          tertiary: '#1c2128',     // 第三级背景（卡片）
          hover: '#21262d',        // 悬停背景
        },
        text: {
          primary: '#e6edf3',      // 主文字
          secondary: '#8b949e',    // 次级文字
          muted: '#6e7681',        // 弱化文字
        },
        accent: {
          DEFAULT: '#00ff88',      // 主强调色（亮绿色）
          hover: '#00cc6a',        // 悬停状态
          dim: '#238636',          // 暗淡版本
        },
        border: '#30363d',         // 边框颜色
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans SC', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
}
