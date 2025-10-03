'use client'
import { useField } from 'formik'

interface NameInputProps {
  name: string
}

const NameInput = ({ name }: NameInputProps) => {
  const [field, meta, helpers] = useField(name)
  return (
    <div>
      <input
        {...field}
        name={name}
        type='text'
        placeholder='Your Name'
        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8b6f4e] focus:border-transparent outline-none transition-colors placeholder:text-gray-500'
      />
      {meta.error ? <div className='mt-2 text-base text-red-500'>{meta.error}</div> : null}
    </div>
  )
}

export default NameInput
