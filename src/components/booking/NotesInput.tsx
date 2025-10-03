'use client'
import { useField } from 'formik'

interface NotesInputProps {
  name: string
}

const NotesInput = ({ name }: NotesInputProps) => {
  const [field, meta, helpers] = useField(name)
  return (
    <div className='md:col-span-2'>
      <textarea
        {...field}
        name={name}
        placeholder='Special requests or notes (optional)'
        rows={4}
        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8b6f4e] focus:border-transparent outline-none transition-colors resize-none placeholder:text-gray-500'
      />
      {meta.error ? <div className='mt-2 text-base text-red-500'>{meta.error}</div> : null}
    </div>
  )
}

export default NotesInput
