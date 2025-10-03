'use client'
import { useField } from 'formik'
import { User } from 'lucide-react'
import { services } from './bookingData'

interface ServiceSelectionProps {
  name: string
}

const ServiceSelection = ({ name }: ServiceSelectionProps) => {
  const [field, meta, helpers] = useField(name)

  return (
    <div className='flex flex-col items-start mb-8'>
      {/* Title */}
      <h2 className='text-2xl font-semibold text-gray-900 mb-6 flex flex-col items-start gap-2'>
        <div className='flex gap-2'>
          <User className='text-[#8b6f4e]' size={24} />
          Select Service
        </div>
        {meta.error ? <div className='text-xl text-red-500'>{meta.error}</div> : null}
      </h2>

      <div className='grid md:grid-cols-2 gap-4 w-full'>
        {services.map((service) => (
          <div
            key={service.id}
            className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
              field.value === service.id.toString()
                ? 'border-[#8b6f4e] bg-[#8b6f4e]/5'
                : 'border-gray-200 hover:border-[#8b6f4e]/50'
            }`}
            onClick={() => helpers.setValue(field.value === service.id.toString() ? '' : service.id.toString())}
          >
            <div className='flex justify-between items-start mb-2'>
              <h3 className='font-semibold text-gray-900'>{service.name}</h3>
              <span className='text-lg font-bold text-[#8b6f4e]'>${service.price}</span>
            </div>
            <p className='text-sm text-gray-600'>{service.duration}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ServiceSelection
