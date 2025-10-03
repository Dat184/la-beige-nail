'use client'
import { Form, Formik } from 'formik'
import * as Yup from 'yup'
import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  ServiceSelection,
  StaffSelection,
  DateSelection,
  TimeSelection,
  PersonalInformation,
  TermInput,
  BookingSummary,
  TermModal
} from '@/components/booking'
import StepIndicator from './components/StepIndicator'

type Values = {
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

const INITIAL: Values = {
  name: '',
  email: '',
  phone: '',
  notes: '',
  service: '',
  date: '',
  time: '',
  staff: '',
  term: false
}

const stepTitles = [
  'Select Service',
  'Select Provider',
  'Select Date & Time',
  'Your Information',
  'Review & Confirm'
] as const

const stepSchemas = [
  Yup.object({
    service: Yup.string().required('Please select a service!')
  }),
  Yup.object({
    staff: Yup.string().required('Please select a staff member')
  }),
  Yup.object({
    date: Yup.string().required('Please select a date'),
    time: Yup.string().required('Please select a time slot')
  }),

  Yup.object({
    name: Yup.string().required('Please enter your name'),
    email: Yup.string().email('Invalid email address').required('Please enter your email'),
    phone: Yup.string()
      .matches(/^[0-9]{9,12}$/, 'Invalid phone number')
      .required('Please enter your phone number'),
    notes: Yup.string().max(300, 'Max 300 characters')
  }),
  // Review step: chỉ cần điều khoản
  Yup.object({
    term: Yup.boolean().oneOf([true], 'You must accept the terms and conditions')
  })
]

const page = () => {
  const [showTerms, setShowTerms] = useState(false)
  const [step, setStep] = useState(0)
  const router = useRouter()

  // Hàm tạo booking ID ngẫu nhiên
  const generateBookingId = () => {
    return 'BK' + Date.now().toString().slice(-8) + Math.random().toString(36).substring(2, 6).toUpperCase()
  }

  return (
    <Formik<Values>
      initialValues={INITIAL}
      validationSchema={stepSchemas[step]}
      onSubmit={(values, actions) => {
        console.log('Form submitted:', values)

        // Tạo booking ID
        const bookingId = generateBookingId()

        // Tạo query params cho trang success
        const params = new URLSearchParams({
          name: values.name,
          email: values.email,
          phone: values.phone,
          notes: values.notes || '',
          service: values.service,
          staff: values.staff,
          date: values.date,
          time: values.time,
          bookingId: bookingId
        })

        // Chuyển hướng đến trang success
        router.push(`/book/success?${params.toString()}`)

        actions.resetForm({ values: INITIAL })
        actions.setSubmitting(false)
      }}
    >
      {({ isSubmitting, values, validateForm, setFieldValue, handleSubmit }) => {
        const handleServiceChange = (newService: string) => {
          setFieldValue('service', newService)
          setFieldValue('staff', '')
          setFieldValue('time', '')
        }
        const handleStaffChange = (newStaff: string) => {
          setFieldValue('staff', newStaff)
          setFieldValue('time', '')
        }

        // Helper đi tới bước kế tiếp (validate chỉ step hiện tại)
        const goNext = async () => {
          const errors = await validateForm()
          console.log(errors)
          if (Object.keys(errors).length) return
          if (step < stepTitles.length - 1) setStep(step + 1)
          else return // phòng trường hợp user bấm Next ở bước cuối
        }

        const goBack = () => setStep((s) => Math.max(0, s - 1))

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
              <div className='text-center mb-12'>
                <h1 className='text-4xl md:text-5xl font-bold text-white mb-6'>Book Your Appointment</h1>
                <StepIndicator steps={stepTitles} currentStep={step} />
              </div>
              <Form className='bg-white rounded-3xl shadow-2xl p-8 md:p-12'>
                {/* STEP 0: Service */}
                {step === 0 && (
                  <div
                    onChangeCapture={(e) => {
                      // Nếu ServiceSelection gọi helpers.setValue bên trong, event sẽ không chứa value.
                      // Trường hợp bạn muốn điều khiển trực tiếp, có thể pass callback xuống component.
                    }}
                  >
                    <ServiceSelection name='service' />
                    {/* Nếu muốn cascade ngay tại đây, có thể wrap ServiceSelection lại để call handleServiceChange */}
                  </div>
                )}

                {/* STEP 1: Staff */}
                {step === 1 && (
                  <div>
                    {/* Nếu muốn lọc staff theo service, thực hiện trong component StaffSelection dựa trên values.service */}
                    {/* hoặc truyền prop selectedService */}
                    <StaffSelection name='staff' />
                  </div>
                )}

                {/* STEP 2: Date & Time */}
                {step === 2 && (
                  <>
                    <DateSelection name='date' />
                    <TimeSelection name='time' />
                  </>
                )}

                {/* STEP 3: Personal Info */}
                {step === 3 && <PersonalInformation />}

                {/* STEP 4: Review + Terms */}
                {step === 4 && (
                  <>
                    <BookingSummary values={values} />
                    <TermInput name='term' setShowTerms={setShowTerms} />
                  </>
                )}

                {/* TERMS MODAL */}
                <TermModal title='Terms and Conditions' showModal={showTerms} setShowModal={setShowTerms}>
                  <div className='space-y-4 text-gray-700'>
                    <div>
                      <h4 className='font-semibold text-lg text-gray-900 mb-2'>1. Booking Policy</h4>
                      <p>• Appointments must be booked at least 24 hours in advance</p>
                      <p>• A valid phone number and email are required for confirmation</p>
                      <p>• Walk-ins are welcome but appointments take priority</p>
                    </div>
                  </div>
                </TermModal>

                {/* NAVIGATION */}
                <div className='mt-8 flex items-center justify-between'>
                  <button
                    type='button'
                    onClick={goBack}
                    disabled={isSubmitting || step === 0}
                    className='px-5 py-3 rounded-full border border-gray-300 hover:bg-gray-50 disabled:opacity-50'
                  >
                    Back
                  </button>

                  {step < stepTitles.length - 1 ? (
                    <button
                      type='button'
                      onClick={goNext}
                      className='px-6 py-3 rounded-full bg-[#8b6f4e] text-white font-semibold hover:bg-black/90'
                      disabled={isSubmitting}
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      type='submit'
                      className='px-6 py-3 rounded-full bg-[#8b6f4e] text-white font-semibold hover:bg-black/90 disabled:opacity-50'
                      disabled={isSubmitting}
                    >
                      Confirm Booking
                    </button>
                  )}
                </div>
              </Form>
            </div>
          </div>
        )
      }}
    </Formik>
  )
}

export default page
