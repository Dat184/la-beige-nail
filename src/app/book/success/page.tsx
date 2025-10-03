'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { Check, Calendar, Clock, User, Mail, Phone, MessageSquare } from 'lucide-react'
import { services, technicians } from '@/components/booking/bookingData'

function BookingSuccessContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  // Lấy thông tin từ URL params
  const bookingData = {
    name: searchParams.get('name') || '',
    email: searchParams.get('email') || '',
    phone: searchParams.get('phone') || '',
    notes: searchParams.get('notes') || '',
    service: searchParams.get('service') || '',
    staff: searchParams.get('staff') || '',
    date: searchParams.get('date') || '',
    time: searchParams.get('time') || '',
    bookingId: searchParams.get('bookingId') || ''
  }

  const selectedService = services.find((s) => s.id.toString() === bookingData.service)
  const selectedStaff = technicians.find((t) => t.id.toString() === bookingData.staff)

  const formatDate = (dateString: string) => {
    if (!dateString) return ''
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div
      className='min-h-screen pt-24 text-gray-800'
      style={{
        backgroundImage: 'url("/image.webp")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className='max-w-4xl mx-auto px-6 py-12'>
        <div className='bg-white rounded-3xl shadow-2xl p-8 md:p-12'>
          {/* Success Header */}
          <div className='text-center mb-8'>
            <div className='mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6'>
              <Check className='w-10 h-10 text-green-600' />
            </div>
            <h1 className='text-3xl md:text-4xl font-bold text-gray-900 mb-4'>Booking Confirmed!</h1>
            <p className='text-lg text-gray-600 mb-2'>Your appointment has been successfully scheduled.</p>
            {bookingData.bookingId && (
              <p className='text-sm text-gray-500'>
                Booking ID: <span className='font-mono font-semibold'>{bookingData.bookingId}</span>
              </p>
            )}
          </div>

          {/* Booking Details */}
          <div className='space-y-8'>
            {/* Service Information */}
            <div className='bg-gradient-to-r from-[#8b6f4e]/10 to-rose-50 rounded-xl p-6 border border-[#8b6f4e]/20'>
              <h2 className='text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2'>
                <User className='text-[#8b6f4e]' size={24} />
                Service Details
              </h2>
              <div className='grid md:grid-cols-2 gap-4'>
                <div>
                  <label className='text-sm font-medium text-gray-600'>Service</label>
                  <p className='text-lg font-semibold text-gray-900'>{selectedService?.name || 'N/A'}</p>
                </div>
                <div>
                  <label className='text-sm font-medium text-gray-600'>Provider</label>
                  <p className='text-lg font-semibold text-gray-900'>{selectedStaff?.name || 'N/A'}</p>
                </div>
                <div>
                  <label className='text-sm font-medium text-gray-600'>Duration</label>
                  <p className='text-lg font-semibold text-gray-900'>{selectedService?.duration || 'N/A'}</p>
                </div>
                <div>
                  <label className='text-sm font-medium text-gray-600'>Price</label>
                  <p className='text-lg font-semibold text-[#8b6f4e]'>${selectedService?.price || 'N/A'}</p>
                </div>
              </div>
            </div>

            {/* Appointment Time */}
            <div className='bg-blue-50 rounded-xl p-6 border border-blue-200'>
              <h2 className='text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2'>
                <Calendar className='text-blue-600' size={24} />
                Appointment Time
              </h2>
              <div className='grid md:grid-cols-2 gap-4'>
                <div>
                  <label className='text-sm font-medium text-gray-600'>Date</label>
                  <p className='text-lg font-semibold text-gray-900'>{formatDate(bookingData.date)}</p>
                </div>
                <div>
                  <label className='text-sm font-medium text-gray-600'>Time</label>
                  <p className='text-lg font-semibold text-gray-900 flex items-center gap-2'>
                    <Clock size={18} />
                    {bookingData.time}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className='bg-purple-50 rounded-xl p-6 border border-purple-200'>
              <h2 className='text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2'>
                <Mail className='text-purple-600' size={24} />
                Contact Information
              </h2>
              <div className='grid md:grid-cols-2 gap-4'>
                <div>
                  <label className='text-sm font-medium text-gray-600'>Name</label>
                  <p className='text-lg font-semibold text-gray-900'>{bookingData.name}</p>
                </div>
                <div>
                  <label className='text-sm font-medium text-gray-600'>Email</label>
                  <p className='text-lg font-semibold text-gray-900'>{bookingData.email}</p>
                </div>
                <div className='md:col-span-2'>
                  <label className='text-sm font-medium text-gray-600'>Phone</label>
                  <p className='text-lg font-semibold text-gray-900 flex items-center gap-2'>
                    <Phone size={18} />
                    {bookingData.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Special Notes */}
            {bookingData.notes && (
              <div className='bg-orange-50 rounded-xl p-6 border border-orange-200'>
                <h2 className='text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2'>
                  <MessageSquare className='text-orange-600' size={24} />
                  Special Notes
                </h2>
                <p className='text-gray-700 leading-relaxed'>{bookingData.notes}</p>
              </div>
            )}
          </div>

          {/* Important Information */}
          <div className='mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200'>
            <h3 className='text-lg font-semibold text-gray-900 mb-3'>Important Information</h3>
            <ul className='space-y-2 text-gray-700'>
              <li>• Please arrive 10 minutes before your appointment time</li>
              <li>• A confirmation email has been sent to {bookingData.email}</li>
              <li>• If you need to reschedule, please contact us at least 24 hours in advance</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className='mt-8 flex flex-col sm:flex-row gap-4 justify-center'>
            <button
              onClick={() => router.push('/')}
              className='px-8 py-3 bg-[#8b6f4e] text-white font-semibold rounded-full hover:bg-[#7a5f42] transition-colors'
            >
              Return to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function BookingSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className='min-h-screen flex items-center justify-center'>
          <div className='text-center'>
            <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-[#8b6f4e] mx-auto mb-4'></div>
            <p className='text-gray-600'>Loading booking details...</p>
          </div>
        </div>
      }
    >
      <BookingSuccessContent />
    </Suspense>
  )
}
