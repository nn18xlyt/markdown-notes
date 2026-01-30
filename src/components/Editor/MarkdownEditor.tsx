import { useRef, useState } from 'react'

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  noteTitle: string
  onExportMd: () => void
  onExportPdf: () => void
  onDelete: () => void
}

export function MarkdownEditor({ 
  value, 
  onChange, 
  noteTitle,
  onExportMd,
  onExportPdf,
  onDelete,
}: MarkdownEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const [cursorInfo, setCursorInfo] = useState({ line: 1, col: 1 })

  // 更新光标位置信息
  const updateCursorInfo = () => {
    const textarea = textareaRef.current
    if (!textarea) return

    const text = textarea.value
    const cursorPos = textarea.selectionStart
    const textBeforeCursor = text.substring(0, cursorPos)
    const lines = textBeforeCursor.split('\n')
    const line = lines.length
    const col = lines[lines.length - 1].length + 1

    setCursorInfo({ line, col })
  }

  // Tab 键支持
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault()
      const textarea = e.currentTarget
      const start = textarea.selectionStart
      const end = textarea.selectionEnd
      const newValue = value.substring(0, start) + '  ' + value.substring(end)
      onChange(newValue)
      setTimeout(() => {
        textarea.selectionStart = textarea.selectionEnd = start + 2
        updateCursorInfo()
      }, 0)
    }
  }

  return (
    <div className="h-full flex flex-col bg-bg-primary">
      {/* 顶部工具栏 */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h2 className="font-medium text-text-primary truncate">{noteTitle}</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={onExportMd}
            className="px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary border border-border rounded-md hover:bg-bg-hover transition-colors"
          >
            导出 MD
          </button>
          <button
            onClick={onExportPdf}
            className="px-3 py-1.5 text-sm text-text-secondary hover:text-text-primary border border-border rounded-md hover:bg-bg-hover transition-colors"
          >
            导出 PDF
          </button>
          <button
            onClick={onDelete}
            className="px-3 py-1.5 text-sm text-text-secondary hover:text-red-400 border border-border rounded-md hover:bg-bg-hover hover:border-red-400/50 transition-colors"
          >
            删除
          </button>
        </div>
      </div>

      {/* 编辑区 */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => {
          onChange(e.target.value)
          updateCursorInfo()
        }}
        onKeyDown={handleKeyDown}
        onKeyUp={updateCursorInfo}
        onClick={updateCursorInfo}
        placeholder="开始写点什么..."
        className="flex-1 w-full resize-none bg-transparent font-mono text-sm leading-relaxed text-text-primary outline-none p-4 placeholder:text-text-muted scrollbar-thin"
        spellCheck={false}
      />

      {/* 底部状态栏 */}
      <div className="flex items-center gap-4 px-4 py-2 border-t border-border text-xs text-text-muted">
        <span>行 {cursorInfo.line}, 列 {cursorInfo.col}</span>
        <span>UTF-8</span>
        <span>Markdown</span>
      </div>
    </div>
  )
}
