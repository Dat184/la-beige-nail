
const About = () => {
  return (
    <section id='about' className='py-16 px-6 bg-white'>
      <div className='max-w-7xl mx-auto'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          <div className='space-y-6'>
            <h2 className='text-4xl font-bold text-gray-900'>Visit Us</h2>
            <p className='text-lg text-neutral-600 leading-relaxed'>
              25 Dalhousie St, Toronto, ON M5B 2A4 — steps from Yonge & Dundas.
            </p>
            <div className='text-lg text-neutral-600 leading-relaxed'>
              <p>Mon–Fri: 10:00am – 8:00pm</p>
              <p>Sat–Sun: 10:00am – 6:00pm</p>
            </div>
            <div>
              <a
                href='https://maps.google.com/?q=25+Dalhousie+St,+Toronto,+ON+M5B+2A4'
                className='text-xl bg-[#8b6f4e] text-white px-5 py-3.5 rounded-full hover:bg-black/90 transition-opacity cursor-pointer'
                target='_blank'
              >
                Get Directions
              </a>
            </div>
          </div>
          <div className='w-full h-96 flex items-center justify-center'>
            <iframe
              title='Map'
              src='https://www.google.com/maps?q=25%20Dalhousie%20St%2C%20Toronto&output=embed'
              className='w-full h-full rounded-3xl'
              loading='lazy'
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
