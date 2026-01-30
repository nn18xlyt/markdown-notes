import { formatRelativeTime, formatFileSize } from '../../utils/date'
import type { Note } from '../../types'

interface SidebarProps {
  notes: Note[]
  currentNoteId: string | null
  searchQuery: string
  onSearchChange: (query: string) => void
  onSelectNote: (id: string) => void
  onCreateNote: () => void
}

export function Sidebar({
  notes,
  currentNoteId,
  searchQuery,
  onSearchChange,
  onSelectNote,
  onCreateNote,
}: SidebarProps) {
  return (
    <aside className="w-64 h-full flex flex-col bg-bg-secondary border-r border-border">
      {/* 顶部 Logo */}
      <div className="px-4 py-5 border-b border-border">
        <h1 className="text-accent font-bold text-sm tracking-widest">
          MARKDOWN NOTES
        </h1>
        <p className="text-text-muted text-xs mt-1">我的笔记本</p>
      </div>

      {/* 搜索框 */}
      <div className="px-3 py-3">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="搜索笔记..."
          className="w-full px-3 py-2 bg-bg-tertiary border border-border rounded-md text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-accent/50 transition-colors"
        />
      </div>

      {/* 笔记列表 */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {notes.length === 0 ? (
          <div className="px-4 py-8 text-center text-text-muted text-sm">
            {searchQuery ? '没有找到匹配的笔记' : '还没有笔记，创建一个吧'}
          </div>
        ) : (
          <div className="px-2">
            {notes.map((note) => (
              <button
                key={note.id}
                onClick={() => onSelectNote(note.id)}
                className={`w-full text-left px-3 py-3 rounded-md mb-1 transition-colors ${
                  note.id === currentNoteId
                    ? 'bg-accent/10 border-l-2 border-accent'
                    : 'hover:bg-bg-hover border-l-2 border-transparent'
                }`}
              >
                <div className={`font-medium text-sm truncate ${
                  note.id === currentNoteId ? 'text-accent' : 'text-text-primary'
                }`}>
                  {note.title}
                </div>
                <div className="flex items-center gap-2 mt-1 text-xs text-text-muted">
                  <span>{formatFileSize(note.content)}</span>
                  <span>·</span>
                  <span>{formatRelativeTime(note.updatedAt)}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 新建笔记按钮 */}
      <div className="p-3 border-t border-border">
        <button
          onClick={onCreateNote}
          className="w-full py-3 bg-accent text-bg-primary font-medium rounded-md hover:bg-accent-hover transition-colors flex items-center justify-center gap-2"
        >
          <span className="text-lg">+</span>
          <span>新建笔记</span>
        </button>
      </div>
    </aside>
  )
}
