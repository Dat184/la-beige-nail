import Hero from '@/components/Hero'
import Service from '@/components/Service'
import About from '@/components/About'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import Modal from '@/components/Modal'

export default function Home() {
  return (
    <div className='min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50'>
      {/* Hero Section */}
      <Hero />
      {/* Services Section */}
      <Service />
      {/* About Section */}
      <About />
      {/* Contact Section */}
      <Contact />
      {/* Footer */}
      <Footer />

      {/* Modal */}
      <Modal title='SALE'>
        <div className='space-y-4'>
          <p className='text-black text-lg'>
            Laborum in eiusmod cupidatat nisi eiusmod tempor irure ut laboris. Pariatur commodo est veniam nulla velit
            nulla do magna non cupidatat id dolore do. Dolor est est duis pariatur qui in irure. Lorem esse incididunt
            mollit commodo velit cillum est ex ut laboris ea officia. Eiusmod excepteur sint Lorem ut aute occaecat
            mollit pariatur commodo magna culpa. Velit deserunt voluptate Lorem dolore Lorem ea.
          </p>
        </div>
      </Modal>
    </div>
  )
}
