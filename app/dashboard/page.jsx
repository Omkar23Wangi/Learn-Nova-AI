"use client"
import { UserButton } from '@clerk/nextjs';
import React from 'react'
import Addcourse from './_components/Addcourse';
import UserCourseList from './_components/UserCourseList';

function page() {
  return( <div >
<Addcourse/>
<UserCourseList/>
  </div>
  
  
  )
}

export default page