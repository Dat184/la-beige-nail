import Image from 'next/image'
import Link from 'next/link'

const Hero = () => {
  return (
    <section id='hero' className='relative min-h-screen flex items-center px-6'>
      {/* Background Image */}
      <div className='absolute inset-0'>
        <Image
          src='/hero1.webp'
          alt='La Beige Nail - Hero Background'
          fill
          className='object-cover bg-center bg-no-repeat'
          priority
        />
        {/* Overlay */}
        {/* <div className='absolute inset-0 bg-black/30'></div> */}
      </div>

      {/* Content */}
      <div className='relative max-w-6xl mx-auto w-full'>
        <h1 className='text-white text-3xl md:text-5xl font-semibold leading-tight drop-shadow'>
          Luxury Nails in the Heart of Downtown Toronto
        </h1>
        <p className='mt-4 text-neutral-100 md:text-lg max-w-2xl drop-shadow'>
          Steps from Eaton Centre at <strong>25 Dalhousie St</strong>. Chic, clean, relaxing — manicure, pedicure,
          shellac & nail art. Walk‑ins welcome.
        </p>
        <div className='mt-6 flex flex-col sm:flex-row gap-4'>
          <Link
            href='/booking'
            className='bg-[#8b6f4e] text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-black/90 transition-colors shadow-lg cursor-pointer text-center'
          >
            Book now
          </Link>
          <a
            href='https://maps.google.com/?q=25+Dalhousie+St,+Toronto,+ON+M5B+2A4'
            target='_blank'
            rel='noreferrer'
            className='border border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors backdrop-blur-sm'
          >
            Get Directions
          </a>
        </div>
        <ul className='mt-6 grid grid-cols-2 gap-3 text-sm text-neutral-100 max-w-md'>
          <li className='flex items-center gap-2'>
            <span className='h-2 w-2 rounded-full bg-white'></span>Open 7 Days
          </li>
          <li className='flex items-center gap-2'>
            <span className='h-2 w-2 rounded-full bg-white'></span>Walk‑ins Welcome
          </li>
          <li className='flex items-center gap-2'>
            <span className='h-2 w-2 rounded-full bg-white'></span>Near Yonge & Dundas
          </li>
          <li className='flex items-center gap-2'>
            <span className='h-2 w-2 rounded-full bg-white'></span>
            Eco‑friendly Products
          </li>
        </ul>
      </div>
    </section>
  )
}

export default Hero
