"use client";

import dynamic from 'next/dynamic';
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { Loader2 } from "lucide-react";
import { useLoading } from "../_context/LoadingContext";
import { TbLoader3 } from "react-icons/tb";

const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center w-full h-full  animate-pulse">
      <div className="flex flex-col items-center gap-3">
        <Loader2 className="w-8 h-8 text-purple-500 animate-spin opacity-50" />
      </div>
    </div>
  ),
});

function Hero() {
  const [showSpline, setShowSpline] = useState(false);
  const { loading, triggerLoading } = useLoading();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSpline(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="relative w-full min-h-screen md:h-screen overflow-hidden pb-10 md:pb-0">
        <header className="top-0 bg-transparent pt-4 md:pt-10">
          <div className="flex justify-between items-center px-4 md:px-12">
            <Link href={"/"}>
              <div className="flex items-center">
                <Image
                  src={"/logo2.png"}
                  height={20}
                  width={180}
                  alt="LearNova logo"
                  className="w-auto h-auto max-w-[150px] sm:max-w-[180px] md:max-w-[300px]"
                />
              </div>
            </Link>

            <Link href={"/dashboard"}>
              <button
                onClick={() => { triggerLoading(); }}
                disabled={loading}
                className="relative flex items-center justify-center 
                rounded-full px-4 sm:px-5 py-1.5 sm:py-2 
                shadow-sm hover:shadow-2xl 
                bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold text-sm sm:text-base
                hover:from-purple-500 hover:to-pink-500 duration-300 
                hover:scale-105 transition-all text-center"
              >
                <div className={`flex items-center justify-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'}`}>
                  Get Started
                </div>
                {loading && <TbLoader3 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin w-5 h-5" />}
              </button>
            </Link>
          </div>
        </header>

        <img
          className="absolute ml-[60%] w-fit h-fit object-cover -z-10"
          src="/gradient.png"
          alt="gradient background"
        />
        <div
          className="h-0 w-[30rem] md:w-[40rem] absolute
          ml-[60%] shadow-[0_0_700px_60px_#974bc8] md:shadow-[0_0_900px_80px_#974bc8] -z-10 -rotate-[50deg]"
        ></div>

        <div className="relative z-10 h-full grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-12 lg:px-20 mt-2 md:mt-0">
          <div className="md:pr-8 text-center mt-8 md:mt-0 md:text-left">
            <h1 className="text-5xl sm:text-5xl md:text-6xl font-bold text-primary">
              LearNova AI
            </h1>
            <strong className="text-white text-xl sm:text-2xl md:text-3xl mt-1 block">
              Effortless Course Creation Powered By AI.
            </strong>
            <p className="mt-4 text-sm sm:text-base md:text-xl text-pretty bg-gradient-to-t from-[#26e7c1] to-pink-500 text-transparent bg-clip-text">
              Create complete, customized courses in seconds with the power of AI.
              Whether you're an educator, trainer, or content creator, generate
              your syllabus, modules, and assessments effortlessly.
            </p>

            <div className="mt-6 md:mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href={"/dashboard"}>
                <button
                  onClick={() => { triggerLoading(); }}
                  disabled={loading}
                  className="relative inline-block sm:w-auto shadow-lg w-full py-2 md:py-3 mt-2 rounded-xl px-8 md:px-16 cursor-pointer
                  bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold text-base md:text-lg
                  hover:from-purple-500 hover:to-pink-500 duration-300
                  hover:scale-105 transition-all text-center"
                >
                  <div className={`flex items-center justify-center gap-2 ${loading ? 'opacity-0' : 'opacity-100'}`}>
                    Get Started
                  </div>
                  {loading && <TbLoader3 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin w-6 h-6" />}
                </button>
              </Link>
            </div>
          </div>

          <div className="hidden md:block relative h-full right-[-10%]">
            <div className="absolute inset-0 mb-24 w-[100%]">
              {showSpline ? (
                <Spline
                  className="w-[200%] h-full"
                  scene="https://prod.spline.design/LGgFPaL4fW0ihRLG/scene.splinecode"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-purple-500 animate-spin opacity-50" />
                </div>
              )}
            </div>
          </div>

          {/* Mobile Spline */}
          <div className="md:hidden w-full flex justify-center overflow-visible mt-2">
            <div className="relative w-full h-[450px] sm:h-[500px] flex justify-center scale-110">
              {showSpline ? (
                <Spline
                  className="w-full h-full"
                  scene="https://prod.spline.design/LGgFPaL4fW0ihRLG/scene.splinecode"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Loader2 className="w-6 h-6 text-purple-500 animate-spin opacity-30" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
