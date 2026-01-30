import { useState, useEffect } from 'react'
import { useNotes } from './hooks/useNotes'
import { useSearch } from './hooks/useSearch'
import { Sidebar } from './components/Layout/Sidebar'
import { MarkdownEditor } from './components/Editor/MarkdownEditor'
import { Preview } from './components/Editor/Preview'
import { ConfirmDeleteModal } from './components/common/Modal'

export default function App() {
  const { 
    notes, 
    currentNote, 
    currentNoteId,
    createNote, 
    updateNote, 
    deleteNote, 
    selectNote 
  } = useNotes()

  const { query, setQuery, filteredNotes } = useSearch(notes)
  
  // 删除确认弹窗
  const [deleteModalOpen, setDeleteModalOpen] = useState(false)
  
  // 侧边栏折叠状态（移动端）
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // 快捷键支持
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + N: 新建笔记
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault()
        createNote()
      }
      // Ctrl/Cmd + S: 保存提示（实际是自动保存）
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault()
        // 已经自动保存，可以显示一个提示
      }
    }
    
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [createNote])

  // 导出 Markdown 文件
  const handleExportMd = () => {
    if (!currentNote) return
    const blob = new Blob([currentNote.content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${currentNote.title}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  // 导出 PDF（简单实现：打印）
  const handleExportPdf = () => {
    window.print()
  }

  // 打开删除确认弹窗
  const handleDeleteClick = () => {
    if (!currentNote) return
    setDeleteModalOpen(true)
  }

  // 确认删除
  const handleConfirmDelete = () => {
    if (!currentNote) return
    deleteNote(currentNote.id)
  }

  // 选择笔记后关闭侧边栏（移动端）
  const handleSelectNote = (id: string) => {
    selectNote(id)
    setSidebarOpen(false)
  }

  return (
    <div className="h-screen flex bg-bg-primary">
      {/* 移动端菜单按钮 */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-3 left-3 z-50 p-2 bg-bg-secondary border border-border rounded-md text-text-primary hover:bg-bg-hover transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {sidebarOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* 移动端遮罩 */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* 左侧边栏 - 笔记列表 */}
      <div className={`
        fixed lg:relative inset-y-0 left-0 z-40
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <Sidebar
          notes={filteredNotes}
          currentNoteId={currentNoteId}
          searchQuery={query}
          onSearchChange={setQuery}
          onSelectNote={handleSelectNote}
          onCreateNote={createNote}
        />
      </div>

      {/* 中间 - 编辑器 */}
      <div className="flex-1 min-w-0">
        {currentNote ? (
          <MarkdownEditor
            value={currentNote.content}
            onChange={(content) => updateNote(currentNote.id, { content })}
            noteTitle={currentNote.title}
            onExportMd={handleExportMd}
            onExportPdf={handleExportPdf}
            onDelete={handleDeleteClick}
          />
        ) : (
          <div className="h-full flex items-center justify-center text-text-muted">
            <div className="text-center">
              <p className="text-lg mb-4">没有选中的笔记</p>
              <button
                onClick={createNote}
                className="px-4 py-2 bg-accent text-bg-primary rounded-md hover:bg-accent-hover transition-colors"
              >
                创建新笔记
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 右侧 - 预览（移动端隐藏） */}
      <div className="hidden md:block w-[40%] min-w-[280px] max-w-[500px]">
        <Preview content={currentNote?.content || ''} />
      </div>

      {/* 删除确认弹窗 */}
      <ConfirmDeleteModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        noteTitle={currentNote?.title || ''}
      />
    </div>
  )
}
