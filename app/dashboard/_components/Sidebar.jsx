"use client";
import Image from "next/image";
import React, { useContext, useState, useEffect } from "react";
import { HiOutlineHome } from "react-icons/hi";
import { ImStack } from "react-icons/im";
import { AiOutlineLogout } from "react-icons/ai";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Progress } from "@/components/ui/progress";
import { UserCourseListContext } from "../../_context/UserCourseListContext";
import { UserPointsContext } from "../../_context/UserPointsContext";
import { useClerk } from "@clerk/nextjs";
import { useLoading } from "../../_context/LoadingContext";
import { GrRobot } from "react-icons/gr";
import { MdOutlineContactSupport } from "react-icons/md";
import { HiViewGrid } from "react-icons/hi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { FaCoins } from "react-icons/fa";

function Sidebar({ closeSidebar }) {
  const [mounted, setMounted] = useState(false);
  const { userCourseList, setUserCourseList } = useContext(
    UserCourseListContext
  );
  const { userPoints, accountType } = useContext(UserPointsContext);
  const path = usePathname();
  const { triggerLoading } = useLoading();

  const { signOut } = useClerk();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    signOut({ redirectUrl: "/" });
  };

  const handleNavigation = () => {
    triggerLoading();
    if (closeSidebar) {
      closeSidebar();
    }
  };

  if (!mounted) {
    return (
      <div
        style={{
          height: '100%',
          width: '100%',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
          borderRight: '2px solid #e5e7eb',
          backgroundImage: 'url("/astro1.png")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundBlendMode: "multiply",
  
        }}
      >
        <div style={{ height: '50px', width: '250px', borderRadius: '0 0 0.5rem 0.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
        
        <div style={{ color: '#6b7280', padding: '1.25rem', marginTop: '1.25rem' }}>
          <div style={{ display: 'flex', marginTop: '0.25rem', gap: '0.5rem', padding: '0.5rem', borderRadius: '0.5rem' }}>
            <div style={{ width: '1.5rem', height: '1.5rem', borderRadius: '9999px', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
            <div style={{ height: '1rem', width: '4rem', borderRadius: '0.25rem', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
          </div>
          <div style={{ display: 'flex', marginTop: '0.25rem', gap: '0.5rem', padding: '0.5rem', borderRadius: '0.5rem' }}>
            <div style={{ width: '1.5rem', height: '1.5rem', borderRadius: '9999px', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
            <div style={{ height: '1rem', width: '4rem', borderRadius: '0.25rem', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
          </div>
          <div style={{ display: 'flex', marginTop: '0.25rem', gap: '0.5rem', padding: '0.5rem', borderRadius: '0.5rem' }}>
            <div style={{ width: '1.5rem', height: '1.5rem', borderRadius: '9999px', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
            <div style={{ height: '1rem', width: '4rem', borderRadius: '0.25rem', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
          </div>
          <div style={{ display: 'flex', marginTop: '0.25rem', gap: '0.5rem', padding: '0.5rem', borderRadius: '0.5rem' }}>
            <div style={{ width: '1.5rem', height: '1.5rem', borderRadius: '9999px', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
            <div style={{ height: '1rem', width: '4rem', borderRadius: '0.25rem', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
          </div>
          <div style={{ display: 'flex', marginTop: '0.25rem', gap: '0.5rem', padding: '0.5rem', borderRadius: '0.5rem' }}>
            <div style={{ width: '1.5rem', height: '1.5rem', borderRadius: '9999px', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
            <div style={{ height: '1rem', width: '4rem', borderRadius: '0.25rem', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
          </div>
          <div style={{ display: 'flex', marginTop: '0.25rem', gap: '0.5rem', padding: '0.5rem', borderRadius: '0.5rem' }}>
            <div style={{ width: '1.5rem', height: '1.5rem', borderRadius: '9999px', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
            <div style={{ height: '1rem', width: '4rem', borderRadius: '0.25rem', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
          </div>
        </div>
        <div style={{ position: 'static', padding: '1.25rem', marginTop: '2.5rem' }}>
          <div style={{ height: '1rem', width: '12rem', borderRadius: '0.25rem', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
          <div style={{ height: '1rem', width: '8rem', borderRadius: '0.25rem', backgroundColor: '#e5e7eb', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite', marginTop: '0.5rem' }}></div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        borderRight: '2px solid #e5e7eb',
        backgroundImage: 'url("/astro1.png")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundBlendMode: "multiply",
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        boxSizing: 'border-box'
      }}
    >
      <div style={{ flexShrink: 0 }}>
        <Image
          src={"/future.jpeg"}
          alt=""
          width={500}
          height={500}
          style={{ borderRadius: '0 0 0.5rem 0.5rem', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', width: '100%', height: 'auto' }}
        />
      </div>

      <div style={{ color: '#6b7280', padding: '1.25rem', marginTop: '1.25rem', flexGrow: 1, overflowY: 'auto' }}>
        {[
          { icon: HiOutlineHome, label: "Home", href: "/dashboard" },
          { icon: HiViewGrid, label: "Explore", href: "/dashboard/explore" },
          { icon: GrRobot, label: "Ask Nova", href: "/dashboard/chatbot" },
          { icon: ImStack, label: "About Us", href: "/dashboard/aboutus" },
          { icon: MdOutlineContactSupport, label: "Contact Us", href: "/dashboard/contactus" },
        ].map((item, index) => (
          <Link key={index} href={item.href} onClick={handleNavigation} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div
              className={`flex items-center gap-2 p-2 mt-1 rounded-lg cursor-pointer transition-all duration-200 
                ${path === item.href 
                  ? "bg-white/40 text-[#875bf9] border border-gray-400 shadow-sm" 
                  : "hover:bg-white/60 hover:text-[#875bf9] text-gray-500"}`}
            >
              <item.icon style={{ fontSize: '1.5rem' }} />
              <h4 style={{ margin: 0 }}>{item.label}</h4>
            </div>
          </Link>
        ))}

        <div className="flex items-center gap-2 p-2 mt-1 rounded-lg cursor-pointer transition-all duration-200 hover:bg-white/60 hover:text-[#875bf9] text-gray-500">
          <AiOutlineLogout style={{ fontSize: '1.5rem' }} />
          <Dialog>
            <DialogTrigger asChild>
              <button style={{ cursor: 'pointer', background: 'none', border: 'none', color: 'inherit', fontFamily: 'inherit', fontSize: 'inherit', display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', textAlign: 'left' }}>
                Sign out
              </button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-white rounded-3xl p-0 overflow-hidden border-none shadow-2xl">
              <div className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 w-full" />
              <div className="p-8">
                <DialogHeader className="mb-6">
                  <DialogTitle className="text-2xl font-bold text-gray-900 leading-tight">
                    Sign Out Confirmation
                  </DialogTitle>
                  <DialogDescription className="text-gray-500 text-base mt-2">
                    Are you sure you want to sign out? You'll need to sign back in to access your courses and credits.
                  </DialogDescription>
                </DialogHeader>
                
                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <button
                    onClick={handleLogout}
                    className="flex-1 cursor-pointer rounded-xl px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold text-sm shadow-lg hover:shadow-pink-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 outline-none"
                  >
                    Logout Now
                  </button>
                  <DialogClose asChild>
                    <button className="flex-1 cursor-pointer rounded-xl px-6 py-3 bg-gray-100 text-gray-700 font-bold text-sm hover:bg-gray-200 active:scale-[0.98] transition-all duration-300 outline-none">
                      Cancel
                    </button>
                  </DialogClose>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
      <div className="px-3">
        <Link href="/dashboard/buypoints" onClick={handleNavigation}>
          <div className={`group relative flex items-center justify-between gap-2 p-3 mt-2 rounded-xl cursor-pointer transition-all duration-300 ${
            accountType === 'business' ? 'bg-gradient-to-br from-gray-900 to-slate-900 border border-gray-800 shadow-xl hover:shadow-2xl text-white' :
            accountType === 'basic' ? 'bg-gradient-to-r from-purple-500 to-pink-500 border border-purple-400 shadow-md hover:shadow-purple-500/40 text-white' :
            'bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 hover:bg-white hover:shadow-lg hover:border-purple-500/50'
          }`}>
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full shadow-md z-10 ${accountType === 'business' ? 'bg-white/10 text-white border border-white/10' : accountType !== 'free' ? 'bg-white/20 text-white border border-white/30' : 'bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-purple-500/30'}`}>
                <FaCoins strokeWidth={2} className="w-5 h-5" />
              </div>
              <div className="flex flex-col z-10">
                <h2 className={`text-[10px] font-bold uppercase tracking-widest ${accountType === 'business' ? 'text-gray-400' : accountType !== 'free' ? 'text-white/80' : 'text-gray-500'}`}>Credits</h2>
                <h2 className={`text-xl font-black leading-none ${accountType !== 'free' ? 'text-white' : 'bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text'}`}>
                  {userPoints}
                </h2>
              </div>
            </div>
            <div className={`text-[10px] px-3 py-1 rounded-full font-bold ml-2 z-10 ${accountType === 'business' ? 'bg-pink-500/10 text-pink-400 border border-pink-500/20' : accountType !== 'free' ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
              Get More
            </div>
            
            <div className="absolute left-full ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-[100]">
              <div className="bg-gray-900 text-white text-xs font-medium py-2 px-3 rounded-lg whitespace-nowrap shadow-2xl">
                Buy more points to generate more courses
                <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-2 h-2 bg-gray-900 transform rotate-45"></div>
              </div>
            </div>
          </div>
        </Link>
      </div>
      <div style={{ flexShrink: 0, padding: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem', color: '#9ca3af' }}>
          Build Brilliant, <span style={{ color: '#7b808aff' }}>Personalized Courses</span> <span style={{ color: '#4b5563' }}>Powered by Learnova AI</span>
        </h2>
      </div>
    </div>
  );
}

export default Sidebar;