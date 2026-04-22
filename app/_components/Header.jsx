"use client"
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';import { Loader2 } from 'lucide-react';
import { useLoading } from '../_context/LoadingContext';
import { TbLoader3 } from 'react-icons/tb';

function Header() {
  const [loading, setLoading] = useState(false);
  const { triggerLoading } = useLoading();

  return (
    <header className="pt-6 md:pt-10">
    <div className="flex justify-between items-center px-5 md:px-8">
    
      <Link href={"/"}>
        <div className="flex items-center">
          <Image
            src={"/dark.png"}
            height={20}
            width={180}
            alt="LearNova logo"
            className="w-auto h-auto max-w-[150px] sm:max-w-[180px] md:max-w-[230px]"
          />
        </div>
      </Link>

 

      <Link href={"/dashboard"}>
        <button
          onClick={() => { setLoading(true); triggerLoading(); }}
          disabled={loading}
          className="relative cursor-pointer inline-block 
        rounded-full px-4 sm:px-5 py-1.5 sm:py-2 
        shadow-sm hover:shadow-2xl 
        bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold text-sm sm:text-base
        hover:from-purple-500 hover:to-pink-500 duration-300 
        hover:scale-105 transition-all text-center
        "
        >
          <div className={`flex items-center justify-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'}`}>
            Get Started
          </div>
          {loading && <TbLoader3 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin w-5 h-5" />}
        </button>
      </Link>
    </div>
  </header>
  );
}

export default Header;