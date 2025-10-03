'use client'
import { Form, Formik } from 'formik'
import * as Yup from 'yup'
import { useMemo, useState } from 'react'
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
  'Select Date',
  'Select Time',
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
    date: Yup.string().required('Please select a date')
  }),
  Yup.object({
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
  const progress = useMemo(() => Math.round(((step + 1) / stepTitles.length) * 100), [step])

  return (
    <Formik<Values>
      initialValues={INITIAL}
      validationSchema={stepSchemas[step]}
      onSubmit={(values, actions) => {
        console.log('Form submitted:', values)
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
          if (Object.keys(errors).length) return
          if (step < stepTitles.length - 1) setStep(step + 1)
          else handleSubmit() // phòng trường hợp user bấm Next ở bước cuối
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
                <h1 className='text-4xl md:text-5xl font-bold text-white mb-4'>Book Your Appointment</h1>
                <div className='w-full max-w-2xl mx-auto'>
                  <div className='flex justify-between text-white/90 text-sm'>
                    <span>{stepTitles[step]}</span>
                    <span>{progress}%</span>
                  </div>
                  <div className='h-2 bg-white/30 rounded-full mt-2 overflow-hidden'>
                    <div className='h-2 bg-white rounded-full' style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>
              <Form className='bg-white rounded-3xl shadow-2xl p-8 md:p-12'>
                {/* Service Selection */}
                <ServiceSelection name='service'></ServiceSelection>
                {/* Staff Selection */}
                <StaffSelection name='staff'></StaffSelection>
                {/* Date Selection */}
                <DateSelection name='date'></DateSelection>
                {/* Time Selection */}
                <TimeSelection name='time'></TimeSelection>
                {/* Personal Information */}
                <PersonalInformation></PersonalInformation>
                {/* Terms and Conditions */}
                <TermInput name='term' setShowTerms={setShowTerms}></TermInput>
                {/* Booking Summary */}
                <BookingSummary values={values}></BookingSummary>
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
                {/* Submit Button */}
                <div className='mt-6'>
                  <button
                    type='submit'
                    className='w-full bg-[#8b6f4e] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-black/90 transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed'
                    disabled={isSubmitting}
                    onClick={() => console.log('Form submitted', isSubmitting)}
                  >
                    Submit
                  </button>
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


