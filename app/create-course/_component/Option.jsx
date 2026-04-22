"use client";
import React, { useContext, useEffect, useState } from "react";
import { UserInputContext } from "../../_context/UserInputContext";
import * as SelectPrimitive from "@radix-ui/react-select";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { GrLanguage } from "react-icons/gr";
import { FaBookOpen, FaGraduationCap, FaVideo } from "react-icons/fa";
import { FiClock } from "react-icons/fi";
import { useUser } from "@clerk/nextjs";
import { db } from "@/configs/db";
import { UserSchema } from "@/configs/schema";
import { eq } from "drizzle-orm";
import { useRouter } from "next/navigation";
import { useLoading } from "@/app/_context/LoadingContext";

// PRO badge — gradient pill with lock icon
function ProBadge({ onClick }) {
  return (
    <span
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
      onPointerDown={(e) => e.stopPropagation()}
      className="flex items-center gap-1 cursor-pointer select-none bg-gradient-to-r from-pink-500 to-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm hover:scale-105 transition-transform whitespace-nowrap"
      title="Upgrade to Pro to unlock this option"
    >
      🔒 PRO
    </span>
  );
}

// Custom SelectItem: label left / PRO badge right
function SelectItemWithPro({ value, label, locked, onProClick, className = "" }) {
  return (
    <SelectPrimitive.Item
      value={value}
      disabled={locked}
      className={`group relative flex w-full items-center justify-between rounded-sm py-1.5 px-2 text-sm outline-none
        select-none transition-all duration-150
        data-[state=checked]:text-primary data-[state=checked]:font-semibold data-[state=checked]:bg-primary/5
        ${
          locked
            ? "cursor-default hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50"
            : "cursor-pointer hover:bg-primary/10"
        }
        ${className}`}
    >
      {/* Label: gray-500 (disabled look) by default, purple on hover */}
      <SelectPrimitive.ItemText
        className={`flex-1 transition-colors duration-150 ${
          locked
            ? "text-gray-500 group-hover:text-purple-600 group-hover:font-medium"
            : ""
        }`}
      >
        {label}
      </SelectPrimitive.ItemText>

      {/* PRO badge: always vivid, pointer-events override so it's clickable */}
      {locked && (
        <span
          className="ml-3 flex-shrink-0 pointer-events-auto"
          style={{ pointerEvents: "all" }}
        >
          <ProBadge onClick={onProClick} />
        </span>
      )}
    </SelectPrimitive.Item>
  );
}

