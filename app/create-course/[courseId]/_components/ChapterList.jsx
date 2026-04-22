import React, { useEffect, useState } from 'react'
import { FaRegClock } from "react-icons/fa6";
import { IoBookOutline } from "react-icons/io5";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { IoChevronDownOutline, IoChevronUpOutline } from "react-icons/io5";
import EditChapters from './EditChapters';
import { useUser } from '@clerk/nextjs';
import { db } from '../../../../configs/db';
import { CourseListSchema } from '../../../../configs/schema';
import { eq } from 'drizzle-orm';

function ChapterList({course, chapterContent, refreshData, edit=true}) {
  const [ListOfCourse, setListOfCourse] = useState([]);
  const [expandedChapter, setExpandedChapter] = useState(null);
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      getUserCourse();
    }
  }, [user]);

  const getUserCourse = async () => {
    try {
      // Add safety check for user email
      const userEmail = user?.primaryEmailAddress?.emailAddress;
      if (!userEmail) {

        return;
      }
      

      const result = await db.select()
        .from(CourseListSchema)
        .where(eq(CourseListSchema.createdBy, userEmail));
      setListOfCourse(result);
    } catch (error) {

    }
  };

  const toggleChapter = (index) => {
    setExpandedChapter(expandedChapter === index ? null : index);
  };

  const getChapterContent = (chapterId) => {
    return chapterContent?.find(content => content.chapterId === chapterId)?.content || [];
  };

  return (
    <div className="mt-5 mb-10 pb-20">
      <h2 className="text-xl font-bold flex gap-2 items-center p-5 hover:text-primary">
        <IoBookOutline className='font-bold text-3xl'/>Chapters
      </h2>
      <div className="mt-2"
      style={{
        backgroundImage: 'url("/tea.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundBlendMode: "multiply"
      }}
      >
        {ListOfCourse?.length > 0 ? course?.courseOutput?.course?.chapters?.map((chapter, index) => (
          <div key={index} className="p-2 lg:p-5 border-1 rounded-xl shadow-xl mt-1">
            <div 
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleChapter(index)}
            >
              <div className="flex items-center gap-5">
                <h2 className="bg-primary text-white rounded-full flex items-center justify-center h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 aspect-square shrink-0">
                  {index + 1}
                </h2>
                <div>
                  <h2 className="font-medium text-lg flex gap-5 items-center">
                    {chapter?.name}
                    {edit && <EditChapters course={course} chapter={chapter} index={index} refreshData={() => refreshData(true)}/>}
                  </h2>
                  <p className="text-sm text-gray-600">{chapter?.about}</p>
                  <p className="flex gap-2 text-primary items-center justify-start">
                    <FaRegClock />
                    {chapter?.duration}
                  </p>
                </div>
              </div>
             
            </div>

            {/* Topics Section */}
            {expandedChapter === index && (
              <div className="mt-4 ml-12 border-l-2 border-primary pl-4">
                {(() => {
                  try {
                    const content = getChapterContent(index);
                    if (!Array.isArray(content)) {
                      return (
                        <div className="mb-4 p-3 bg-red-100 rounded-md">
                          <p className="text-red-700">Error: Invalid content format for this chapter.</p>
                        </div>
                      );
                    }
                    
                    if (content.length === 0) {
                      return (
                        <p className="text-gray-500 italic">No topics available yet. Click "Let's Start Journey" to generate content.</p>
                      );
                    }
                    
                    return content.map((topic, topicIndex) => {
                      // Validate each topic
                      if (!topic || typeof topic !== 'object') {
                        return (
                          <div key={topicIndex} className="mb-4 p-3 bg-red-100 rounded-md">
                            <p className="text-red-700">Error: Invalid topic format.</p>
                          </div>
                        );
                      }
                      
                      return (
                        <div key={topicIndex} className="mb-4">
                          <h3 className="font-medium text-primary">{topic.title || "Untitled Topic"}</h3>
                          <p className="text-sm text-gray-600 mt-1">{topic.explanation || "No explanation available."}</p>
                          {topic.code && (
                            <pre className="bg-gray-100 p-2 rounded-md mt-2 text-sm overflow-x-auto">
                              {topic.code.replace(/<\/?precode>/g, '') || "No code example available."}
                            </pre>
                          )}
                        </div>
                      );
                    });
                  } catch (error) {

                    return (
                      <div className="mb-4 p-3 bg-red-100 rounded-md">
                        <p className="text-red-700">Error: Failed to load chapter content. {error.message}</p>
                      </div>
                    );
                  }
                })()}
              </div>
            )}
          </div>
        )) : [1, 2, 3].map((item, index) => (
          <div key={index} className='p-5 border rounded-xl flex items-center justify-between mt-4'>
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
  );
}

export default ChapterList;