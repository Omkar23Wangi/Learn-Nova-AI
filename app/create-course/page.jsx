"use client";
import React, { useContext, useEffect, useState } from "react";
import { HiMiniSquares2X2 } from "react-icons/hi2";
import { IoBulb } from "react-icons/io5";
import { MdOutlineLibraryAdd } from "react-icons/md";
import { GrLinkPrevious } from "react-icons/gr";
import { GrLinkNext } from "react-icons/gr";
import Category from "./_component/Category";
import TopicDescription from "./_component/TopicDescription";
import Option from "./_component/Option";
import { UserInputContext } from "../_context/UserInputContext";
import { GenerateCourseLayout_AI } from "../../configs/AiModel";

import Image from "next/image";
import LoadingDialog from "./_component/LoadingDialog";
import { db } from "../../configs/db";
import { CourseListSchema } from "../../configs/schema";
import uuid4 from "uuid4";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FiAlertTriangle, FiCheckCircle } from "react-icons/fi";

function Page() {
  const [activeIndex, setActiveIdex] = useState(1);
  const [loadingBox, setLoadingBox] = useState(false)
  const [progress, setProgress] = useState(10);
  const { userCourseInput, setUserCourseInput } = useContext(UserInputContext);
  const { user } = useUser()
  const router = useRouter();
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  useEffect(() => {

  }, [userCourseInput]);

  const checkStatus = () => {
    if (userCourseInput?.length == 0) {
      return true;
    }
    if (activeIndex == 2 && (userCourseInput?.topic?.length == 0 || userCourseInput?.topic?.length == undefined)) {
      return true;
    }
    else if (activeIndex == 2 && (userCourseInput?.description?.length == 0 || userCourseInput?.description?.length == undefined)) {
      return true;
    }
    else if (activeIndex == 3 && (userCourseInput?.level == undefined || userCourseInput?.duration == undefined || userCourseInput?.DisplayVideo == undefined || userCourseInput?.NoOfChapters == undefined)) {
      return true
    }
    return false;

  };

  const GenerateCourseLayout = async () => {
    // Validate user input before proceeding
    if (!userCourseInput || !userCourseInput?.topic || !userCourseInput?.category) {
      setErrorMessage('Please fill in all required fields before generating a course.');
      setShowErrorDialog(true);
      setTimeout(() => {
        setShowErrorDialog(false);
      }, 3000);
      return;
    }

    setLoadingBox(true)
    setProgress(10)
    try {
      // Step 1: Initialize (10-25%)
      setProgress(15)
      const BASIC_PROMPT = 'Generate a course tutorial with the following details. IMPORTANT: Use EXACT field names as specified. Return ONLY valid JSON with no markdown or extra text.\nFields required: course.name, course.description, course.category, course.topic, course.level, course.totalDuration, course.numberOfChapters, course.language, course.chapters\nEach chapter should have: name, about, duration\n\nCRITICAL RULES:\n1. For course.description: Write your OWN professional, concise 2-sentence description of the course based on the topic and goal. DO NOT copy or echo the user notes. It should summarize what learners will gain.\n2. Generate chapter names and descriptions in the language specified by course.language field. If language is "hi" (Hindi), generate content in Hindi. Keep the JSON field names in English but translate the VALUES to the specified language.\n3. DO NOT include any markdown code blocks (like ```json) or any explanation text. The output must be a single parseable JSON object.\n\nExample format:\n{\n  "course": {\n    "name": "Course Name",\n    "description": "A professional AI-written 2-sentence course summary.",\n    "category": "Category",\n    "topic": "Topic",\n    "level": "Level",\n    "totalDuration": "Duration",\n    "numberOfChapters": 5,\n    "language": "en",\n    "chapters": [\n      {\n        "name": "Chapter Name (in specified language)",\n        "about": "Chapter description (in specified language)",\n        "duration": "Chapter duration"\n      }\n    ]\n  }\n}\nActual request:'
      const USER_PROMPT = 'Category: ' + userCourseInput?.category + ', Topic: ' + userCourseInput?.topic + ', User Notes (context only - do NOT use as description): ' + userCourseInput?.description + ',Level:' + userCourseInput?.level + ', Duration:' + userCourseInput?.duration + ', Number of Chapters:' + userCourseInput?.NoOfChapters + ', Language:' + (userCourseInput?.language || 'en')
      const FINAL_PROMPT = BASIC_PROMPT + USER_PROMPT;
      setProgress(25)

      // Step 2: Generate AI response (25-70%)
      const result = await GenerateCourseLayout_AI(USER_PROMPT)
      setProgress(70)

      if (result && result.response && result.response.text()) {
        // Step 3: Clean and parse the JSON response
        let cleanedResponse = result.response.text();

        // Log the raw response for debugging


        // More thorough cleaning of the response
        // Remove markdown code block formatting if present
        cleanedResponse = cleanedResponse.replace(/```json/g, '').replace(/```/g, '').trim();

        // Extract JSON if there's additional text before or after
        const jsonStart = cleanedResponse.indexOf('{');
        const jsonEnd = cleanedResponse.lastIndexOf('}') + 1;
        if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
          cleanedResponse = cleanedResponse.substring(jsonStart, jsonEnd);
        }

        // Try to parse the JSON
        let parsedResponse;
        try {
          parsedResponse = JSON.parse(cleanedResponse);
        } catch (parseError) {


          // Try multiple cleaning approaches
          try {
            // Approach 1: Fix common JSON issues
            let fixedResponse = cleanedResponse
              .replace(/\\n/g, "\\n")
              .replace(/\\'/g, "\\'")
              .replace(/\\"/g, '\\"')
              .replace(/\\&/g, "\\&")
              .replace(/\\r/g, "\\r")
              .replace(/\\t/g, "\\t")
              .replace(/\\b/g, "\\b")
              .replace(/\\f/g, "\\f");

            parsedResponse = JSON.parse(fixedResponse);
          } catch (secondParseError) {
            try {
              // Approach 2: Extract JSON using regex pattern matching
              const jsonRegex = /\{[\s\S]*\}/;
              const match = cleanedResponse.match(jsonRegex);
              if (match && match[0]) {
                // More thorough cleaning of the extracted JSON
                let extractedJson = match[0]
                  .replace(/\n/g, '')
                  .replace(/\r/g, '')
                  .replace(/\t/g, '')
                  .replace(/,\s*([\]}])/g, '$1')
                  .trim();

                parsedResponse = JSON.parse(extractedJson);
              } else {
                throw new Error("Could not extract valid JSON from response");
              }
            } catch (thirdParseError) {
              try {
                // Approach 3: Use our enhanced robust JSON parsing
                parsedResponse = robustCourseJsonParse(cleanedResponse);
              } catch (fourthParseError) {

                // As a fallback, create a simple course structure
                parsedResponse = {
                  course: {
                    name: userCourseInput?.topic || "Untitled Course",
                    description: userCourseInput?.description || "No description provided",
                    category: userCourseInput?.category || "General",
                    topic: userCourseInput?.topic || "General Topic",
                    level: userCourseInput?.level || "Beginner",
                    totalDuration: userCourseInput?.duration || "1 hour",
                    numberOfChapters: userCourseInput?.NoOfChapters || "3",
                    language: userCourseInput?.language || "en", // Add language to fallback
                    chapters: [
                      {
                        name: "Introduction",
                        about: "Introduction to the course topic",
                        duration: "10 minutes"
                      },
                      {
                        name: "Main Concepts",
                        about: "Core concepts of the course",
                        duration: "20 minutes"
                      },
                      {
                        name: "Conclusion",
                        about: "Summary and next steps",
                        duration: "10 minutes"
                      }
                    ]
                  }
                };
                // Using fallback course structure
              }
            }
          }
        }

        // Validate the parsed response structure
        if (!parsedResponse || !parsedResponse.course) {
          throw new Error('Invalid course structure in AI response');
        }

        // Step 4: Save to database (60-100%)
        await SaveCourseInDb(parsedResponse);
      } else {
        throw new Error('Invalid response from AI');
      }
    } catch (error) {


      // Detect specific API errors
      const statusCode = error.status || 'Error';
      const errorMsg = error.message?.toLowerCase() || '';
      let displayError = error.message || 'Failed to generate course. Please try again.';
      let dialogTitle = 'Generation Error';

      if (errorMsg.includes('api_key_missing')) {
        displayError = '⚠️ API Key Missing! Please add your NEXT_PUBLIC_GEMINI_KEY to the .env.local file.';
        dialogTitle = 'Configuration Missing';
      } else if (statusCode === 401 || statusCode === 403) {
        displayError = `⚠️ API Key Error (${statusCode})! Your Gemini API key is invalid or restricted. Please check if the "Generative Language API" is enabled in your Google Cloud Console.`;
        dialogTitle = 'Invalid API Key';
      } else if (statusCode === 429 || errorMsg.includes('quota')) {
        displayError = '⚠️ Quota Exceeded (429)! Your Google AI account has hit its global limits for today. Please wait for the reset (usually 24 hours) or try a different API key.';
        dialogTitle = 'Quota Limit Reached';
      } else if (statusCode === 503 || statusCode === 500) {
        displayError = '⚠️ AI Service Unavailable! The AI provider is currently overwhelmed. Please wait a few minutes and try again.';
        dialogTitle = 'Server Busy';
      } else {
        displayError = `⚠️ AI Error: ${error.message} (Status: ${statusCode})`;
      }

      setErrorMessage(displayError);
      setShowErrorDialog(true);

      // Hide dialog and redirect after 8 seconds
      setTimeout(() => {
        setShowErrorDialog(false);
        if (!errorMsg.includes('api_key_missing')) {
          router.push('/dashboard');
        }
      }, 8000);

      setLoadingBox(false);
      setProgress(10);
    }
  }
  function validateAiResponse(response) {
    // Check if response exists and is a string
    if (!response || typeof response !== 'string') {

      return false;
    }

    // Check if response is empty or too short
    if (response.trim().length === 0) {

      return false;
    }

    // Check if response contains JSON-like structure
    const hasOpeningBrace = response.includes('{');
    const hasClosingBrace = response.includes('}');

    if (!hasOpeningBrace || !hasClosingBrace) {

      return false;
    }

    // Check if response has reasonable length for a course structure
    if (response.length < 50) {

      return false;
    }


    return true;
  }

  // Ultra-robust JSON parsing for course layout
  function robustCourseJsonParse(response) {
    try {
      if (!response || typeof response !== 'string') throw new Error('Invalid response');

      // 1. Clean response
      let cleaned = response.trim();
      if (cleaned.includes('```')) {
        cleaned = cleaned.replace(/```json/g, '').replace(/```/g, '').trim();
      }

      // 2. Locate JSON object
      const start = cleaned.indexOf('{');
      const end = cleaned.lastIndexOf('}') + 1;
      if (start !== -1 && end > start) {
        cleaned = cleaned.substring(start, end);
      }

      // 3. Recursive cleaning and parsing
      const attemptParse = (str) => {
        try { return JSON.parse(str); }
        catch (e) {
          // Fix common JSON issues
          let fixed = str
            .replace(/\n/g, '\\n')
            .replace(/\r/g, '\\r')
            .replace(/\t/g, '\\t')
            .replace(/,\s*([\]}])/g, '$1'); // Trailing commas
          try { return JSON.parse(fixed); }
          catch (e2) { return null; }
        }
      };

      let parsed = attemptParse(cleaned);

      // 4. Manual extraction if JSON.parse fails
      if (!parsed) {
        // Standard parse failed, extracting fields manually...
        const name = cleaned.match(/"name"\s*:\s*"([^"]*)"/)?.[1];
        const chapters = [];
        const chapterMatches = cleaned.matchAll(/\{[^}]*"name"[^}]*"about"[^}]*\}/g);
        for (const m of chapterMatches) {
          try { chapters.push(JSON.parse(m[0])); } catch (e) { }
        }

        if (name && chapters.length > 0) {
          parsed = { course: { name, chapters, language: 'en' } };
        }
      }

      if (!parsed || (!parsed.course && !parsed.name)) throw new Error('Parse failed');

      // 5. Structure normalization
      const final = parsed.course || parsed;
      return {
        course: {
          name: final.name || "Untitled Course",
          description: final.description || "No description",
          category: final.category || "General",
          topic: final.topic || "General",
          level: final.level || "Beginner",
          totalDuration: final.totalDuration || "1 hour",
          numberOfChapters: final.numberOfChapters || final.chapters?.length || 3,
          language: final.language || "en",
          chapters: (final.chapters || []).map((c, i) => ({
            name: c.name || `Chapter ${i + 1}`,
            about: c.about || "Content coming soon",
            duration: c.duration || "10 min"
          }))
        }
      };
    } catch (error) {

      throw error;
    }
  }

  function validateCourseStructure(parsed) {
    return parsed; // Handled by robustCourseJsonParse
  }

  // Add a function to generate a professional course name
  function generateProfessionalCourseName(category, topic, level) {
    // Define professional prefixes based on level
    const levelPrefixes = {
      'Beginner': 'Basics of',
      'Intermediate': 'Master of',
      'Advanced': 'Expert in',
      'Professional': 'Professional',
      'basic': 'Basics of',
      'intermediate': 'Master of',
      'advanced': 'Expert in'
    };

    // Define simplified category names
    const categoryMap = {
      'Programming': 'Coding',
      'Design': 'Design',
      'Marketing': 'Marketing',
      'Business': 'Business',
      'Music': 'Music',
      'Fitness': 'Fitness',
      'Cooking': 'Cooking',
      'Photography': 'Photo',
      'Language': 'Language',
      'Art': 'Art',
      'Science': 'Science',
      'Mathematics': 'Math',
      'History': 'History',
      'Literature': 'Literature'
    };

    // Get the appropriate prefix based on level
    const prefix = levelPrefixes[level] || 'Guide to';

    // Simplify the category if possible
    const simpleCategory = categoryMap[category] || category;

    // If topic is already short and professional, use it
    if (topic && topic.split(' ').length <= 3) {
      // Check if topic already contains level-like words
      const lowerTopic = topic.toLowerCase();
      if (lowerTopic.includes('basics') || lowerTopic.includes('master') ||
        lowerTopic.includes('expert') || lowerTopic.includes('guide')) {
        return topic;
      }

      // For short topics, combine with prefix
      if (topic.split(' ').length <= 2) {
        return `${prefix} ${topic}`;
      }
    }

    // For longer topics or when we need to create a name
    if (topic) {
      // Try to create a concise professional name
      const words = topic.split(' ');
      if (words.length > 3) {
        // Take first 2-3 words for a cleaner look
        return `${prefix} ${words.slice(0, 2).join(' ')}`;
      }
      return `${prefix} ${topic}`;
    }

    // Fallback
    return `${prefix} ${simpleCategory}`;
  }

  const SaveCourseInDb = async (courseLayout) => {
    setProgress(75)
    var id = uuid4()
    setProgress(85)

    // Ensure consistent field naming for chapter counts
    if (courseLayout?.course && courseLayout.course.NoofChapters) {
      courseLayout.course.numberOfChapters = courseLayout.course.NoofChapters;
      delete courseLayout.course.NoofChapters;
    }

    // Generate a professional course name for certificates
    const professionalName = generateProfessionalCourseName(
      userCourseInput?.category,
      userCourseInput?.topic,
      userCourseInput?.level
    );

    // Add the professional name to the course output
    if (courseLayout?.course) {
      courseLayout.course.professionalName = professionalName;
      courseLayout.course.language = userCourseInput?.language || 'en';
    }

    const result = await db.insert(CourseListSchema).values({
      courseId: id,
      courseName: userCourseInput?.topic,
      category: userCourseInput?.category,
      level: userCourseInput?.level,
      courseOutput: courseLayout,
      createdBy: user?.primaryEmailAddress?.emailAddress,
      userName: user?.fullName,
      userProfileImage: user?.imageUrl,
      includeVideo: userCourseInput?.DisplayVideo,
      language: userCourseInput?.language || 'en',
      createdAt: new Date()

    })
    setProgress(95)
    // Small delay to show 100% before navigation
    setProgress(100)
    await new Promise(resolve => setTimeout(resolve, 800))
    router.replace('/create-course/' + id)
    setLoadingBox(false)
    setProgress(10)
  }

  return (
    <div className="p-4 md:p-0">

      <div className="flex flex-col items-center justify-center mt-5">
        <h2 className="font-bold text-primary text-2xl md:text-3xl">Create Course</h2>

        {/* option */}
        <div className="flex items-center gap-2 mt-4">
          <div className="flex flex-col items-center justify-center gap-2">
            <div
              className={`p-2 md:p-3 rounded-full text-lg md:text-2xl text-white ${activeIndex >= 1 ? "bg-primary" : "bg-gray-300"
                }`}
            >
              <HiMiniSquares2X2 />
            </div>
            <h2 className="text-sm md:text-base">Category</h2>
          </div>
          <div
            className={`h-1 w-16 md:w-[150px] mb-6 rounded-full ${activeIndex >= 2 ? "bg-linear-65 from-purple-500 to-pink-500" : "bg-gray-300"
              }`}
          ></div>
          <div className="flex flex-col items-center justify-center gap-2">
            <div
              className={`p-2 md:p-3 rounded-full text-lg md:text-2xl text-white ${activeIndex >= 2 ? "bg-linear-65 from-purple-500 to-pink-500" : "bg-gray-300"
                }`}
            >
              <IoBulb />
            </div>
            <h2 className="text-sm md:text-base">Topic</h2>
          </div>
          <div
            className={`h-1 w-16 md:w-[150px] mb-6 rounded-full ${activeIndex >= 3 ? "bg-linear-65 from-pink-500 to-purple-500" : "bg-gray-300"
              }`}
          ></div>
          <div className="flex flex-col items-center justify-center gap-2">
            <div
              className={`p-2 md:p-3 rounded-full text-lg md:text-2xl text-white ${activeIndex >= 3 ? "bg-primary" : "bg-gray-300"
                }`}
            >
              <MdOutlineLibraryAdd />
            </div>
            <h2 className="text-sm md:text-base">Options</h2>
          </div>
        </div>
      </div>

      {/* component */}
      <div className="px-2 md:px-10 mt-6">
        {activeIndex == 1 ? (
          <Category />
        ) : activeIndex == 2 ? (
          <TopicDescription />
        ) : activeIndex == 3 ? (
          <Option />
        ) : null}
        {/* button */}
        <div className="flex items-center justify-between mt-10 px-4 md:px-20 pb-10">
          <button
            className="p-2 md:p-3 text-white bg-gradient-to-r from-pink-500 to-purple-500
            hover:from-purple-500 hover:to-pink-500 duration-300 
            hover:scale-105 transition-all
            rounded-md text-base md:text-lg flex items-center gap-1 cursor-pointer"
            disabled={activeIndex === 1}
            onClick={() => setActiveIdex(activeIndex - 1)}
          >

            <GrLinkPrevious className="h-4 w-4 md:h-5 md:w-5 hover:scale-110 transition-all " />
          </button>

          {activeIndex <= 2 && (
            <button
              className="p-2 md:p-3 text-white bg-gradient-to-r from-pink-500 to-purple-500
              hover:from-purple-500 hover:to-pink-500 duration-300 
              hover:scale-105 transition-all
              rounded-md text-base md:text-lg flex items-center gap-1 cursor-pointer"
              onClick={() => setActiveIdex(activeIndex + 1)}
              disabled={checkStatus()}
            >
              <GrLinkNext className="h-4 w-4 md:h-5 md:w-5 hover:scale-110 transition-all" />
            </button>
          )}

          {activeIndex == 3 && (
            <button
              className="group relative flex justify-center items-center 
      cursor-pointer rounded-full px-4 sm:px-5 py-1.5 sm:py-2 w-fit mb-5
      shadow-sm hover:shadow-2xl 
      bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold text-sm sm:text-base
      hover:from-purple-500 hover:to-pink-500 duration-300 
      hover:scale-105 transition-all gap-2"
              disabled={checkStatus()}
              onClick={() => GenerateCourseLayout()}
            >
              <span className="inline-block w-0 overflow-hidden group-hover:w-5 transition-all duration-300 ml-2">
                <Image src={'/magic.gif'} alt='logo' width={30} height={30} />
              </span>
              Generate Course
            </button>
          )}
        </div>
      </div>
      <LoadingDialog loadingBox={loadingBox} progress={progress} />

      {/* Error Dialog for API Limit */}
      <Dialog open={showErrorDialog} onOpenChange={setShowErrorDialog}>
        <DialogContent className="max-w-lg bg-white border-2 border-red-500" showCloseButton={false}>
          <DialogHeader className="flex flex-col items-center justify-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
              <FiAlertTriangle className="text-4xl text-red-600" />
            </div>
            <DialogTitle className="text-xl font-bold text-gray-900">
              API Quota Exceeded
            </DialogTitle>

            <div className="mt-2 flex flex-col items-center gap-3 text-sm">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-red-600"></div>
              <span className="text-gray-500">Redirecting to dashboard in 8 seconds...</span>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default Page;