function Option() {
  const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);
  const { user } = useUser();
  const router = useRouter();
  const { triggerLoading } = useLoading();
  const [accountType, setAccountType] = useState("free");

  useEffect(() => {
    if (user?.primaryEmailAddress?.emailAddress) {
      fetchAccountType(user.primaryEmailAddress.emailAddress);
    }
  }, [user]);

  const fetchAccountType = async (email) => {
    try {
      const result = await db
        .select({ accountType: UserSchema.accountType })
        .from(UserSchema)
        .where(eq(UserSchema.emailAddress, email));
      if (result?.[0]) {
        setAccountType(result[0].accountType || "free");
      }
    } catch (e) {

    }
  };

  const isFree = accountType === "free";

  const goToBuyPoints = () => {
    triggerLoading();
    router.push("/dashboard/buypoints");
  };

  const handleSelectChange = (key, value) => {
    setUserCourseInput((prev) => ({ ...prev, [key]: value }));
    const labels = {
      level: "🎓 Level",
      duration: "⏱️ Duration",
      language: "🌐 Language",
      DisplayVideo: "▶️ Video",
    };
    toast.success(`${labels[key] || key} set to "${value}"`, { duration: 2000 });
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setUserCourseInput((prev) => ({ ...prev, [name]: parseInt(value) }));
  };

  // Free restrictions:
  // - Difficulty: "Advance" is pro-only
  // - Duration: "3 Hour" is pro-only
  // - Language: only "English" (en) available
  // - Chapters: "5" and "6" are pro-only
  // - Video: "Yes" is pro-only

  const levels = ["Beginner", "Intermediate", "Advance"];
  const durations = ["1 Hour", "2 Hour", "3 Hour"];
  const chapters = ["1", "2", "3", "4", "5", "6"];
  const videos = ["Yes", "No"];

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "Hindi" },
    { code: "es", name: "Spanish" },
    { code: "fr", name: "French" },
    { code: "de", name: "German" },
    { code: "pt", name: "Portuguese" },
    { code: "ja", name: "Japanese" },
    { code: "ko", name: "Korean" },
    { code: "zh", name: "Chinese (Simplified)" },
  ];

  // Determine which options are locked for free users
  const isLevelLocked = (level) => isFree && level === "Advance";
  const isDurationLocked = (duration) => isFree && duration === "3 Hour";
  const isLanguageLocked = (lang) => isFree && lang.code !== "en";
  const isChapterLocked = (num) => isFree && (num === "5" || num === "6");
  const isVideoLocked = (video) => isFree && video === "Yes";

  return (
    <div className="px-4 md:px-10 lg:px-44 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10 mt-5">
      {/* Difficulty Level */}
      <div className="grid grid-cols-1 gap-2">
        <label className="text-base md:text-lg flex items-center gap-2">
          <FaGraduationCap className="text-primary" />
          Difficulty Level
        </label>
        <Select
          onValueChange={(v) => handleSelectChange("level", v)}
          defaultValue={userCourseInput?.level}
        >
          <SelectTrigger className="w-full border border-gray-300 rounded-lg p-3 mt-1 hover:border-primary transition-colors">
            <SelectValue placeholder="Select Level" />
          </SelectTrigger>
          <SelectContent className="bg-white border border-gray-200 shadow-lg">
            {levels.map((level) => (
              <SelectItemWithPro
                key={level}
                value={level}
                label={level}
                locked={isLevelLocked(level)}
                onProClick={goToBuyPoints}
              />
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Course Duration */}
      <div className="grid grid-cols-1 gap-2">
        <label className="text-base md:text-lg flex items-center gap-2">
          <FiClock className="text-primary" />
          Course Duration
        </label>
        <Select
          onValueChange={(v) => handleSelectChange("duration", v)}
          defaultValue={userCourseInput?.duration}
        >
          <SelectTrigger className="w-full border border-gray-300 rounded-lg p-3 mt-1 hover:border-primary transition-colors">
            <SelectValue placeholder="Select Duration" />
          </SelectTrigger>
          <SelectContent className="bg-white border border-gray-200 shadow-lg">
            {durations.map((duration) => (
              <SelectItemWithPro
                key={duration}
                value={duration}
                label={duration}
                locked={isDurationLocked(duration)}
                onProClick={goToBuyPoints}
              />
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Course Language */}
      <div className="grid grid-cols-1 gap-2">
        <label className="text-base md:text-lg flex items-center gap-2">
          <GrLanguage className="text-primary" />
          Course Language
        </label>
        <Select
          onValueChange={(v) => handleSelectChange("language", v)}
          defaultValue={userCourseInput?.language || "en"}
        >
          <SelectTrigger className="w-full border border-gray-300 rounded-lg p-3 mt-1 hover:border-primary transition-colors">
            <SelectValue placeholder="Select Language" />
          </SelectTrigger>
          <SelectContent className="bg-white border border-gray-200 shadow-lg max-h-[200px]">
            {languages.map((lang) => (
              <SelectItemWithPro
                key={lang.code}
                value={lang.code}
                label={lang.name}
                locked={isLanguageLocked(lang)}
                onProClick={goToBuyPoints}
              />
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Number of Chapters */}
      <div className="grid grid-cols-1 gap-2">
        <label className="text-base md:text-lg flex items-center gap-2">
          <FaBookOpen className="text-primary" />
          Number of Chapters
        </label>
        <Select
          onValueChange={(v) => handleSelectChange("NoOfChapters", parseInt(v))}
          defaultValue={userCourseInput?.NoOfChapters?.toString()}
        >
          <SelectTrigger className="w-full border border-gray-300 rounded-lg p-3 mt-1 hover:border-primary transition-colors">
            <SelectValue placeholder="Select Chapters" />
          </SelectTrigger>
          <SelectContent className="bg-white border border-gray-200 shadow-lg">
            {chapters.map((num) => (
              <SelectItemWithPro
                key={num}
                value={num}
                label={num}
                locked={isChapterLocked(num)}
                onProClick={goToBuyPoints}
              />
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Include Video */}
      <div className="grid grid-cols-1 gap-2">
        <label className="text-base md:text-lg flex items-center gap-2">
          <FaVideo className="text-primary" />
          Include Video
        </label>
        <Select
          onValueChange={(v) => handleSelectChange("DisplayVideo", v)}
          defaultValue={userCourseInput?.DisplayVideo}
        >
          <SelectTrigger className="w-full border border-gray-300 rounded-lg p-3 mt-1 hover:border-primary transition-colors">
            <SelectValue placeholder="Select Option" />
          </SelectTrigger>
          <SelectContent className="bg-white border border-gray-200 shadow-lg">
            {videos.map((video) => (
              <SelectItemWithPro
                key={video}
                value={video}
                label={video}
                locked={isVideoLocked(video)}
                onProClick={goToBuyPoints}
              />
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}

export default Option;