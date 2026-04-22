"use client"
import React, { useContext, useEffect, useState } from 'react'
import { db } from '../../../configs/db'
import { CourseListSchema } from '../../../configs/schema'
import { eq } from 'drizzle-orm'
import { useUser } from '@clerk/nextjs'
import CourseCard from './CourseCard'
import { UserCourseListContext } from '../../_context/UserCourseListContext'
import Image from 'next/image'
import { FiSearch } from 'react-icons/fi'
import { MdOutlineSort } from 'react-icons/md'

function UserCourseList() {
  const[ListOfCourse,setListOfCourse]=useState([])
  const{userCourseList,setUserCourseList}=useContext(UserCourseListContext)
  const[list ,setList]=useState(false)
  const[loading ,setLoading]=useState(true)
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const{user}=useUser()
  useEffect(()=>{
user&&getUserCourse()
  },[user])
  const getUserCourse=async()=>{
    try {
      setLoading(true);
      const result=await db.select().from(CourseListSchema).where(eq(CourseListSchema?.createdBy,user?.primaryEmailAddress?.emailAddress))
      
      const sortedResult = result.sort((a, b) => {
        const dateA = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const dateB = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return dateB - dateA;
      });
      
      setListOfCourse(sortedResult);
      setUserCourseList(sortedResult)
    } catch (error) {

    } finally {
      setLoading(false);
    }
  } 
  const num=ListOfCourse?.length==0
 
  const filteredAndSortedList = ListOfCourse.filter((course) => {
    const query = searchQuery.toLowerCase();
    const nameMatch = course?.courseOutput?.course?.name?.toLowerCase().includes(query);
    const categoryMatch = course?.category?.toLowerCase().includes(query);
    return nameMatch || categoryMatch;
  }).sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    if (sortBy === "oldest") {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }
    return 0;
  });

  return (
    <div>
      {loading ? (
        <div>
          <h2 className="font-bold text-2xl bg-gradient-to-b from-teal-500 via-purple-500 to-red-500 text-transparent bg-clip-text">
            My AI Courses
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mt-3'>
            {[1, 2, 3, 4, 5, 6].map((item, index) => (
              <div key={index} className='p-3 border border-gray-200 rounded-lg mt-5 shadow-sm'>
                <div className='w-full h-[150px] md:h-[200px] rounded-lg skeleton-loader'></div>
                <div className='h-6 rounded-md mt-4 w-3/4 skeleton-loader'></div>
                <div className='h-4 rounded-md mt-3 w-1/2 skeleton-loader'></div>
                <div className='flex justify-between mt-4'>
                  <div className='h-8 rounded-lg w-1/3 skeleton-loader'></div>
                  <div className='h-8 rounded-lg w-1/3 skeleton-loader'></div>
                </div>
                <div className='h-4 rounded-md mt-4 w-1/4 skeleton-loader'></div>
              </div>
            ))}
          </div>
        </div>
      ) : ListOfCourse?.length === 0 ? (
        <div
          
          className='w-full min-h-[300px] md:h-[400px] flex flex-col md:flex-row justify-center items-center p-6 md:p-0'
        >
          <h2 className='text-3xl font-semibold text-center animate-pulse transition-all duration-1000'>
            Create Your First
            <span className='bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text'> AI Course</span>
          </h2>
          <div className='mt-4 md:mt-0 md:ml-4'>
            <Image src={'/design.png'} alt='logo' width={100} height={100} />
          </div>
        </div>
      ) : (
        <div>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h2 className="font-bold text-2xl bg-gradient-to-b from-teal-500 via-purple-500 to-red-500 text-transparent bg-clip-text">
              My AI Courses
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <div className="relative w-full sm:w-72 lg:w-96 group">
                <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors text-lg" />
                <input 
                  type="text" 
                  placeholder="Search your courses..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50/50 border border-transparent rounded-full focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 transition-all outline-none shadow-sm text-sm font-medium placeholder:text-gray-400"
                />
              </div>

              <div className="relative w-full sm:w-auto group">
                <MdOutlineSort className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors pointer-events-none text-lg" />
                <select 
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full sm:w-48 pl-12 pr-10 py-3 bg-gray-50/50 border border-transparent rounded-full focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 transition-all outline-none shadow-sm text-sm appearance-none cursor-pointer font-semibold text-gray-700"
                >
                  <option value="newest">📅 Newest</option>
                  <option value="oldest">⌛ Oldest</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-focus-within:text-primary transition-colors">
                
                </div>
              </div>
            </div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mt-3'>
            {filteredAndSortedList?.map((course, index) => (
              <CourseCard course={course} key={index} refreshData={()=>getUserCourse()}/>
            ))}
          </div>
          {filteredAndSortedList.length === 0 && searchQuery && (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500">
              <p className="text-lg font-medium">No courses found matching "{searchQuery}"</p>
              <button 
                onClick={() => setSearchQuery("")}
                className="mt-2 text-primary font-semibold hover:underline"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default UserCourseList