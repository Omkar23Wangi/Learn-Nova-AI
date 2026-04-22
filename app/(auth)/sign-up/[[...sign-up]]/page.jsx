import { SignUp } from '@clerk/nextjs'

export default function Page() {
  return (
    <div className='min-h-screen flex flex-col md:flex-row relative overflow-hidden'
      style={{
        backgroundImage: `url('/robo9.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
   
      
      {/* Sign In Form Container */}
      <div className='flex items-center justify-center p-6 sm:p-8 md:p-10  bg-white/70 
        min-h-screen w-full md:w-[50%] md:rounded-r-full lg:rounded-br-[150px]'>
        <div className="max-w-md w-full">
          {/* Logo for desktop view */}
         
          <SignUp />
          
        
        </div>
      </div>
      
      {/* Decorative right side - only visible on larger screens */}
      <div className='hidden md:block md:w-[50%]'></div>
    </div>
  );
}