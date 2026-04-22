"use client"
import { useUser } from '@clerk/nextjs';
import React, { use, useEffect, useState } from 'react'
import { db } from '../../../../configs/db';
import { CourseListSchema } from '../../../../configs/schema';
import { and, eq } from 'drizzle-orm';
import { useRouter } from 'next/navigation';
import CourseBasicInfo from '../_components/CourseBasicInfo';
import { FaRegCopy } from "react-icons/fa6";
import Image from 'next/image';
import { IoIosCopy } from "react-icons/io";
import { toast } from 'sonner';

function page({ params }) {
  const { courseId } = use(params);
  const { user } = useUser();
  const [course, setCourse] = useState([]);
  const [loadingBox, setLoadingBox] = useState(false);
  const router=useRouter();
  const [hostName, setHostName] = useState('');

  useEffect(() => {
    // Dynamically determine the host
    if (typeof window !== 'undefined') {
      setHostName(window.location.origin);
    } else {
      // Fallback to environment variable if window is not available
      setHostName(process.env.NEXT_PUBLIC_HOST_NAME || 'http://localhost:3000');
    }
  }, []);

  useEffect(() => {
    courseId && GetCourse();
  }, [courseId, user]);

  const GetCourse = async () => {
    const result = await db
      .select()
      .from(CourseListSchema)
      .where(
        and(
          eq(CourseListSchema.courseId, courseId),
          eq(
            CourseListSchema?.createdBy,
            user?.primaryEmailAddress?.emailAddress
          )
        )
      );

    setCourse(result[0]);
  };
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(
      hostName + "/course/" + course?.courseId+"/start"
    );
    setCopied(true);
    toast.success('🔗 Link copied!', { description: 'Share it with your students.', duration: 2500 });
    setTimeout(() => setCopied(false), 3000); 
  };

  return (
    <div className="min-h-screen px-4 md:px-10 lg:px-20 xl:px-44 py-10"
   
    >
      {/* Success Header */}
      <div className="text-center mb-8 md:mb-12">
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-teal-500 via-purple-500 to-pink-500 flex items-center justify-center ">
              <svg className="w-10 h-10 md:w-12 md:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </div>
        <h1 className="font-bold text-2xl md:text-4xl lg:text-5xl mb-3 bg-gradient-to-b from-teal-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
          🎉 Congratulations!
        </h1>
        <p className="text-gray-600 text-sm md:text-base lg:text-lg max-w-2xl mx-auto">
          Your course has been successfully created and is ready to be shared with the world.
        </p>
      </div>

      {/* Course Info Card */}
      <div className="mb-8">
        <CourseBasicInfo course={course} refreshData={() => {}} edit={false}/>
      </div>

      {/* Share Section */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border-2 border-gray-200 rounded-2xl shadow-xl p-6 md:p-8 lg:p-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-teal-500 via-purple-500 to-pink-500 rounded-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </div>
            <div>
              <h2 className="font-bold text-xl md:text-2xl text-gray-800">Share Your Course</h2>
              <p className="text-gray-500 text-sm md:text-base">Copy the link below and share with your students</p>
            </div>
          </div>

          {/* URL Copy Box */}
          <div className="relative">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-4 md:p-5 bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-300 rounded-xl">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-1 font-medium">Course URL</p>
                <p className="text-sm md:text-base text-gray-700 font-mono break-all">
                  {hostName}/course/{course?.courseId}/start
                </p>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-pink-500 hover:to-purple-500 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <IoIosCopy className="text-xl" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <FaRegCopy className="text-lg" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => router.push(`/course/${course?.courseId}/start`)}
              className="flex-1 cursor-pointer px-6 py-4 bg-gradient-to-r from-teal-500 via-purple-500 to-pink-500 hover:from-pink-500 hover:to-teal-500 text-white font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl text-base md:text-lg"
            >
              Preview Course
            </button>
            <button
              onClick={() => router.push('/dashboard')}
              className="flex-1 px-6 py-4 bg-white border-2 border-gray-300 hover:border-purple-500 text-gray-700 hover:text-purple-500 font-bold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg text-base md:text-lg"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="max-w-4xl mx-auto mt-8 md:mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-xl border border-teal-200">
            <div className="text-3xl mb-3">📚</div>
            <h3 className="font-bold text-gray-800 mb-2">Share Knowledge</h3>
            <p className="text-sm text-gray-600">Distribute your course link to students worldwide</p>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
            <div className="text-3xl mb-3">🎯</div>
            <h3 className="font-bold text-gray-800 mb-2">Track Progress</h3>
            <p className="text-sm text-gray-600">Monitor learner engagement from your dashboard</p>
          </div>
          <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-xl border border-pink-200">
            <div className="text-3xl mb-3">✨</div>
            <h3 className="font-bold text-gray-800 mb-2">Keep Improving</h3>
            <p className="text-sm text-gray-600">Update and enhance your course anytime</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page
