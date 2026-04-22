import React, { useEffect, useState } from 'react'
import { FaRegEdit } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { db } from '../../../../configs/db';
import { eq } from 'drizzle-orm';
import { CourseListSchema } from '../../../../configs/schema';
import { toast } from 'sonner';
function EditChapters({course,index,refreshData}) {
    const [showDialog, setShowDialog] = useState(false);
    const[name,setName]=useState()
    const[about,setAbout]=useState()
    const Chapters=course?.courseOutput?.course?.chapters
     useEffect(()=>{
setName(Chapters[index].name)
setAbout(Chapters[index].about)
     },[course])
    const UpdateHandaler=async()=>{
      course.courseOutput.course.chapters[index].name=name;
      course.courseOutput.course.chapters[index].about=about;
       
    
       await db
       .update(CourseListSchema)
       .set({ courseOutput: course.courseOutput })
       .where(eq(CourseListSchema.id, course.id));
       refreshData(true)
     setShowDialog(false);
     toast.success('✅ Chapter updated!', {
       description: 'Chapter name and description saved.',
       duration: 2500,
     });
    }

  return (
    <div>
      <button onClick={() => setShowDialog(true)}>
        <FaRegEdit className="hover:text-primary hover:shadow-2xl cursor-pointer" />
      </button>

      {showDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5 md:p-0">
          <div className=" p-8 rounded-lg shadow-2xl w-120 pb-10 "
           style={{
            backgroundImage: 'url("/white2.jpg")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundBlendMode: "multiply",
          }}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold mb-4 bg-gradient-to-b from-teal-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
                Edit Course Title & Description
              </h2>
              <button onClick={() => setShowDialog(false)}>
                <RxCross2 className="text-lg mb-5 hover:text-primary hover:animate-spin" />
              </button>
            </div>
            <div>
              <label className="text-lg font-semibold mb-5">Chapter Name</label>
              <input
                type="text"
                defaultValue={Chapters[index].name}
                onChange={(event) => setName(event?.target.value)}
                className="border border-gray-500 rounded-lg w-full shadow-xl hover:border-primary p-2 text-sm font-normal"
              />
              <label className="text-lg font-semibold mt-5 block mb-2">
                Chapter Description
              </label>
              <textarea
                defaultValue={Chapters[index].about}
                onChange={(event) => setAbout(event?.target.value)}
                className="border border-gray-500 w-full rounded-lg p-2 h-20 shadow-xl hover:border-primary text-sm font-normal"
              />
            </div>
            <div className="flex items-center justify-end mt-5">
              <button
               onClick={UpdateHandaler}
              className="p-2 text-white bg-primary rounded-md font-normal text-lg bg-h-14 bg-linear-65 from-purple-500 to-pink-500
              hover:from-pink-500 hover:to-purple-500 tralsition-all duration-300 hover:scale-105
              ">
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EditChapters
