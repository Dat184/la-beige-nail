'use client'

interface StepIndicatorProps {
  steps: readonly string[]
  currentStep: number
}

const StepIndicator = ({ steps, currentStep }: StepIndicatorProps) => {
  return (
    <div className='text-center mb-8'>
      <div className='flex flex-wrap justify-center items-center gap-2 text-white/90'>
        {steps.map((stepTitle, index) => (
          <div key={index} className='flex items-center'>
            <div className='flex items-center gap-2'>
              <span
                className={`text-lg font-semibold ${index <= currentStep ? 'text-white text-xl' : 'text-white/60'}`}
              >
                {index + 1}.
              </span>
              <span
                className={`text-sm md:text-base font-medium ${
                  index <= currentStep ? 'text-white font-semibold' : 'text-white/60'
                }`}
              >
                {stepTitle}
              </span>
            </div>
            {index < steps.length - 1 && <span className='mx-2 md:mx-3 text-white/40'>•</span>}
          </div>
        ))}
      </div>
    </div>
  )
}

export default StepIndicator
