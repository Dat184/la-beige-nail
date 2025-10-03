'use client'
import { Form, Formik } from 'formik'
import * as Yup from 'yup'
import { useState } from 'react'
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

const page = () => {
  const [showTerms, setShowTerms] = useState(false)

  return (
    <Formik
      initialValues={{
        name: '',
        email: '',
        phone: '',
        notes: '',
        service: '',
        date: '',
        time: '',
        staff: '',
        term: false
      }}
      validationSchema={Yup.object({
        name: Yup.string().required('Please enter your name'),
        email: Yup.string().email('Invalid email address').required('Please enter your email'),
        phone: Yup.string()
          .matches(/^[0-9]{9,12}$/, 'Invalid phone number')
          .required('Please enter your phone number'),
        notes: Yup.string(),
        service: Yup.string().required('Please select a service!'),
        date: Yup.string().required('Please select a date'),
        time: Yup.string().required('Please select a time slot'),
        staff: Yup.string().required('Please select a staff member'),
        term: Yup.boolean().oneOf([true], 'You must accept the terms and conditions')
      })}
      onSubmit={(values, actions) => {
        console.log('Form submitted:', values)
        actions.resetForm({
          values: {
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
        })
        actions.setSubmitting(false)
      }}
    >
      {({ isSubmitting, values, isValid }) => (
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
      )}
    </Formik>
  )
}

export default page
