"use client"
import Image from 'next/image'
import React, { useState } from 'react'
import { IoBookOutline } from "react-icons/io5";
import { CgLoadbarSound } from "react-icons/cg";
import { BiSolidCategoryAlt } from "react-icons/bi";
import { FiCalendar } from "react-icons/fi";

import DeleteCourse from './DeleteCourse';
import { db } from '../../../configs/db';
import { CourseListSchema } from '../../../configs/schema';
import { eq } from 'drizzle-orm';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLoading } from '../../_context/LoadingContext';

function CourseCard({ course, index, refreshData, displayUser = false, isPurchased = false }) {
  const { triggerLoading } = useLoading();
  const router = useRouter();
  const [popUp, setPopUp] = useState(false)

  const handleDelete = async () => {
    try {
      const resp = await db.delete(CourseListSchema).where(
        eq(CourseListSchema?.id, course?.id)).returning({ id: CourseListSchema?.id });
      if (resp) {
        refreshData()
      }
    } catch (error) {

    }
  }

  const getChapterCount = () => {
    const courseOutput = course?.courseOutput?.course;
    if (!courseOutput) return 0;

    return courseOutput.numberOfChapters || courseOutput.NoofChapters ||
      (courseOutput.chapters ? courseOutput.chapters.length : 0) || 0;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const handleCardClick = (e) => {
    e.preventDefault();
    triggerLoading();
    router.push('/course/' + course?.courseId);
  };

  return (
    <div
      className="flex flex-col h-full p-2 shadow-2xl hover:shadow-gray-600 hover:scale-101 rounded-lg mt-5 border border-gray-400 cursor-pointer transition-all relative overflow-hidden"
      style={{
        backgroundImage: 'url("/.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundBlendMode: "multiply"
      }}
      onClick={handleCardClick}
    >
      {displayUser && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-gradient-to-r from-pink-500 to-purple-600 border border-white/20 text-white px-3 py-1 rounded-full text-[10px] sm:text-xs font-black shadow-lg uppercase tracking-wider">
            {isPurchased ? 'PURCHASED' : (course?.price > 0 ? `${course.price} Pts` : 'FREE')}
          </span>
        </div>
      )}
      <Image
        src={course?.coverImage}
        width={500}
        height={500}
        alt=""
        className="w-full h-[150px] md:h-[200px] object-cover rounded-lg border"
      />
      <div className="flex flex-col flex-1 p-2">
        <h2 className="font-medium text-base md:text-lg flex items-center justify-between">
          {course?.courseOutput?.course?.name}
          {!displayUser && (
            <div onClick={(e) => e.stopPropagation()}>
              <DeleteCourse handleDelete={() => handleDelete()} className='cursor-pointer' />
            </div>
          )}
        </h2>

        <p className=" text-sm text-gray-600 flex items-center gap-2 mb-2">
          <BiSolidCategoryAlt />
          {course?.category}
        </p>
        <div className="flex items-center justify-between mt-auto pt-2">
          <h2 className="flex gap-2 items-center p-1 bg-purple-100 rounded-lg text-primary text-xs md:text-base">
            <IoBookOutline className="font-bold text-lg" />
            {getChapterCount()} Chapters
          </h2>
          <h2 className="flex gap-2 items-center p-1 bg-purple-100 rounded-lg text-primary text-xs md:text-base">
            <CgLoadbarSound className="font-bold text-2xl" />
            {course?.level}
          </h2>
        </div>
        {course?.createdAt && (
          <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
            <FiCalendar />
            <span>Created: {formatDate(course.createdAt)}</span>
          </div>
        )}
        {displayUser && <div className='flex items-center gap-2 justify-end mt-2'>

          <Image src={course?.userProfileImage} width={35} height={35} alt=''
            className='rounded-full'
          />
          <div>
            <h2 className='text-xs'>Created by :</h2>
            <h2 className='text-sm'>{course?.userName}</h2>
          </div>


        </div>}
        <div>

        </div>
      </div>

    </div>
  );
}

export default CourseCard