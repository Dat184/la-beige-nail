'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 `}>
      <nav className='max-w-7xl mx-auto flex justify-between items-center'>
        <div className='flex items-center gap-2 cursor-pointer' onClick={() => router.push('/')}>
          <img
            src='/Logo2.png'
            alt='La Beige Nail Lounge logo'
            className='h-16 md:h-20 w-auto max-w-[60vw] md:max-w-none object-contain'
          />
          <span className='text-2xl font-bold text-gray-800'>LeBeige Nail</span>
        </div>
        <div className='hidden md:flex space-x-8 justify-between items-center'>
          <Link href='/' className='text-gray-700 hover:text-black/90 transition-colors text-lg'>
            Home
          </Link>
          <Link href='/#services' className='text-gray-700 hover:text-black/90 transition-colors text-lg'>
            Services
          </Link>
          <Link href='/policy' className='text-gray-700 hover:text-black/90 transition-colors text-lg'>
            Policies
          </Link>
          <Link href='/#contact' className='text-gray-700 hover:text-black/90 transition-colors text-lg'>
            Contact us
          </Link>
          <Link
            href='/booking'
            className='bg-[#8b6f4e] text-white px-6 py-2 rounded-full hover:bg-black/90 transition-colors shadow-lg cursor-pointer text-lg'
          >
            Book
          </Link>
        </div>
      </nav>
    </header>
  )
}
