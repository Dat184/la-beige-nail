'use client'
import Image from 'next/image'
import { Fragment, useEffect, useState } from 'react'

interface ModalProps {
  title?: string
  children: React.ReactNode
}

export default function Modal({ title, children }: ModalProps) {
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    // Kiểm tra xem modal đã được hiển thị trong session này chưa
    const hasSeenModalInSession = sessionStorage.getItem('hasSeenWelcomeModal')

    if (!hasSeenModalInSession) {
      setShowModal(true)
    }
  }, [])

  const handleCloseModal = () => {
    setShowModal(false)
    // Lưu vào sessionStorage để không hiển thị modal nữa trong session này
    sessionStorage.setItem('hasSeenWelcomeModal', 'true')
  }

  if (!showModal) return null
  return (
    <Fragment>
      {/* Backdrop */}
      <div className='fixed inset-0 bg-black/20 z-40' onClick={handleCloseModal} />

      {/* Modal */}
      <div className='fixed inset-0 z-50 flex items-center justify-center p-4' onClick={handleCloseModal}>
        <div
          className='bg-white rounded-lg shadow-xl max-w-4xl w-full h-2/3 overflow-y-auto'
          onClick={(e) => e.stopPropagation()}
          style={{
            backgroundImage: "url('/Modal.jpg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Header */}
          {title && (
            <div className='flex items-center justify-center pt-6 '>
              <h3 className='text-3xl font-semibold text-black '>{title}</h3>
            </div>
          )}

          {/* Content */}
          <div className='p-6'>{children}</div>
        </div>
      </div>
    </Fragment>
  )
}
