import React, { useContext } from "react";
import { UserInputContext } from "../../_context/UserInputContext";

function TopicDescription() {
  const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);

  const handleInputChange = (fieldname, value) => {
    setUserCourseInput((prev) => ({ ...prev, [fieldname]: value }));
  };

  return (
    <div className="px-4 md:px-10 lg:px-44 items-center justify-center mt-5 text-center">
      <div>
        <h2 className="text-base md:text-lg">
          💡 Write the topic for which you want to generate a course (e.g. Python Course, Yoga, etc):
        </h2>
        <input
          type="text"
          className="bg-gray-100 border border-black rounded-lg p-2 mt-2 w-full md:w-[60%] hover:border-primary cursor-pointer shadow-xl"
          placeholder="Enter Your topic"
          defaultValue={userCourseInput?.topic}
          onChange={(e) => handleInputChange("topic", e.target.value)}
        />
      </div>
      <div className="mt-7">
        <h2 className="text-base md:text-lg">
          🙋🏻‍♀️ Tell us more about your course, what you want to include in it
        </h2>
        <textarea
          placeholder="About your course"
          className="bg-gray-100 border border-black mt-2 rounded-lg p-2 w-full md:w-[60%] hover:border-primary cursor-pointer shadow-xl"
          defaultValue={userCourseInput?.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
        ></textarea>
      </div>
    </div>
  );
}

export default TopicDescription;
