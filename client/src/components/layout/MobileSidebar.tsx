
import { useEffect, useRef } from 'react'

import Sidebar from './Sidebar'

interface MobileSidebarProps {
  isOpen: boolean
  onClose: () => void
}

function MobileSidebar({
  isOpen,
  onClose,
}: MobileSidebarProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  return (
    <dialog
      ref={dialogRef}
      aria-label="Mobile navigation"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
      className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-64 max-w-[85vw] border-0 bg-slate-900 p-0 text-white backdrop:bg-black/50"
    >
      <Sidebar onClose={onClose} />
    </dialog>
  )
}

export default MobileSidebar
