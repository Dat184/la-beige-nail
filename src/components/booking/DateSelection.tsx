'use client'
import { useField } from 'formik'
import { Calendar } from 'lucide-react'

interface DateSelectionProps {
  name: string
}

const DateSelection = ({ name }: DateSelectionProps) => {
  const [field, meta, helpers] = useField(name)

  return (
    <div className='mb-8'>
      <h2 className='text-2xl font-semibold text-gray-900 mb-6 flex flex-col items-start gap-2'>
        <div className='flex gap-2'>
          <Calendar className='text-[#8b6f4e]' size={24} />
          Select Date
        </div>
        { meta.error ? <div className='text-xl text-red-500'>{meta.error}</div> : null}
      </h2>
      <input
        type='date'
        value={field.value}
        onChange={(e) => helpers.setValue(e.target.value)}
        min={new Date().toISOString().split('T')[0]}
        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#8b6f4e] focus:border-transparent outline-none transition-colors'
      />
    </div>
  )
}

export default DateSelection
