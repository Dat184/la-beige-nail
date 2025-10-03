'use client'
import { Mail } from 'lucide-react'
import NameInput from './NameInput'
import EmailInput from './EmailInput'
import PhoneInput from './PhoneInput'
import NotesInput from './NotesInput'

const PersonalInformation = () => {
  return (
    <div className='mb-8'>
      <h2 className='text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-2'>
        <Mail className='text-[#8b6f4e]' size={24} />
        Your Information
      </h2>
      <div className='grid md:grid-cols-2 gap-6'>
        <NameInput name='name'></NameInput>
        <EmailInput name='email'></EmailInput>
        <PhoneInput name='phone'></PhoneInput>
        <NotesInput name='notes'></NotesInput>
      </div>
    </div>
  )
}

export default PersonalInformation
