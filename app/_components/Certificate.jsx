"use client"
import { useUser } from '@clerk/nextjs';
import Image from 'next/image'
import {React,useCallback, useRef, useState} from 'react'
import { toPng } from 'html-to-image';
import { Progress } from "@/components/ui/progress"
import ConfettiExplosion from "react-confetti-explosion";
import { Loader } from 'lucide-react';
import { TbLoader3 } from "react-icons/tb";
import { useLoading } from '@/app/_context/LoadingContext';
import { UserPointsContext } from '@/app/_context/UserPointsContext';
import { useContext } from 'react';
import { FaLock } from 'react-icons/fa6';
import { useRouter } from 'next/navigation';

function Certificate({nameOfChapter,noOfChapter}) {
    const { triggerLoading, stopLoading } = useLoading();
    const { user } = useUser();
    const [isExploding, setIsExploding] = useState(false);
    const [isSendingEmail, setIsSendingEmail] = useState(false);
    const [emailStatus, setEmailStatus] = useState('');
    const ref = useRef(null)
    const { accountType, canDownloadCertificate, loading } = useContext(UserPointsContext) || {};
    const router = useRouter();
    
    const onButtonClick = useCallback(async () => {
      if (!ref.current) return
      const node = ref.current
      const exportWidth = 1600
      const exportHeight = 1080
      
      try {
        const dataUrl = await toPng(node, {
          cacheBust: true,
          width: exportWidth,
          height: exportHeight,
          style: {
            transform: `scale(${exportWidth / node.offsetWidth}, ${exportHeight / node.offsetHeight})`,
            transformOrigin: "top left",
            width: `${node.offsetWidth}px`,
            height: `${node.offsetHeight}px`,
          },
          pixelRatio: 2,
        });
        
        const base64Data = dataUrl.split(',')[1];
        
        triggerLoading();
        setIsSendingEmail(true);
        setEmailStatus('Sending email...');
        const response = await fetch('/api/send-certificate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            toEmail: user?.primaryEmailAddress?.emailAddress,
            userName: user?.fullName,
            courseName: nameOfChapter,
            certificateBase64: base64Data,
          }),
        });
        
        const result = await response.json();
        setIsSendingEmail(false);
        stopLoading();
        
        if (result.success) {

          setEmailStatus('Email sent successfully! Check your inbox.');
          // Clear status message after 5 seconds
          setTimeout(() => setEmailStatus(''), 5000);
        } else {

          setEmailStatus(`Error: ${result.error}. Please try again.`);
          // Show alert as fallback
          alert(`Failed to send certificate email: ${result.error}\nDetails: ${result.details || 'No additional details'}`);
        }
        
        const link = document.createElement("a")
        link.download = (user?.fullName || "certificate") + " certificate.jpg"
        link.href = dataUrl
        link.click()
      } catch (err) {

        setIsSendingEmail(false);
        stopLoading();
        setEmailStatus('Error occurred. Please try again.');
        alert(`Error: ${err.message}`);
      }
      setIsExploding(true);
    }, [ref, user, nameOfChapter])
    
    
  return (
    nameOfChapter&&<div className="mt-6 md:mt-0">
    <div className='relative w-full h-full'>
       <div className={`relative w-full h-full ${(!canDownloadCertificate && accountType === 'free') ? 'blur-sm select-none pointer-events-none' : ''}`} ref={ref}>
          <Image src={'/certificate.png'} alt='certificate' height={1000} width={1000} className='w-fit h-fit max-w-full'/>
          <div className='absolute top-0 h-full w-full pointer-events-none'>
            <h1 className='text-[#2b3952] text-[15px] font-lobster absolute' style={{top: '39%', left: '50%', transform: 'translate(-50%, -50%)'}}>{user?.fullName}</h1>
            <p className='text-[#2b3952] text-[9px] font-lobster absolute' style={{top: '55%', left: '50%', transform: 'translate(-50%, -50%)'}}>{nameOfChapter}</p>
            <p className='text-[#2b3952] text-[6px] absolute' style={{top: '73%', left: '22%', transform: 'translate(-50%, -50%)'}}>
              {new Date().toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              }).replace(/\b(\d)(st|nd|rd|th)?\b/, function(match, p1) {
                const day = parseInt(p1);
                const suffix = day % 10 === 1 && day !== 11 ? 'st' :
                              day % 10 === 2 && day !== 12 ? 'nd' :
                              day % 10 === 3 && day !== 13 ? 'rd' : 'th';
                return day + suffix;
              })}
            </p>
          </div>
       </div>
       {(!canDownloadCertificate && accountType === 'free') && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4">
            <div className="bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-2xl flex flex-col items-center border border-purple-100">
              <FaLock className="text-xl text-purple-600 drop-shadow-md mb-3" />
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text font-black text-xl tracking-wide uppercase drop-shadow-sm">PRO FEATURE</span>
              <p className="text-gray-500 text-xs font-medium mt-2 text-center">Upgrade to basic or business plan<br/>to unlock certificates</p>
            </div>
          </div>
       )}
    </div>

    <div className="mt-6">
  <div className="mb-10">
          
          </div>
          <div onClick={() => {
          setTimeout(() => setIsExploding(false), 2500);
        }}>
             {(!canDownloadCertificate && accountType === 'free') ? (
                <button onClick={() => router.push('/dashboard/buypoints')}
                disabled={loading}
                className="relative flex justify-center items-center gap-2 cursor-pointer 
                rounded-full px-4 py-2 mt-2
                shadow-sm hover:shadow-2xl w-full max-w-xs mx-auto
                bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold text-xl 
                hover:from-pink-500 hover:to-purple-500 duration-300 
                 transition-all opacity-90
                "
                > 
                  <FaLock className="text-sm" />
                  Download Certificate
                </button>
             ) : (
                <button onClick={onButtonClick }
                disabled={loading || isSendingEmail}
                className="relative flex justify-center items-center gap-2 cursor-pointer 
                rounded-full px-4 py-2 mt-2
                shadow-sm hover:shadow-2xl w-full max-w-xs mx-auto
                bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold text-xl 
                hover:from-purple-500 hover:to-pink-500 duration-300 
               transition-all
                "
                > 
                {isExploding && <ConfettiExplosion />}
                <div className={`flex items-center justify-center gap-2 ${isSendingEmail ? 'opacity-0' : 'opacity-100'}`}>
                  Download Certificate
                </div>
                {isSendingEmail && <TbLoader3 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin w-6 h-6" />}
                </button>
             )}
   
    </div>
        
          </div>
   

   
  
    </div>
  )
}

export default Certificate