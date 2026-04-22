import React, { useEffect, useState, useContext } from 'react'
import { db } from '../../configs/db';
import { CourseListSchema } from '../../configs/schema';
import { eq } from 'drizzle-orm';
import { RxRocket } from "react-icons/rx";
import { FaLock } from "react-icons/fa";
import { useUser } from '@clerk/nextjs';
import { useLoading } from '@/app/_context/LoadingContext';
import { TbLoader3 } from 'react-icons/tb';
import { UserPointsContext } from '@/app/_context/UserPointsContext';
import PublishDialog from './PublishDialog';

function PublishCourse({courseId}) {
  const { triggerLoading, stopLoading } = useLoading();
  const { user } = useUser();
  const [course, setCourse] = useState(null);
  const { accountType } = useContext(UserPointsContext) || {};
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState(0);
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    GetCourse();
  }, [courseId]);

  const GetCourse = async () => {
    const result = await db
      .select()
      .from(CourseListSchema)
      .where(eq(CourseListSchema.courseId, courseId));

    setCourse(result[0]);
  };

  const getChapterCount = () => {
    const courseOutput = course?.courseOutput?.course;
    if (!courseOutput) return 0;
    return courseOutput.numberOfChapters || courseOutput.NoofChapters || 
           (courseOutput.chapters ? courseOutput.chapters.length : 0) || 0;
  };

  const handlePublishConfirm = async () => {
    setIsPublishing(true);
    triggerLoading();
    const newStatus = !course.Globalpublish;

    try {
      if (!newStatus) {
        await db
          .update(CourseListSchema)
          .set({ Globalpublish: false })
          .where(eq(CourseListSchema.courseId, courseId));
        setCourse((prev) => ({ ...prev, Globalpublish: false }));
        stopLoading();
        setIsPublishing(false);
        return;
      }

      await db
        .update(CourseListSchema)
        .set({ Globalpublish: true, price: selectedPrice })
        .where(eq(CourseListSchema.courseId, courseId));

      setCourse((prev) => ({ ...prev, Globalpublish: true, price: selectedPrice }));
      setOpenDialog(false);
    } catch (error) {

    } finally {
      stopLoading();
      setIsPublishing(false);
    }
  };

  const openPublishDialog = () => {
    if (course.Globalpublish) {
      handlePublishConfirm();
    } else {
      setSelectedPrice(0);
      setOpenDialog(true);
    }
  };

  if (!course) return <p className="p-6 flex items-center justify-center "><TbLoader3 className='animate-spin'/></p>;

  const authUser = course?.createdBy === user?.primaryEmailAddress?.emailAddress;
  
  const isBusiness = accountType === 'business';

  const chapterCount = getChapterCount();
  const maxPoints = chapterCount * 10;
  const pointOptions = [];
  for (let i = 0; i <= maxPoints; i += 10) {
    pointOptions.push(i);
  }

  return authUser && (
    <div className="flex flex-col items-center justify-center w-full">
      <button
        onClick={!isBusiness ? () => window.location.href='/dashboard/buypoints' : openPublishDialog}
        disabled={isPublishing}
        className={`flex items-center justify-center cursor-pointer gap-2
        rounded-full px-5 py-2
        shadow-sm hover:shadow-2xl 
        bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold text-sm sm:text-base
        hover:from-pink-500 hover:to-violet-500 duration-300 
        hover:scale-105 transition-all ${isPublishing ? 'opacity-70 cursor-not-allowed' : ''} ${!isBusiness ? 'opacity-90' : ''}`}
      >
        {isPublishing ? (
          <TbLoader3 className="animate-spin text-lg" />
        ) : (
          !isBusiness ? <FaLock className="text-xs" /> : (course.Globalpublish ? "" : <RxRocket />)
        )}
        {isPublishing ? "Processing..." : (!isBusiness ? "Publish Course" : (course.Globalpublish ? "Published" : "Publish Course"))}
      </button>

      <PublishDialog 
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onConfirm={handlePublishConfirm}
        selectedPrice={selectedPrice}
        setSelectedPrice={setSelectedPrice}
        pointOptions={pointOptions}
        chapterCount={chapterCount}
      />
    </div>
  );
}

export default PublishCourse;
