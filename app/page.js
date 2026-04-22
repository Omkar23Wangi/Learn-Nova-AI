"use client"
import Image from "next/image";
import { useState } from "react";

import Hero from "./_components/Hero";
import Cursor from "./_components/Cursor";
import About from "./_components/About";
import Footer from "./_components/Footer";
import Name from "./_components/Name";
import AutoScrollCards from "./_components/AutoScrollCards";
import Header from "./_components/Header";

export default function Home() {
  return (
    <div className="relative bg-black">
      <div className="relative z-10">
        <Cursor/>
        <Hero />
        <About />
        <AutoScrollCards/>
        <Name/>
      
      </div>
    </div>
  );
}