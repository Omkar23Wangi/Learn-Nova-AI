"use client";
import React, { use, useEffect, useState, useRef } from "react";
import { db } from "../../../../configs/db";
import { ChapterListSchema, CourseListSchema, UserSchema } from "../../../../configs/schema";
import { and, eq } from "drizzle-orm";
import CardOfChapter from "./_component/CardOfChapter";
import ChapterContent from "./_component/ChapterContent";
import Certificate from "../../../_components/Certificate";
import CertificateMob from "../../../_components/CertificateMob";
import PublishCourse from "../../../_components/PublishCourse";
import Hearder from "@/app/dashboard/_components/Hearder";
import { useLoading } from "@/app/_context/LoadingContext";
import { useUser } from "@clerk/nextjs";
import { UserPointsContext } from "@/app/_context/UserPointsContext";

function CourseStart({ params }) {
  const { triggerLoading, stopLoading } = useLoading();
  const { user } = useUser();
  const { courseId } = use(params);
  const [courseList, setCourseList] = useState([]);
  const [accountType, setAccountType] = useState('free');
  const [courseIdState, setCourseIdState] = useState();
  const [selectedChapter, setSelectedChapter] = useState();
  const [chapterContent, setChapterContent] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [canDownloadCertificate, setCanDownloadCertificate] = useState(false);
  const [nameOfChapter, setNameOfChapter] = useState()
  const [noOfChapter, setNoOfChapter] = useState()
  const contentRef = useRef(null);

  useEffect(() => {
    GetCourse();
  }, []);

  const [generatedChapterIds, setGeneratedChapterIds] = useState(new Set());

  const GetCourse = async () => {
    const result = await db
      .select()
      .from(CourseListSchema)
      .where(eq(CourseListSchema?.courseId, courseId));
    setCourseList(result[0]);
  };

  // Pre-fetch all generated chapter IDs for this course
  const GetGeneratedChapterIds = async (cId) => {
    const result = await db
      .select({ chapterId: ChapterListSchema.chapterId })
      .from(ChapterListSchema)
      .where(eq(ChapterListSchema.courseId, cId));
    setGeneratedChapterIds(new Set(result.map(r => r.chapterId)));
  };

  // Check access using user data, ownership, and membership records
  useEffect(() => {
    if (user?.primaryEmailAddress?.emailAddress && courseList?.courseId) {
      const checkAccess = async () => {
        const userEmail = user.primaryEmailAddress.emailAddress;

        // Fetch raw account type
        const res = await db.select().from(UserSchema).where(eq(UserSchema.emailAddress, userEmail));
        let baseAccountType = (res.length > 0) ? (res[0].accountType || 'free') : 'free';

        // Ownership and membership checks
        const isOwner = courseList?.createdBy === userEmail;
        const { CourseMembers } = require('../../../../configs/schema');
        const mRes = await db.select().from(CourseMembers).where(
          and(
            eq(CourseMembers.courseId, courseList?.courseId),
            eq(CourseMembers.userEmail, userEmail)
          )
        );
        const isMember = mRes.length > 0;
        const isFreeCourse = (courseList?.price || 0) === 0;

        // REFINED LOGIC: 
        // 1. If user is owner: Locked for Free tier, Unlocked for Basic/Business
        // 2. If user is member (not owner): Unlocked (since they either paid or it's a free public course)
        let canDownloadCertificate = false;
        if (isOwner) {
          canDownloadCertificate = baseAccountType !== 'free';
        } else {
          canDownloadCertificate = isMember || isFreeCourse;
        }

        // Always pass the actual database account type and certificate access flag to components via context
        setAccountType(baseAccountType);
        setCanDownloadCertificate(canDownloadCertificate);
      };

      checkAccess();
    }
  }, [user, courseList]);

  // NEW: When courseList changes, select and load the first chapter
  useEffect(() => {
    const chapters = courseList?.courseOutput?.course?.chapters;
    if (Array.isArray(chapters) && chapters.length > 0 && courseList?.courseId) {
      // Pre-fetch all generated chapters from DB
      GetGeneratedChapterIds(courseList.courseId);
      setSelectedChapter(chapters[0]);
      GetSelectedChapter(0);
      // Use professional name for certificates if available, otherwise fall back to regular name
      setNameOfChapter(courseList?.courseOutput?.course?.professionalName || courseList?.courseOutput?.course?.name)
      setNoOfChapter(courseList?.courseOutput?.course?.numberOfChapters)
      setCourseIdState(courseList?.courseId)
    }
    // eslint-disable-next-line
  }, [courseList]);

  const GetSelectedChapter = async (chapterId) => {
    try {
      const result = await db
        .select()
        .from(ChapterListSchema)
        .where(
          and(
            eq(ChapterListSchema?.chapterId, chapterId),
            eq(ChapterListSchema?.courseId, courseList?.courseId)
          )
        );
      setChapterContent(result[0]);
    } finally {
      stopLoading();
    }
  };

  // When selectedChapter changes, scroll content to top
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = 0;

    }
  }, [selectedChapter]);

  return (
    <UserPointsContext.Provider value={{ accountType, canDownloadCertificate }}>
      {/* Removed header that was causing positioning issues */}
      <div className="md:ml-[20%] ">
        <Hearder toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
      </div>
      <div className="h-screen flex flex-col overflow-hidden  ">
        {/* Sidebar for Mobile */}
        <div
          className={`fixed left-0 z-60 w-64 bg-white transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out md:hidden overflow-y-auto scrollbar-none`}
          style={{ top: '0px', height: `100vh` }}
        >
          <div className="relative z-10 pb-1 mt-5">
            <h2 className="font-semibold px-2 py-4 text-center bg-white text-2xl bg-gradient-to-b from-teal-500 via-purple-500 to-red-500 text-transparent bg-clip-text">
              {courseList?.courseOutput?.course?.name}
            </h2>
            <div className="shadow-2xl mt-6 px-2"

            >
              {Array.isArray(courseList?.courseOutput?.course?.chapters) && courseList.courseOutput.course.chapters.length > 0 ? (
                courseList.courseOutput.course.chapters
                  .filter((_, index) => generatedChapterIds.size === 0 || generatedChapterIds.has(index))
                  .map((chapter, filteredIndex, arr) => {
                    const originalIndex = courseList.courseOutput.course.chapters.indexOf(chapter);
                    return (
                      <div
                        key={originalIndex}
                        className={` cursor-pointer   hover:bg-purple-200 hover:text-primary rounded-md ${selectedChapter?.name === chapter?.name && 'bg-purple-200 text-primary border border-primary'}`}
                        onClick={async () => { triggerLoading(); setSelectedChapter(chapter); await GetSelectedChapter(originalIndex); stopLoading(); setIsSidebarOpen(false); }}
                      >
                        <CardOfChapter chapter={chapter} index={originalIndex} />
                      </div>
                    );
                  })
              ) : (
                <p className="mt-5 font-semibold text-lg">Loading Chapters<span className="inline-flex ml-1">
                  <span className="animate-[dot1_1.5s_infinite] text-gray-200 text-2xl">.</span>
                  <span className="animate-[dot2_1.5s_infinite] text-gray-400 text-2xl">.</span>
                  <span className="animate-[dot3_1.5s_infinite] text-gray-600 text-2xl">.</span>
                  <span className="animate-[dot4_1.5s_infinite] text-black text-2xl">.</span>
                </span>
                  <style jsx>{`
        @keyframes dot1 {
          0%, 20% { opacity: 0; }
          30%, 100% { opacity: 1; }
        }
        @keyframes dot2 {
          0%, 40% { opacity: 0; }
          50%, 100% { opacity: 1; }
        }
        @keyframes dot3 {
          0%, 60% { opacity: 0; }
          70%, 100% { opacity: 1; }
        }
        @keyframes dot4 {
          0%, 80% { opacity: 0; }
          90%, 100% { opacity: 1; }
        }
      `}</style></p>
              )}
            </div>
          </div>

          <div className="mt-5 pb-32 mb-10 px-2 flex flex-col items-center space-y-6">
            <CertificateMob nameOfChapter={nameOfChapter} noOfChapter={noOfChapter} />
            <PublishCourse courseId={courseIdState} />
          </div>
        </div>

        {/* Sidebar for Desktop */}
        <div
          className="hidden md:block fixed w-[20%] border-r overflow-y-auto scrollbar-none"
          style={{ top: 0, height: `100vh` }}
        >
          <div className="relative z-10 pt-2 pb-1 px-3 ">
            <h2 className=" font-semibold p-5  md:text-3xl border-b-4 bg-gradient-to-b
             from-teal-500 via-purple-500 to-pink-500 text-transparent bg-clip-text text-center">
              {courseList?.courseOutput?.course?.name}
            </h2>

            <div className="rounded-xl overflow-hidden mt-4"

            >
              {Array.isArray(courseList?.courseOutput?.course?.chapters) && courseList.courseOutput.course.chapters.length > 0 ? (
                courseList.courseOutput.course.chapters
                  .filter((_, index) => generatedChapterIds.size === 0 || generatedChapterIds.has(index))
                  .map((chapter) => {
                    const originalIndex = courseList.courseOutput.course.chapters.indexOf(chapter);
                    return (
                      <div
                        key={originalIndex}
                        className={`cursor-pointer rounded-xl mt-1 hover:bg-purple-200 hover:text-primary px-2 py-1 transition-all ${selectedChapter?.name === chapter?.name && 'bg-purple-100 text-primary'}`}
                        onClick={async () => { triggerLoading(); setSelectedChapter(chapter); await GetSelectedChapter(originalIndex); stopLoading(); }}
                      >
                        <div className={`p-1 rounded-lg ${selectedChapter?.name === chapter?.name ? 'border-2 border-primary shadow-sm' : ''}`}>
                          <CardOfChapter chapter={chapter} index={originalIndex} />
                        </div>
                      </div>
                    );
                  })
              ) : (
                <div className="p-5 text-center font-semibold text-xl">Loading Chapters<span className="inline-flex ml-1">
                  <span className="animate-[dot1_1.5s_infinite] text-gray-200 text-5xl">.</span>
                  <span className="animate-[dot2_1.5s_infinite] text-gray-400 text-5xl">.</span>
                  <span className="animate-[dot3_1.5s_infinite] text-gray-600 text-5xl">.</span>
                  <span className="animate-[dot4_1.5s_infinite] text-black text-5xl">.</span>
                </span></div>
              )}
            </div>
          </div>

          <div className="px-4 py-8 mb-10 space-y-6">
            <div className="transform hover:scale-[1.02] transition-all">
              <Certificate nameOfChapter={nameOfChapter} noOfChapter={noOfChapter} />
            </div>
            <div className="flex justify-center">
              <PublishCourse courseId={courseIdState} />
            </div>
          </div>
        </div>

        {/* Main Content — only this scrolls */}
        <main
          ref={contentRef}
          className="flex-1 overflow-y-auto md:ml-[20%] px-4 mb-16 pb-32 md:pb-8 md:px-5 overflow-x-hidden"
          style={{ height: `100vh` }}
        >
          <ChapterContent
            chapter={selectedChapter}
            content={chapterContent}
            includeVideo={courseList?.includeVideo}
          />
        </main>

      </div>
    </UserPointsContext.Provider>
  );
}

export default CourseStart;
