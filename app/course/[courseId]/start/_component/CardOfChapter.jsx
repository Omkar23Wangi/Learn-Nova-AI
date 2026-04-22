"use client"
import React, { useState } from "react";
import { FaRegClock } from "react-icons/fa6";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
function CardOfChapter({ chapter, index }) {
  const[selected,setSelected]=useState(1)
 
  return (
    <div className="grid grid-cols-5 p-2  items-center border-b-2 px-2 gap-2"
    onClick={()=>setSelected(selected+1)}
    >
      <div>
        <h2 className="bg-primary h-7 w-7 text-white rounded-full text-center justify-center flex-none ">
          {index + 1}
        </h2>
      </div>

      <div className="col-span-4 items-center">
        <h2 className="font-medium flex items-center">{chapter.name}</h2>
      <h2 className="font-medium flex items-center gap-2 text-sm text-primary"> <FaRegClock />{chapter.duration}</h2>
     
      </div>
      
    </div>
  );
}

export default CardOfChapter;
