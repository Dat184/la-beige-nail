'use client'
import { useField } from 'formik'
import { Users } from 'lucide-react'
import { technicians } from './bookingData'

interface StaffSelectionProps {
  name: string
}

const StaffSelection = ({ name }: StaffSelectionProps) => {
  const [field, meta, helpers] = useField(name)

  return (
    <div className='flex flex-col items-start mb-8'>
      {/* Title */}
      <h2 className='text-2xl font-semibold text-gray-900 mb-6 flex flex-col items-start gap-2'>
        <div className='flex gap-2'>
          <Users className='text-[#8b6f4e]' size={24} />
          Select Provider
        </div>
        {meta.error ? <div className='text-xl text-red-500'>{meta.error}</div> : null}
      </h2>

      <div className='grid md:grid-cols-2 gap-4 w-full'>
        {technicians.map((technician) => (
          <div
            key={technician.id}
            className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
              field.value === technician.id.toString()
                ? 'border-[#8b6f4e] bg-[#8b6f4e]/5'
                : 'border-gray-200 hover:border-[#8b6f4e]/50'
            }`}
            onClick={() => helpers.setValue(field.value === technician.id.toString() ? '' : technician.id.toString())}
          >
            <div className='flex flex-col items-center text-center'>
              <h3 className='font-semibold text-gray-900'>{technician.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default StaffSelection
