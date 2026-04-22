"use client";
import React, { useEffect, useState } from "react";
import { db } from "../../../configs/db";
import { CourseListSchema } from "../../../configs/schema";
import CourseCard from "../_components/CourseCard";
import { GrLinkPrevious, GrLinkNext } from "react-icons/gr";
import { FiSearch } from "react-icons/fi";
import { MdOutlineSort } from "react-icons/md";
import { eq, and } from "drizzle-orm";
import { useLoading } from "../../_context/LoadingContext";
import { useUser } from "@clerk/nextjs";
import { CourseMembers } from "../../../configs/schema";

function page() {
  const[courseList,setCourseList]=useState([])
  const[userMemberships, setUserMemberships] = useState([]);
  const[pageIndex,setPageIndex]=useState(0)
  const[searchQuery, setSearchQuery] = useState("");
  const[sortBy, setSortBy] = useState("date");
  const { user } = useUser();
  const { stopLoading } = useLoading();

  useEffect(()=>{
    if (user) {
      GetCourse();
      GetUserMemberships();
    }
  },[pageIndex, user])

  const GetUserMemberships = async () => {
    try {
      const email = user?.primaryEmailAddress?.emailAddress;
      if (!email) return;

      const result = await db.select().from(CourseMembers).where(eq(CourseMembers.userEmail, email));
      
      // Filter out memberships older than 30 days
      const oneMonthAgo = new Date();
      oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
      
      const validMemberships = result.filter(m => new Date(m.createdAt) > oneMonthAgo);
      setUserMemberships(validMemberships.map(m => m.courseId));
    } catch (error) {

    }
  };

  const GetCourse = async () => {
    try {
        const result=await db.select().from(CourseListSchema).where(eq(CourseListSchema.Globalpublish,true));
        setCourseList(result);
    } finally {
        stopLoading();
    }
  };

  // Logic for filtering and sorting
  const filteredAndSortedList = courseList.filter((course) => {
    const query = searchQuery.toLowerCase();
    const nameMatch = course?.courseOutput?.course?.name?.toLowerCase().includes(query);
    const categoryMatch = course?.category?.toLowerCase().includes(query);
    const levelMatch = course?.level?.toLowerCase().includes(query);
    return nameMatch || categoryMatch || levelMatch;
  }).sort((a, b) => {
    if (sortBy === "date") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    if (sortBy === "free") {
      return (a.price || 0) - (b.price || 0);
    }
    if (sortBy === "paid") {
      return (b.price || 0) - (a.price || 0);
    }
    if (sortBy === "purchased") {
      const aPurchased = userMemberships.includes(a.courseId);
      const bPurchased = userMemberships.includes(b.courseId);
      if (aPurchased && !bPurchased) return -1;
      if (!aPurchased && bPurchased) return 1;
      return 0;
    }
    return 0;
  });
  return (
    <div className="p-4 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="md:text-4xl font-black text-3xl bg-gradient-to-r from-pink-400  to-purple-500 text-transparent bg-clip-text tracking-tight">
            Explore More Courses
          </h2>
          <p className="text-gray-500 font-medium mt-1">Discover amazing courses built with AI by our community</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          {/* Search Bar */}
          <div className="relative w-full sm:w-72 lg:w-96 group">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors text-lg" />
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gray-50/50 border border-transparent rounded-full focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 transition-all outline-none shadow-sm text-sm font-medium placeholder:text-gray-400"
            />
          </div>

          {/* Sort Dropdown */}
          <div className="relative w-full sm:w-auto group">
            <MdOutlineSort className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors pointer-events-none text-lg" />
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full sm:w-48 pl-12 pr-10 py-3 bg-gray-50/50 border border-transparent rounded-full focus:bg-white focus:ring-4 focus:ring-primary/5 focus:border-primary/20 transition-all outline-none shadow-sm text-sm appearance-none cursor-pointer font-semibold text-gray-700"
            >
              <option value="date">📅 Newest</option>
              <option value="free">🎁 Free</option>
              <option value="paid">💎 Premium</option>
              <option value="purchased">✅ Purchased</option>
            </select>
           
          </div>
        </div>
      </div>

      {courseList.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-4">
          {filteredAndSortedList?.map((course, index) => (
            <div key={course.id || index} className="hover:scale-105 transition-transform duration-300">
              <CourseCard 
                course={course} 
                displayUser={true} 
                isPurchased={userMemberships.includes(course?.courseId)} 
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
          {[1, 2, 4, 5, 1, 1].map((item, index) => (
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
      )}
      
    </div>
  );
}

export default page;