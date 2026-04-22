"use client"

import Link from 'next/link';
import React, { useContext, useState } from 'react'
import { UserCourseListContext } from '../../_context/UserCourseListContext';
import ConfettiExplosion from "react-confetti-explosion";
import { FaWandMagicSparkles } from "react-icons/fa6";
import Image from 'next/image';
import { Loader2 } from "lucide-react";
import { useLoading } from "../../_context/LoadingContext";
import { TbLoader3 } from 'react-icons/tb';
import { UserPointsContext } from '../../_context/UserPointsContext';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

function Addcourse() {
  const { userCourseList, setUserCourseList } = useContext(UserCourseListContext);
  const { userPoints } = useContext(UserPointsContext);
  const [loading, setLoading] = useState(false);
  const { triggerLoading } = useLoading();
  const router = useRouter();

  const handleCreateCourse = () => {
    if (userPoints < 100) {
      toast.error("You need at least 100 points to create a course.");
      return;
    }
    setLoading(true);
    triggerLoading();
    router.push('/create-course');
  };

  const isDisabled = loading || userPoints < 100;

  return (
    <>
      <div className='hidden md:flex items-center justify-between '>
        <div>
          <h2 className=" text-xl font-semibold mb-5   ">
            Create new course with AI , Share With Friends
          </h2>
        </div>
        <div className="group relative">
          <button
            onClick={handleCreateCourse}
            disabled={isDisabled}
            className={`relative flex justify-center items-center 
      rounded-full px-4 sm:px-5 py-1.5 sm:py-2 w-50 mb-5
      shadow-sm transition-all duration-300 gap-2
      ${isDisabled 
        ? 'bg-gray-300 cursor-not-allowed text-gray-500 shadow-none' 
        : 'bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold shadow-sm hover:shadow-2xl hover:from-purple-500 hover:to-pink-500 hover:scale-105 active:scale-95'
      }`}
          >
            <span className={`relative flex items-center justify-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'}`}>
              <span className={`inline-block w-0 overflow-hidden ${!isDisabled && 'group-hover:w-5'} transition-all duration-300 ml-2`}>
                <Image src={'/magic.gif'} alt='logo' width={30} height={30} />
              </span>
              Create AI Course
            </span>
            {loading && <TbLoader3 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin w-5 h-5" />}
          </button>

          <div className="absolute bottom-[110%]  mb-3 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-[100]">
            <div className="bg-gray-900/90 backdrop-blur-md text-white text-[11px] font-medium py-2 px-4 rounded-2xl whitespace-nowrap shadow-2xl border border-white/20">
              {isDisabled && userPoints < 100 
                ? "Not enough points" 
                : "deducte 100 points"}
            </div>
          </div>
        </div>
      </div>

      <div className='md:hidden flex flex-col items-center justify-between '>
        <div>
          <h2 className="sm:flex sm:items-center sm:justify-center text-sm font-semibold mb-5  md:text-xl ">
            Create new course with AI , Share With Friends
          </h2>
        </div>
        <div className="group relative w-50">
          <button
            onClick={handleCreateCourse}
            disabled={isDisabled}
            className={`relative flex items-center justify-center 
            rounded-full px-4 sm:px-5 py-1.5 sm:py-2 w-full mb-5 
            transition-all duration-300
            ${isDisabled 
              ? 'bg-gray-300 cursor-not-allowed text-gray-500 shadow-none ' 
              : 'bg-gradient-to-r from-pink-500 to-purple-500  text-white font-semibold shadow-sm hover:shadow-2xl hover:from-purple-500 hover:to-pink-500 hover:scale-105 '
            }`}
          >
            <div className={`flex items-center justify-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'}`}>
              Create AI course
            </div>
            {loading && <TbLoader3 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin w-5 h-5" />}
          </button>

          {/* Mobile Tooltip */}
          <div className="absolute bottom-[110%] right-0 left-auto mb-2 invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none z-[100]">
            <div className="bg-gray-900/90 backdrop-blur-md text-white text-[10px] font-medium py-1.5 px-3 rounded-xl whitespace-nowrap shadow-2xl border border-white/20">
              {isDisabled && userPoints < 100 
                ? "Not enough points" 
                : "100 points required"}
            </div>
            <div className="w-2 h-2 bg-gray-900/90 rotate-45 absolute -bottom-1 right-10 border-r border-b border-white/20"></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Addcourse
