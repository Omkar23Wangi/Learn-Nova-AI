"use client"
import Image from "next/image";
import React, { useEffect, useState, useContext } from "react";
import { HiOutlinePuzzlePiece } from "react-icons/hi2";
import EditCourse from "./EditCourse";
import { CldImage } from 'next-cloudinary';
import { db } from "../../../../configs/db";
import { CourseListSchema, CourseMembers } from "../../../../configs/schema";
import { eq } from "drizzle-orm";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { useLoading } from "../../../_context/LoadingContext";
import { toast } from "sonner";
import { TbLoader3 } from "react-icons/tb";
import { UserPointsContext } from "../../../_context/UserPointsContext";
import { useRouter } from "next/navigation";

function CourseBasicInfo({ course, refreshData, edit=true }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [ListOfCourse, setListOfCourse] = useState([])
  const { loading, triggerLoading } = useLoading();
  const { userPoints, setUserPoints } = useContext(UserPointsContext) || {};
  const [isMember, setIsMember] = useState(false);
  const [buying, setBuying] = useState(false);
  const router = useRouter();
  
  const { user } = useUser();

  const isOwner = course?.createdBy === user?.primaryEmailAddress?.emailAddress;

  useEffect(() => {
    if (user) {
      getUserCourse();
    }
    if (course) {
      setSelectedFile(course?.coverImage);
    }
  }, [course, user]);

  useEffect(() => {
    if (course?.courseId && user?.primaryEmailAddress?.emailAddress) {
      checkMembership();
    }
  }, [course, user]);

  const checkMembership = async () => {
    try {
      const email = user?.primaryEmailAddress?.emailAddress;
      if (!email) return;

      const members = await db.select().from(CourseMembers).where(eq(CourseMembers.courseId, course?.courseId));
      const membership = members.find(m => m.userEmail === email);

      if (membership) {
        // Check if membership is older than 30 days
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        
        if (new Date(membership.createdAt) > oneMonthAgo) {
          setIsMember(true);
        } else {
          setIsMember(false); // Expired
        }
      } else {
        setIsMember(false);
      }
    } catch(e) {

    }
  }

  const handleBuyCourse = async (e) => {
    e.preventDefault();
    if (!user) {
        toast.error('Please sign in to buy courses');
        return;
    }
    if (userPoints < (course?.price || 0)) {
        toast.error(`Insufficient points! You need ${course?.price} points.`);
        return;
    }
    setBuying(true);
    triggerLoading();
    try {
        const res = await fetch('/api/buy-course', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                courseId: course?.courseId,
                buyerEmail: user?.primaryEmailAddress?.emailAddress
            })
        });
        const data = await res.json();
        
        if (res.ok) {
            toast.success('Course purchased successfully!');
            setIsMember(true);
            if (setUserPoints && data.newBalance !== undefined) {
               setUserPoints(data.newBalance);
            }
            router.push('/course/' + course?.courseId + '/start');
        } else {
            toast.error(data.error || 'Failed to purchase');
            setBuying(false);
            // using stopLoading from context is tricky here if not exposed properly? 
            // the page will refresh or user can try again
        }
    } catch (e) {
        toast.error('Error completing transaction');
        setBuying(false);
    }
  }

  const getUserCourse = async () => {
    try {
      const userEmail = user?.primaryEmailAddress?.emailAddress;
      if (!userEmail) return;
      
      const result = await db.select().from(CourseListSchema).where(eq(CourseListSchema.createdBy, userEmail));
      setListOfCourse(result);
    } catch (error) {

    }
  }

  const onSelectImage = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
  
    setSelectedFile(URL.createObjectURL(file));
  
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "next_upload"); 
    formData.append("folder", "coverImage"); 
  
    try {
      const res = await fetch("https://api.cloudinary.com/v1_1/dgkinq01v/image/upload", {
        method: "POST",
        body: formData,
      });
  
      const data = await res.json();
  
      if (data.secure_url) {
        setSelectedFile(data.secure_url); 
        await db.update(CourseListSchema).set({
          coverImage:data.secure_url
        }).where(eq(CourseListSchema.id,course?.id));
        toast.success('🖼️ Cover image updated!', { duration: 2500 });
      } else {
        toast.error('Image upload failed. Please try again.');
      }
    } catch (error) {
      toast.error('Image upload failed. Please try again.');
    }
  };
  
  return (
    <div
      className="p-4 md:p-4 border rounded-xl shadow-xl mt-5 mx-auto lg:p-6 lg:mt-10 lg:rounded-3xl lg:shadow-2xl"
      style={{
        backgroundImage: 'url("/white4.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundBlendMode: "multiply"
      }}
    >
      <div className="flex flex-col justify-between md:flex-row gap-8 items-center lg:gap-16 lg:items-stretch">
        <div className="w-full flex flex-col gap-3 justify-center items-center order-1 md:order-2 lg:order-2 lg:w-1/2  lg:items-end">
          <label htmlFor="upload-image" className="cursor-pointer w-full ">
            <div className="w-full h-[180px] sm:h-[220px] md:h-50px] lg:w-[480px] lg:h-[280px] relative">
              {ListOfCourse?.length > 0 || !edit ? (
                <Image
                  src={selectedFile ? selectedFile : '/book.jpg'}
                  alt="book"
                  fill
                  className="object-cover rounded-xl border border-gray-500 shadow-xl"
                />
              ) : (
                <div className="w-full h-full flex flex-col md:flex-row gap-8 items-center lg:gap-16">
                   <div className="w-full md:w-1/2 flex flex-col gap-4">
                      <div className="h-10 w-3/4 skeleton-loader rounded-lg"></div>
                      <div className="h-6 w-1/2 skeleton-loader rounded-lg"></div>
                      <div className="h-20 w-full skeleton-loader rounded-lg"></div>
                   </div>
                   <div className="w-full md:w-1/2 h-full skeleton-loader rounded-xl shadow-xl"></div>
                </div>
              )}
            </div>
          </label>
          {edit && (
            <>
              <input type="file" id="upload-image" className="hidden" onChange={onSelectImage} accept="image/*" />
              <h2 className="flex text-xs text-gray-500 items-center text-center  lg:mr-60" >Add Cover Image</h2>
            </>
          )}
        </div>
        
        <div className="w-full md:w-1/2 order-2 md:order-1 flex flex-col gap-4 text-center md:text-left lg:order-1 lg:justify-center  ">
          <h2 className="font-bold text-2xl md:text-3xl flex  gap-3 md:gap-5 items-center justify-center  lg:text-4xl lg:gap-8">
            {course?.courseOutput?.course?.name}
            {edit && <EditCourse course={course} refreshData={() => refreshData(true)} className="text-lg" />}
          </h2>
          <h2 className="font-semibold text-base md:text-lg mt-2 flex gap-2 items-center text-primary justify-center md:justify-start lg:text-xl">
            <HiOutlinePuzzlePiece />
            {course?.category}
          </h2>
          <p className="text-sm  text-gray-700 mt-3 lg:text-lg">
            {course?.courseOutput?.course?.description}
          </p>
          
          {!edit && (
            <div className="w-full mt-2">
              {(isOwner || isMember || (course?.price || 0) === 0) ? (
                 <Link 
                    href={course?.courseId ? '/course/' + course?.courseId + '/start' : '#'}
                    className={(!course?.courseId || loading) ? "pointer-events-none" : ""} 
                    tabIndex={(!course?.courseId || loading) ? -1 : undefined}
                 >
                   <button 
                     onClick={(e) => {
                        if (!course?.courseId) { e.preventDefault(); return; }
                        triggerLoading();
                     }}
                     disabled={loading || !course?.courseId}
                     className={`relative flex justify-center items-center p-2 text-center w-full text-white rounded-md text-lg shadow-md duration-300 transition-all ${
                       (!course?.courseId || loading) 
                         ? 'bg-gray-400 cursor-not-allowed opacity-70' 
                         : 'bg-gradient-to-r from-purple-500 to-pink-500 cursor-pointer hover:from-pink-500 hover:to-purple-500 hover:scale-105'
                     }`}>
                     <span className={loading ? 'opacity-0' : 'opacity-100'}>
                       {(!course?.courseId) ? 'Loading Course...' : (course?.price === 0 && !isOwner && !isMember) ? "Start For Free" : "Let's Start Journey"}
                     </span>
                     {loading && <TbLoader3 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin w-6 h-6" />}
                   </button>
                 </Link>
              ) : (
                 <button 
                   onClick={handleBuyCourse}
                   disabled={buying || loading || !course?.courseId}
                   className={`relative flex justify-center items-center p-2 text-center w-full text-white rounded-md text-lg shadow-xl duration-300 transition-all ${
                     (buying || loading || !course?.courseId) 
                       ? 'bg-gray-400 cursor-not-allowed opacity-70' 
                       : 'bg-gradient-to-r from-pink-500 to-purple-600 cursor-pointer hover:from-purple-600 hover:to-pink-500 hover:scale-105 shadow-pink-500/40'
                   }`}>
                   <span className={(buying || loading) ? 'opacity-0' : 'opacity-100'}>
                     Unlock for {course?.price} Points
                   </span>
                   {(buying || loading) && <TbLoader3 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin w-6 h-6" />}
                 </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CourseBasicInfo;