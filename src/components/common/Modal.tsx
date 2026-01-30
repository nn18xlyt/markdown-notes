import { useEffect, useRef } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  actions?: React.ReactNode
}

export function Modal({ isOpen, onClose, title, children, actions }: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)

  // ESC 关闭
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  // 点击外部关闭
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={handleBackdropClick}
    >
      <div
        ref={modalRef}
        className="bg-bg-secondary border border-border rounded-lg shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* 标题 */}
        <div className="px-5 py-4 border-b border-border">
          <h3 className="text-lg font-medium text-text-primary">{title}</h3>
        </div>

        {/* 内容 */}
        <div className="px-5 py-4 text-text-secondary">
          {children}
        </div>

        {/* 操作按钮 */}
        {actions && (
          <div className="px-5 py-4 border-t border-border flex justify-end gap-3">
            {actions}
          </div>
        )}
      </div>
    </div>
  )
}

// 确认删除弹窗
interface ConfirmDeleteModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  noteTitle: string
}

export function ConfirmDeleteModal({ isOpen, onClose, onConfirm, noteTitle }: ConfirmDeleteModalProps) {
  const handleConfirm = () => {
    onConfirm()
    onClose()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="删除笔记"
      actions={
        <>
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary border border-border rounded-md hover:bg-bg-hover transition-colors"
          >
            取消
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 text-sm text-white bg-red-500 rounded-md hover:bg-red-600 transition-colors"
          >
            确认删除
          </button>
        </>
      }
    >
      <p>
        确定要删除「<span className="text-text-primary font-medium">{noteTitle}</span>」吗？
      </p>
      <p className="mt-2 text-sm text-text-muted">此操作无法撤销。</p>
    </Modal>
  )
}
