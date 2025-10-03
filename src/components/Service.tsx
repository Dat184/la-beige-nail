

const Service = () => {
  return (
    <section id='services' className='py-16 px-6 bg-card'>
      <div className='max-w-7xl mx-auto'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl font-bold text-gray-900 mb-4'>Signature Services</h2>
          <p className='text-xl text-gray-600'>Most‑booked treatments our guests love.</p>
        </div>
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {[
            {
              title: 'Manicure Classic',
              description: 'Shaping, cuticle care, massage, polish.',
              price: '$20'
            },
            {
              title: 'Nail Art Design',
              description: 'Long‑lasting shine with gel finish.',
              price: '$20'
            },
            {
              title: 'Gel Polish',
              description: 'Custom shapes, durable, stunning.',
              price: '$20'
            },
            {
              title: 'Pedicure Spa',
              description: 'Strengthen natural nails with gel.',
              price: '$20'
            },
            {
              title: 'Nail Extension',
              description: 'French, ombré, minimalist to bold.',
              price: '$20'
            },
            {
              title: 'Nail Care Treatment',
              description: 'Full hands & feet pamper.',
              price: '$20'
            }
          ].map((service, index) => (
            <div
              key={index}
              className='bg-white border p-8 rounded-2xl hover:scale-105 transition-transform cursor-pointer hover:shadow-lg '
            >
              <div className='flex flex-row items-center justify-between'>
                <h3 className='text-xl font-bold text-gray-900 mb-2'>{service.title}</h3>
                <div className='text-lg text-black'>{service.price}</div>
              </div>
              <p className='text-gray-600 mb-4'>{service.description}</p>
              <a
                href='/booking'
                className='text-xl bg-[#8b6f4e] text-white px-4 py-2 rounded-full w-fit hover:bg-black/90 transition-opacity cursor-pointer inline-block'
              >
                Book now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Service
