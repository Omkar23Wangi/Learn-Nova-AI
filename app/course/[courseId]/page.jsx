"use client"
import React, { use, useEffect, useState } from 'react'
import { db } from '../../../configs/db'
import { CourseListSchema } from '../../../configs/schema'
import { eq } from 'drizzle-orm'
import CourseBasicInfo from '../../create-course/[courseId]/_components/CourseBasicInfo'
import Hearder from '../../dashboard/_components/Hearder'
import CourseDetail from '../../create-course/[courseId]/_components/CourseDetail'
import ChapterList from '../../create-course/[courseId]/_components/ChapterList'
import { useLoading } from '../../_context/LoadingContext'

function Course({params}) {
    const { courseId } = use(params);
    const[course,setCourse]=useState();
    const { stopLoading } = useLoading();
    
    useEffect(()=>{
        courseId&&GetCourse()
    },[courseId])
    
    const GetCourse=async()=>{
        try {
            const result=await db.select().from(CourseListSchema).where(eq(CourseListSchema?.courseId,courseId))
            setCourse(result[0])
        } finally {
            stopLoading();
        }
    }
    
  return (
    <div >
        <Hearder className='fixed'/>
        <div className='px-5 md:px-44 pt-5 pb-10'>
        {course ? (
            <>
                <CourseBasicInfo course={course} edit={false}/>
                <CourseDetail course={course}/>
                <ChapterList course={course} edit={false}/>
            </>
        ) : (
            <div className="mt-10 flex flex-col gap-10">
                {/* CourseBasicInfo Skeleton */}
                <div className="p-4 md:p-6 border rounded-xl shadow-xl mx-auto w-full lg:rounded-3xl lg:shadow-2xl">
                    <div className="flex flex-col md:flex-row gap-8 items-center lg:gap-16">
                        <div className="w-full md:w-1/2 flex flex-col gap-4">
                            <div className="h-10 w-3/4 skeleton-loader rounded-lg"></div>
                            <div className="h-6 w-1/2 skeleton-loader rounded-lg"></div>
                            <div className="h-20 w-full skeleton-loader rounded-lg"></div>
                            <div className="h-12 w-full skeleton-loader rounded-lg"></div>
                        </div>
                        <div className="w-full md:w-1/2 h-[180px] sm:h-[220px] lg:h-[280px] skeleton-loader rounded-xl"></div>
                    </div>
                </div>

                {/* CourseDetail Skeleton */}
                <div className="p-4 md:p-10 border rounded-xl shadow-xl w-full">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="flex items-center gap-2">
                                <div className="h-12 w-12 skeleton-loader rounded-lg"></div>
                                <div className="flex-1 space-y-2">
                                    <div className="h-3 w-1/2 skeleton-loader rounded-md"></div>
                                    <div className="h-4 w-3/4 skeleton-loader rounded-md"></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ChapterList Skeleton */}
                <div className="p-5 border rounded-xl shadow-xl w-full">
                    <div className="h-8 w-40 skeleton-loader rounded-lg mb-6"></div>
                    <div className="space-y-4">
                        {[1, 2, 3].map((item) => (
                            <div key={item} className="p-5 border rounded-xl flex items-center justify-between">
                                <div className="flex items-center gap-5 flex-1">
                                    <div className="h-10 w-10 skeleton-loader rounded-full"></div>
                                    <div className="flex-1 space-y-2">
                                        <div className="h-5 w-1/3 skeleton-loader rounded-md"></div>
                                        <div className="h-3 w-1/2 skeleton-loader rounded-md"></div>
                                    </div>
                                </div>
                                <div className="h-6 w-6 skeleton-loader rounded-full"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  )
}

export default Course
