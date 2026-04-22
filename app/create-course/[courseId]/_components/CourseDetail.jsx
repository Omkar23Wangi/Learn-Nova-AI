import React, { useEffect, useState } from 'react'
import { PiChartBarDuotone } from "react-icons/pi";
import { FaRegClock } from "react-icons/fa";
import { IoBookOutline } from "react-icons/io5";
import { IoMdPlayCircle } from "react-icons/io";
import { BsPlayCircle } from "react-icons/bs";
import { useUser } from '@clerk/nextjs';
import { db } from '../../../../configs/db';
import { CourseListSchema } from '../../../../configs/schema';
import { eq } from 'drizzle-orm';

function CourseDetail({course}) {
  const[ListOfCourse,setListOfCourse]=useState([])
  const{user}=useUser()
  
  useEffect(()=>{
    if (user) {
      getUserCourse()
    }
  },[user])
  
  const getUserCourse=async()=>{
    try {
      // Add safety check for user email
      const userEmail = user?.primaryEmailAddress?.emailAddress;
      if (!userEmail) {

        return;
      }
      

      const result=await db.select().from(CourseListSchema).where(eq(CourseListSchema.createdBy, userEmail))
      setListOfCourse(result);
    } catch (error) {

    }
  }
  

  return (
    <div className="p-4 md:p-10 border rounded-xl shadow-xl mt-5 w-full">
      {course?.courseOutput?.course ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          <div className='flex items-center gap-2'>
            <PiChartBarDuotone className='text-primary text-3xl md:text-5xl'/>
            <div>
              <h2 className='text-gray-600 text-xs md:text-sm'>Skill Level</h2>
              <h2 className='text-sm md:text-lg font-medium'>{course?.level}</h2>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <FaRegClock  className='text-primary text-3xl md:text-5xl'/>
            <div>
              <h2 className='text-gray-600 text-xs md:text-sm'>Duration</h2>
              <h2 className='text-sm md:text-lg font-medium'>{course?.courseOutput?.course?.totalDuration}</h2>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <IoBookOutline  className='text-primary text-3xl md:text-5xl'/>
            <div>
              <h2 className='text-gray-600 text-xs md:text-sm'>Chapters</h2>
              <h2 className='text-sm md:text-lg font-medium'>
                {course?.courseOutput?.course?.numberOfChapters || course?.courseOutput?.course?.NoofChapters || 0}
              </h2>
            </div>
          </div>
          <div className='flex items-center gap-2'>
            <BsPlayCircle   className='text-primary text-3xl md:text-5xl'/>
            <div>
              <h2 className='text-gray-600 text-xs md:text-sm'>Video</h2>
              <h2 className='text-sm md:text-lg font-medium'>{course?.includeVideo}</h2>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
          {[1, 2, 3, 4].map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div className="h-12 w-12 skeleton-loader rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-3 w-1/2 skeleton-loader rounded-md"></div>
                <div className="h-4 w-3/4 skeleton-loader rounded-md"></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CourseDetail