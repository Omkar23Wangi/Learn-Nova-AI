"use client";
import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { CourseListSchema } from "../../../../configs/schema";
import { eq } from "drizzle-orm";
import { db } from "../../../../configs/db";
import { toast } from "sonner";

function EditCourse({ course,refreshData }) {
  const [showDialog, setShowDialog] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    setName(course?.courseOutput?.course?.name || "");
    setDescription(course?.courseOutput?.course?.description || "");
  }, [course]);

  const UpdateHandaler = async () => {
    course.courseOutput.course.name = name;
    course.courseOutput.course.description = description;

    await db
      .update(CourseListSchema)
      .set({ courseOutput: course.courseOutput })
      .where(eq(CourseListSchema.id, course.id));
      refreshData(true);
    setShowDialog(false);
    toast.success('✅ Course updated!', {
      description: 'Title and description saved successfully.',
      duration: 2500,
    });
  };

  return (
    <div>
      <button onClick={() => setShowDialog(true)}>
        <FaRegEdit className="hover:text-primary hover:shadow-2xl cursor-pointer"/>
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
              <h2 className="text-2xl font-semibold mb-4 bg-gradient-to-b from-teal-500 via-purple-500 to-red-500 text-transparent bg-clip-text ">
                Edit Course Title & Description
              </h2>
              <button onClick={() => setShowDialog(false)}>
                <RxCross2 className="text-lg mb-5 hover:text-primary cursor-pointer hover:animate-spin hover:scale-105" />
              </button>
            </div>
            <div>
              <label className="text-lg font-semibold">Course Name</label>
              <input
                type="text"
                className="border border-gray-500 rounded-lg w-full shadow-xl hover:border-primary p-2 text-sm font-normal"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <label className="text-lg font-semibold mt-5 block">Course Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border border-gray-500 w-full rounded-lg p-2 h-20 shadow-xl hover:border-primary text-sm font-normal"
              />
            </div>
            <div className="flex items-center justify-end mt-5">
              <button
                className="p-2 text-white bg-primary rounded-md font-normal text-lg bg-h-14 bg-linear-65 from-purple-500 to-pink-500
                hover:from-pink-500 hover:to-purple-500 hover:scale-105 transition-all
                "
                onClick={UpdateHandaler}
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default EditCourse;
