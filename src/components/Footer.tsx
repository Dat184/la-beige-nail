import FacebookSquare from '@/icon/FacebookSquare'
import Instagram from '@/icon/Instagram'
import TiktokAlt from '@/icon/TiktokAlt'

const Footer = () => {
  return (
    <footer className='bg-white text-black py-8 px-6 border border-gray-200'>
      <div className='max-w-7xl mx-auto text-center'>
        <div className='text-2xl font-bold mb-4'>LeBeige Nail</div>
        <p className='text-gray-400 mb-4'>© 2025 LEBEIGE Nails Lounge. All rights reserved.</p>
        <div className='flex justify-center space-x-6'>
          <a href='#' className='text-gray-400 hover:text-white transition-colors'>
            <FacebookSquare />
          </a>
          <a href='#' className='text-gray-400 hover:text-white transition-colors'>
            <Instagram />
          </a>
          <a href='#' className='text-gray-400 hover:text-white transition-colors'>
            <TiktokAlt />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
