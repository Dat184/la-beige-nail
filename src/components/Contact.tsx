import { Mail, MapPin, PhoneCall } from 'lucide-react'

const Contact = () => {
  return (
    <section id='contact' className='py-16 px-6 bg-[#8b6f4e] '>
      <div className='mx-auto max-w-6xl px-4 grid md:grid-cols-2 gap-8'>
        <div className='text-white'>
          <h2 className='text-2xl md:text-3xl font-semibold'>Get in Touch</h2>
          <p className='mt-2 '>Questions about services or group bookings? We’re here to help.</p>
          <div className='mt-6 space-y-3 text-sm flex flex-col'>
            <a href='tel:+14165550199' data-gtm='contact_call' className='inline-flex items-center gap-2'>
              <PhoneCall /> +1 (416) 555-0199
            </a>
            <a href='mailto:hello@labeigenails.com' className='inline-flex items-center gap-2'>
              <Mail /> hello@labeigenails.com
            </a>
            <a
              href='https://maps.google.com/?q=25+Dalhousie+St,+Toronto,+ON+M5B+2A4'
              target='_blank'
              rel='noreferrer'
              className='inline-flex items-center gap-2'
            >
              <MapPin /> 25 Dalhousie St, Toronto
            </a>
          </div>
        </div>
        <form className='bg-white p-8 rounded-2xl shadow-lg max-w-2xl text-black border border-gray-300'>
          <div className='space-y-6'>
            <div>
              <input
                type='text'
                id='name'
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2  focus:border-transparent outline-none transition-colors placeholder:text-gray-500'
                placeholder='Your Name'
              />
            </div>
            <div>
              <input
                type='email'
                id='contact'
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:border-transparent outline-none transition-colors placeholder:text-gray-500'
                placeholder='Email or Phone'
              />
            </div>
            <div>
              <textarea
                id='message'
                rows={4}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2  focus:border-transparent outline-none transition-colors resize-none placeholder:text-gray-500'
                placeholder='How can we help?'
              ></textarea>
            </div>
            <button
              type='submit'
              className='w-full bg-[#8b6f4e] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-black/90 transition-colors shadow-lg'
            >
              Send Message
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default Contact
