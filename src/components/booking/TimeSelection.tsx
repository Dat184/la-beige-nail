'use client'
import { useField } from 'formik'
import { Clock } from 'lucide-react'
import { timeSlots } from './bookingData'

interface TimeSelectionProps {
  name: string
}

const TimeSelection = ({ name }: TimeSelectionProps) => {
  const [field, meta, helpers] = useField(name)

  return (
    <div className='mb-8'>
      <h2 className='text-2xl font-semibold text-gray-900 mb-6 flex flex-col items-start gap-2'>
        <div className='flex gap-2'>
          <Clock className='text-[#8b6f4e]' size={24} />
          Select Time
        </div>
        {meta.error ? <div className='text-xl text-red-500'>{meta.error}</div> : null}
      </h2>
      <div className='grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3'>
        {timeSlots.map((time) => (
          <button
            key={time}
            type='button'
            className={`px-4 py-2 rounded-lg border transition-all ${
              field.value === time
                ? 'bg-[#8b6f4e] text-white border-[#8b6f4e]'
                : 'bg-white text-gray-700 border-gray-300 hover:border-[#8b6f4e] hover:bg-[#8b6f4e]/5'
            }`}
            onClick={() => helpers.setValue(time)}
          >
            {time}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TimeSelection
