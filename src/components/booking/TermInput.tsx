'use client'
import { useField } from 'formik'
import { useState, useEffect } from 'react'

interface TermInputProps {
  name: string
  setShowTerms: (show: boolean) => void
}

const TermInput = ({ name, setShowTerms }: TermInputProps) => {
  const [field, meta, helpers] = useField(name)
  const [hasReadTerms, setHasReadTerms] = useState(false)

  // Check nếu user đã đọc terms trong session này
  const checkTermsRead = () => {
    const hasSeenModal = sessionStorage.getItem('hasSeenTermModal')
    setHasReadTerms(!!hasSeenModal)
  }

  // Chạy check khi component mount
  useEffect(() => {
    checkTermsRead()
  }, [])

  const handleShowModal = () => {
    setShowTerms(true)
  }

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!hasReadTerms) {
      // Nếu chưa đọc terms, mở modal thay vì check
      e.preventDefault()
      setShowTerms(true)
    } else {
      // Nếu đã đọc, cho phép check/uncheck bình thường
      helpers.setValue(e.target.checked)
    }
  }

  // Listen for storage changes để update state khi user đóng modal
  useEffect(() => {
    const handleStorageChange = () => {
      checkTermsRead()
    }

    // Custom event listener cho khi modal đóng
    window.addEventListener('termsModalClosed', handleStorageChange)

    return () => {
      window.removeEventListener('termsModalClosed', handleStorageChange)
    }
  }, [])

  return (
    <>
      <div className='flex flex-col gap-2 mb-5'>
        <label className='flex items-center gap-2'>
          <input
            type='checkbox'
            checked={field.value}
            onChange={handleCheckboxChange}
            className={!hasReadTerms ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
          />
          <span className={!hasReadTerms ? 'text-gray-500' : 'text-gray-900'}>
            I agree to the{' '}
            <button
              type='button'
              className='text-[#8b6f4e] hover:text-[#7a5f42] underline font-medium'
              onClick={handleShowModal}
            >
              terms and conditions
            </button>
            {!hasReadTerms && (
              <span className='text-red-500 text-sm block mt-1'>* Please read the terms and conditions first</span>
            )}
          </span>
        </label>
        {meta.touched && meta.error ? <div className='mt-2 text-base text-red-500'>{meta.error}</div> : null}
      </div>
    </>
  )
}

export default TermInput
