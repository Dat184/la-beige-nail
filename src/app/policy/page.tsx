import { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Privacy Policy - La Beige Nail',
  description: 'Read our privacy policy to understand how we handle your data at La Beige Nail.'
}

const page = () => {
  return (
    <div className='relative min-h-screen flex items-center px-6'>
      <div className='absolute inset-0'>
        <Image
          src='/hero1.webp'
          alt='La Beige Nail - Hero Background'
          fill
          className='bg-cover bg-center bg-no-repeat'
          priority
        />
        {/* Overlay */}
        <div className='absolute inset-0 bg-black/30'></div>
      </div>
      <div className='relative max-w-6xl mx-auto w-full flex flex-col justify-center items-center'>
        <h1 className='bg-gradient-to-r from-rose-300 via-pink-300 to-purple-300 bg-clip-text text-transparent text-3xl md:text-5xl font-semibold leading-tight drop-shadow mb-6'>
          Privacy Policy
        </h1>
        <div className='grid grid-cols-2 gap-8 text-center'>
          <div className='space-y-4 text-left text-xl text-white'>
            <p>
              Adipisicing sit dolore sunt et ullamco ea. Esse reprehenderit mollit enim eu quis anim ea excepteur
              incididunt qui aliqua veniam. Quis dolore fugiat dolor laboris officia nulla adipisicing voluptate aute in
              qui pariatur consequat dolor. Ut et exercitation proident est pariatur deserunt veniam irure aute
              exercitation consectetur labore culpa ullamco. Eiusmod sint ullamco labore consectetur est excepteur nisi.
            </p>
            <p>
              Cillum culpa duis culpa enim consectetur tempor nostrud aliquip anim. Id aliqua do anim est. Deserunt
              proident ad excepteur proident adipisicing labore enim ex anim est adipisicing minim deserunt. Id
              excepteur ea veniam laboris eiusmod cupidatat sint duis incididunt laborum occaecat. Do deserunt ea
              reprehenderit Lorem nulla culpa consectetur proident consequat ut irure ullamco sit cillum. Qui incididunt
            </p>
          </div>
          <img src='/nail.jpg' alt='Nail Art' className='rounded-lg shadow-md w-full h-98 object-cover' />
        </div>
      </div>
    </div>
  )
}

export default page
