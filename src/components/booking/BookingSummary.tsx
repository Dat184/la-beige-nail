'use client'
import { services, technicians } from './bookingData'

interface FormValues {
  name: string
  email: string
  phone: string
  notes: string
  service: string
  date: string
  time: string
  staff: string
  term: boolean
}

interface BookingSummaryProps {
  values: FormValues
}

const BookingSummary = ({ values }: BookingSummaryProps) => {
  const selectedService = services.find((s) => s.id.toString() === values.service)
  const selectedStaff = technicians.find((s) => s.id.toString() === values.staff)
  if (!selectedService || !selectedStaff || !values.time || !values.date) return null
  return (
    <div className='mb-8 p-6 bg-gradient-to-r from-[#8b6f4e]/10 to-rose-50 rounded-xl border border-[#8b6f4e]/20'>
      <h3 className='text-lg font-semibold text-gray-900 mb-4'>Booking Summary</h3>
      <div className='space-y-2 text-sm'>
        <div className='flex justify-between'>
          <span>Service:</span>
          <span className='font-medium'>{selectedService.name}</span>
        </div>
        {selectedStaff && (
          <div className='flex justify-between'>
            <span>Staff:</span>
            <span className='font-medium'>{selectedStaff.name}</span>
          </div>
        )}
        <div className='flex justify-between'>
          <span>Date:</span>
          <span className='font-medium'>{new Date(values.date).toLocaleDateString()}</span>
        </div>
        <div className='flex justify-between'>
          <span>Time:</span>
          <span className='font-medium'>{values.time}</span>
        </div>
        <div className='flex justify-between'>
          <span>Duration:</span>
          <span className='font-medium'>{selectedService.duration}</span>
        </div>
        <div className='flex justify-between text-lg font-semibold pt-2 border-t border-[#8b6f4e]/20'>
          <span>Total:</span>
          <span className='text-[#8b6f4e]'>${selectedService.price}</span>
        </div>
      </div>
    </div>
  )
}

export default BookingSummary
