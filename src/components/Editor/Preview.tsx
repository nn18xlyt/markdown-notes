import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { useState, useEffect, useRef } from 'react'

interface PreviewProps {
  content: string
}

// 自定义代码块组件
function CodeBlock({ 
  inline, 
  className, 
  children, 
  ...props 
}: { 
  inline?: boolean
  className?: string
  children?: React.ReactNode
}) {
  const [copied, setCopied] = useState(false)
  const match = /language-(\w+)/.exec(className || '')
  const language = match ? match[1] : ''
  const codeString = String(children).replace(/\n$/, '')

  const handleCopy = async () => {
    await navigator.clipboard.writeText(codeString)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (!inline && match) {
    return (
      <div className="relative group my-4">
        {/* 语言标签 + 复制按钮 */}
        <div className="absolute top-0 right-0 flex items-center gap-2 px-3 py-2">
          <span className="text-xs text-text-muted uppercase">{language}</span>
          <button
            onClick={handleCopy}
            className="text-xs text-text-muted hover:text-accent transition-colors"
          >
            {copied ? '已复制!' : '复制'}
          </button>
        </div>
        <SyntaxHighlighter
          style={oneDark}
          language={language}
          PreTag="div"
          customStyle={{
            margin: 0,
            padding: '2.5rem 1rem 1rem',
            background: '#1c2128',
            borderRadius: '0.375rem',
            fontSize: '0.875rem',
            border: '1px solid #30363d',
          }}
          {...props}
        >
          {codeString}
        </SyntaxHighlighter>
      </div>
    )
  }

  return (
    <code className="text-accent bg-bg-tertiary px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
      {children}
    </code>
  )
}

export function Preview({ content }: PreviewProps) {
  const [saved, setSaved] = useState(true)
  const timerRef = useRef<number>()

  // 模拟保存状态
  useEffect(() => {
    setSaved(false)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setSaved(true), 500)
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [content])

  // 计算字数
  const wordCount = content.replace(/\s/g, '').length

  return (
    <div className="h-full flex flex-col bg-bg-primary border-l border-border">
      {/* 预览内容 */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {content ? (
          <div className="preview-content p-6">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code: CodeBlock as never,
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-text-muted text-sm">
            预览区，等你写点东西...
          </div>
        )}
      </div>

      {/* 底部状态栏 */}
      <div className="flex items-center justify-end gap-4 px-4 py-2 border-t border-border text-xs text-text-muted">
        <span>字数: {wordCount}</span>
        <span className={saved ? 'text-accent' : 'text-text-muted'}>
          {saved ? '已保存' : '保存中...'}
        </span>
      </div>
    </div>
  )
}
