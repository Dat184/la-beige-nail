'use client'
import { Fragment, useState } from 'react'

interface ModalProps {
  title?: string
  children: React.ReactNode
}

export default function TermModal({
  title,
  children,
  showModal,
  setShowModal
}: ModalProps & { showModal: boolean; setShowModal: (show: boolean) => void }) {
  const handleCloseModal = () => {
    setShowModal(!showModal)
    sessionStorage.setItem('hasSeenTermModal', 'true')

    // Dispatch custom event để notify TermInput component
    window.dispatchEvent(new CustomEvent('termsModalClosed'))
  }

  if (!showModal) return null
  return (
    <Fragment>
      {/* Backdrop */}
      <div className='fixed inset-0 bg-black/20 z-40' onClick={handleCloseModal} />

      {/* Modal */}
      <div className='fixed inset-0 z-50 flex items-center justify-center p-4' onClick={handleCloseModal}>
        <div
          className='bg-white rounded-lg shadow-xl max-w-2xl w-full h-auto overflow-y-auto'
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          {title && (
            <div className='flex items-center justify-center pt-6 '>
              <h3 className='text-3xl font-semibold bg-black bg-clip-text text-transparent'>{title}</h3>
            </div>
          )}

          {/* Content */}
          <div className='p-6'>{children}</div>
        </div>
      </div>
    </Fragment>
  )
}
