"use client";
import React, { useState, useEffect } from "react";
import Sidebar from "./_components/Sidebar";
import Hearder from "./_components/Hearder";
import { UserCourseListContext } from "../_context/UserCourseListContext";
import { UserPointsContext } from "../_context/UserPointsContext";
import { useUser } from "@clerk/nextjs";
import { db } from "../../configs/db";
import { UserSchema } from "../../configs/schema";
import { eq } from "drizzle-orm";

function Layout({ children }) {
  const [userCourseList, setUserCourseList] = useState([]);
  const [userPoints, setUserPoints] = useState(0);
  const [accountType, setAccountType] = useState('free');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      checkUserAndFetchPoints();
    }
  }, [user]);

  const checkUserAndFetchPoints = async () => {
    try {
      if (!user?.primaryEmailAddress?.emailAddress) return;
      
      const result = await db.select()
        .from(UserSchema)
        .where(eq(UserSchema.emailAddress, user?.primaryEmailAddress?.emailAddress));
      
      if (result?.length === 0) {
        const newUser = await db.insert(UserSchema).values({
          userName: user?.fullName || 'User',
          emailAddress: user?.primaryEmailAddress?.emailAddress,
          points: 200
        }).returning({ points: UserSchema.points });
        
        if (newUser && newUser[0]) {
          setUserPoints(newUser[0].points);
        }
      } else {
        let currentPoints = result[0].points;
        let finalAccountType = result[0].accountType || 'free';
        let subDate = result[0].subscriptiondate;
        
        if (subDate && finalAccountType !== 'free') {
           const subDateTime = new Date(subDate).getTime();
           const now = new Date().getTime();
           const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
           
           if (now - subDateTime > thirtyDaysMs) {
              finalAccountType = 'free';
              await db.update(UserSchema)
                .set({ accountType: 'free', subscriptiondate: null })
                .where(eq(UserSchema.emailAddress, user?.primaryEmailAddress?.emailAddress));
           }
        }
        
        setUserPoints(currentPoints);
        setAccountType(finalAccountType);
      }
    } catch (e) {

    }
  }

  return (
    <UserCourseListContext.Provider value={{ userCourseList, setUserCourseList }}>
      <UserPointsContext.Provider value={{ userPoints, setUserPoints, accountType, setAccountType }}>
        <div className="flex flex-col md:flex-row min-h-screen">
          <div className="hidden md:block w-[250px] fixed h-full bg-white z-[50] border-r">
            <Sidebar closeSidebar={() => {}} />
          </div>

          <div className="flex-1 md:ml-[250px] flex flex-col min-h-screen overflow-x-hidden">
            <Hearder toggleSidebar={() => setIsSidebarOpen(true)} />
            <div className="p-4 flex-1">
              {children}
            </div>
          </div>

          {isSidebarOpen && (
            <div 
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0,0,0,0.5)',
                zIndex: 10000
              }}
              onClick={() => setIsSidebarOpen(false)}
            >
              <div 
                style={{
                  width: '250px',
                  height: '100vh',
                  backgroundColor: 'white'
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <Sidebar closeSidebar={() => setIsSidebarOpen(false)} />
              </div>
            </div>
          )}
        </div>
      </UserPointsContext.Provider>
    </UserCourseListContext.Provider>
  );
}

export default Layout;