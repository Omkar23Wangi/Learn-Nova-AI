import Image from 'next/image'
import React from 'react'

function Name() {
  return (
    <div   style={{
        backgroundImage: `url('/nova4.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',

      }} className="py-8 md:py-12">
        <div>
             <h1 className='flex text-[15vw] text-white items-center justify-center font-serif'>LearNova AI</h1>
             <h2 className='flex text-white md:text-4xl items-center justify-center  pb-6'>Accelerate learning design with the power of AI.</h2>
        </div>
  
  </div>
  )
}

export default Name
