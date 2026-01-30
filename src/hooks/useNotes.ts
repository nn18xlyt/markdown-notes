import { useState, useEffect, useCallback, useRef } from 'react'
import { nanoid } from 'nanoid'
import type { Note } from '../types'

const STORAGE_KEY = 'markdown-notes'
const SAVE_DELAY = 500 // 防抖延迟 500ms

// 默认笔记
const defaultNote: Note = {
  id: nanoid(),
  title: 'Vibe Coding 学习笔记',
  content: `# Vibe Coding 学习笔记

## 什么是 Vibe Coding?

Vibe Coding 是一种利用 AI 辅助编程的新型开发方式。通过与 AI 对话，快速实现功能，大幅提升开发效率。

## 核心优势

- **快速开发**：从想法到实现，只需几分钟
- **降低门槛**：不需要精通所有技术细节
- **持续学习**：在实践中学习新技术

## 开发流程

1. 明确需求
2. 编写 PRD 文档
3. 与 AI 对话开发
4. 测试和优化

## 实战技巧

### 提示词工程

好的提示词应该包含：

- 清晰的目标描述
- 具体的技术要求
- 期望的输出格式

\`\`\`javascript
// 示例代码
function greet(name) {
  console.log(\`你好，\${name}！\`)
}
\`\`\`

> 提示：保持沟通简洁明确，AI 会更好地理解你的需求。
`,
  createdAt: Date.now(),
  updatedAt: Date.now(),
}

// 从 localStorage 加载笔记
function loadNotes(): Note[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    if (data) {
      const notes = JSON.parse(data) as Note[]
      // 按更新时间排序（最新的在前）
      return notes.sort((a, b) => b.updatedAt - a.updatedAt)
    }
  } catch (e) {
    console.error('Failed to load notes:', e)
  }
  return [defaultNote]
}

// 保存笔记到 localStorage
function saveNotes(notes: Note[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes))
  } catch (e) {
    console.error('Failed to save notes:', e)
  }
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(loadNotes)
  const [currentNoteId, setCurrentNoteId] = useState<string | null>(() => {
    const loaded = loadNotes()
    return loaded.length > 0 ? loaded[0].id : null
  })
  
  // 防抖保存
  const saveTimerRef = useRef<number>()
  const pendingNotesRef = useRef<Note[]>(notes)

  // 当前选中的笔记
  const currentNote = notes.find(n => n.id === currentNoteId) || null

  // 防抖保存到 localStorage
  useEffect(() => {
    pendingNotesRef.current = notes
    
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current)
    }
    
    saveTimerRef.current = window.setTimeout(() => {
      saveNotes(pendingNotesRef.current)
    }, SAVE_DELAY)

    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current)
      }
    }
  }, [notes])

  // 组件卸载时立即保存
  useEffect(() => {
    return () => {
      saveNotes(pendingNotesRef.current)
    }
  }, [])

  // 创建新笔记
  const createNote = useCallback(() => {
    const newNote: Note = {
      id: nanoid(),
      title: '无标题笔记',
      content: '# 无标题笔记\n\n开始写点什么...',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    setNotes(prev => [newNote, ...prev])
    setCurrentNoteId(newNote.id)
    return newNote
  }, [])

  // 更新笔记
  const updateNote = useCallback((id: string, data: Partial<Note>) => {
    setNotes(prev => {
      const updated = prev.map(note => {
        if (note.id === id) {
          // 从内容中提取标题
          let title = data.title
          if (data.content !== undefined && !data.title) {
            const firstLine = data.content.split('\n')[0]
            const match = firstLine.match(/^#\s+(.+)$/)
            title = match ? match[1] : (firstLine.slice(0, 30) || '无标题笔记')
          }
          return {
            ...note,
            ...data,
            title: title || note.title,
            updatedAt: Date.now(),
          }
        }
        return note
      })
      // 按更新时间排序
      return updated.sort((a, b) => b.updatedAt - a.updatedAt)
    })
  }, [])

  // 删除笔记
  const deleteNote = useCallback((id: string) => {
    setNotes(prev => {
      const newNotes = prev.filter(n => n.id !== id)
      // 如果删除的是当前笔记，选择第一个
      if (currentNoteId === id) {
        setCurrentNoteId(newNotes.length > 0 ? newNotes[0].id : null)
      }
      return newNotes
    })
  }, [currentNoteId])

  // 选择笔记
  const selectNote = useCallback((id: string) => {
    setCurrentNoteId(id)
  }, [])

  return {
    notes,
    currentNote,
    currentNoteId,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
  }
}
