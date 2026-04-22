"use client"
import React, { useState } from "react";
import { UserInputContext } from "../_context/UserInputContext";
import Hearder from "../dashboard/_components/Hearder";

function layout({ children }) {
  const [userCourseInput, setUserCourseInput] = useState({
    level: "Beginner",
    duration: "1 Hour",
    language: "en",
    NoOfChapters: 2,
    DisplayVideo: "No",
  })
  return (
    <div>
      <UserInputContext.Provider value={{userCourseInput,setUserCourseInput}}>
        <>
          <Hearder />
          {children}
        </>
      </UserInputContext.Provider>
    </div>
  );
}

export default layout;
