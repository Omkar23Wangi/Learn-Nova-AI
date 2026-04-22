"use client";
import React, { useEffect, useState } from "react";
import { useUser, useAuth } from "@clerk/nextjs";
import { and, eq } from "drizzle-orm";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { db } from "../../../configs/db";
import { CourseListSchema, ChapterListSchema, UserSchema } from "../../../configs/schema";
import CourseBasicInfo from "./_components/CourseBasicInfo";
import CourseDetail from "./_components/CourseDetail";
import ChapterList from "./_components/ChapterList";
import EditChapters from "./_components/EditChapters";
import EditCourse from "./_components/EditCourse";
import LoadingDialog from "../_component/LoadingDialog";
import { GenerateChapterContent_AI } from "../../../configs/AiModel";
import Service from "../../../configs/Service";
import { HiOutlineArrowNarrowLeft } from "react-icons/hi";
import { FiAlertTriangle } from "react-icons/fi";
import { TbLoader3 } from "react-icons/tb";
import Link from "next/link";

function CourseLayout({ params }) {
  const { courseId } = useParams();
  const { user } = useUser();
  const [course, setCourse] = useState([]);
  const [chapterContent, setChapterContent] = useState([]);
  const [loadingBox, setLoadingBox] = useState(false);
  const [progress, setProgress] = useState(10);
  const [showErrorDialog, setShowErrorDialog] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  useEffect(() => {
    courseId && GetCourse();
  }, [courseId, user]);

  useEffect(() => {
    if (course?.courseId) {
      GetChapterContent();
    }
  }, [course]);

  const GetCourse = async () => {
    const result = await db
      .select()
      .from(CourseListSchema)
      .where(
        and(
          eq(CourseListSchema.courseId, courseId),
          eq(
            CourseListSchema?.createdBy,
            user?.primaryEmailAddress?.emailAddress
          )
        )
      );

    setCourse(result[0]);
  };

  const GetChapterContent = async () => {
    const result = await db
      .select()
      .from(ChapterListSchema)
      .where(eq(ChapterListSchema.courseId, course?.courseId));

    setChapterContent(result);
  };

  const GenerateChapterContent = async () => {
    setLoadingBox(true);
    setProgress(10);
    const chapters = course?.courseOutput?.course?.chapters;
    if (!Array.isArray(chapters) || chapters.length === 0) {
      setLoadingBox(false);
      alert("No chapters found!");
      return;
    }

    for (let index = 0; index < chapters.length; index++) {
      const chapter = chapters[index];
      
      // Get the course language, default to 'en' if not set
      const courseLanguage = course?.courseOutput?.course?.language || 'en';
      
      // Improved prompt for multi-language support
      const prompt = `Generate detailed educational content for the course: ${course?.courseName}, chapter: ${chapter.name}

**LANGUAGE REQUIREMENT: Generate ALL content (titles, explanations) in ${courseLanguage} language. Use ${courseLanguage} for all text. Code examples can remain in English.**

OUTPUT FORMAT: Return a JSON array where each object represents one topic:
[
  {"title": "Topic name in ${courseLanguage}", "explanation": "Detailed explanation in ${courseLanguage}", "code": "<precode>code or empty string</precode>"},
  {"title": "Next topic", "explanation": "Next explanation", "code": ""}
]

REQUIREMENTS:
- Cover ALL topics and subtopics in the chapter exhaustively
- Each topic gets its own object
- Titles and explanations in ${courseLanguage} language
- Code examples in programming language (English)
- Properly escape quotes and special characters
- Return ONLY the JSON array, no extra text

Generate comprehensive, educational content suitable for students.`;

      try {


        let videoId = "";
        
        // Only fetch video if user opted in
        if (course?.includeVideo === 'Yes') {
          // Refined query - Put chapter name first, include lecture/tutorial keywords, exclude shorts
          const searchQuery = `${chapter.name} | ${course?.courseName} ${course?.category} lecture tutorial -shorts`;
          
          // Try to find medium length videos first (tutorial/lecture length)
          let videoResponse = await Service.getVideos(searchQuery, courseLanguage, 'medium');
          
          // Fallback: If no medium videos found, relax duration constraint but keep -shorts filter
          if (!videoResponse || videoResponse.length === 0) {
            videoResponse = await Service.getVideos(searchQuery, courseLanguage, 'any');
          }

          if (videoResponse && videoResponse.length > 0) {
            // Selection logic: Look for a video with the chapter name in the title for maximum relevance
            const chapterTitlePart = chapter.name.toLowerCase();
            const bestVideo = videoResponse.find(v => 
              v.snippet.title.toLowerCase().includes(chapterTitlePart)
            ) || videoResponse[0];
            
            videoId = bestVideo?.id?.videoId || "";
          }
        }

        const result = await GenerateChapterContent_AI(prompt);
        
        // Add error handling for the response
        if (!result?.response?.text()) {
          throw new Error("Empty response from AI");
        }
        
        // Clean and parse the JSON response
        let cleanedResponse = result.response.text();
        
        // Log the raw response for debugging

        
        // More thorough cleaning of the response
        // Remove markdown code block formatting if present
        cleanedResponse = cleanedResponse.replace(/```json/g, '').replace(/```/g, '').trim();
        
        // Extract JSON if there's additional text before or after
        let jsonStart = cleanedResponse.indexOf('[');
        let jsonEnd = cleanedResponse.lastIndexOf(']') + 1;
        if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
          cleanedResponse = cleanedResponse.substring(jsonStart, jsonEnd);
        }
        
        // Log the cleaned response for debugging

        
        // Try to parse the JSON using our robust parser
        let content;
        try {
          content = parseChapterContentJSON(cleanedResponse);
        } catch (parseError) {

          
          // If parsing fails, create safe fallback content
          content = [{
            title: chapter.name || "Chapter Content",
            explanation: "Content is being processed. Please try regenerating this chapter.",
            code: ""
          }];
          // Using fallback content for chapter
        }

        await db.insert(ChapterListSchema).values({
          chapterId: index,
          courseId: course?.courseId,
          content: content,
          videoId: videoId,
        });
        
        // Update progress after each chapter (10% to 95%)
        const currentProgress = 10 + Math.round(((index + 1) / chapters.length) * 85);
        setProgress(currentProgress);
      } catch (e) {

        
        // Detect API limit errors
        const errorMsg = e.message || '';
        const isApiLimitError = 
          errorMsg.includes('quota') ||
          errorMsg.includes('QUOTA_EXCEEDED') ||
          errorMsg.includes('rate limit') ||
          errorMsg.includes('RATE_LIMIT_EXCEEDED') ||
          errorMsg.includes('api key') ||
          errorMsg.includes('API_KEY_INVALID') ||
          errorMsg.includes('resource exhausted') ||
          errorMsg.includes('RESOURCE_EXHAUSTED') ||
          errorMsg.includes('overloaded') ||
          errorMsg.includes('429') ||
          errorMsg.includes('503');
        
        if (isApiLimitError) {
          // Detect specific error type for better messaging
          const msg = errorMsg.toLowerCase();
          let displayError = 'Server is overloaded. Please try after some time.';
          
          if (msg.includes('api_key_missing')) {
            displayError = '⚠️ API Key Missing! Please add your NEXT_PUBLIC_GEMINI_KEY to .env.local.';
          } else if (msg.includes('api_key_invalid')) {
            displayError = '⚠️ Invalid API Key! Please check your key at Google AI Studio.';
          } else if (msg.includes('all_models_quota_exceeded') || msg.includes('quota') || msg.includes('429')) {
            displayError = '⚠️ System Overloaded! Global AI quota limits reached. Please try again after 24 hours.';
          }
          
          setErrorMessage(displayError);
          setShowErrorDialog(true);
          
          // Hide dialog and redirect after 5 seconds
          setTimeout(() => {
            setShowErrorDialog(false);
            router.push('/dashboard');
          }, 5000);
          
          setLoadingBox(false);
          setProgress(10);
          return; // Stop processing further chapters
        }
        
        // For other errors, we can either continue with fallback (current behavior)
        // or redirect. The user said "when content is not generating... redirect".
        // This might apply to the main course generation mostly.
        // But I'll add a check if it's a fatal error.
        if (e.message && (e.message.includes('404') || e.message.includes('not found'))) {
             setErrorMessage('Required AI model not found. Redirecting to dashboard...');
             setShowErrorDialog(true);
             setTimeout(() => {
               setShowErrorDialog(false);
               router.push('/dashboard');
             }, 5000);
             setLoadingBox(false);
             return;
        }
        
        // Create fallback content for other errors
        const errorContent = [{
          title: "Content Generation Error",
          explanation: `We encountered an issue while generating content for this chapter. Our system will continue processing other chapters. Error: ${e.message}`,
          code: ""
        }];
        
        // Save the error content to the database so the chapter still has content
        try {
          // Get the course language, default to 'en' if not set
          const courseLanguage = course?.courseOutput?.course?.language || 'en';
          
          let videoId = "";
          if (course?.includeVideo === 'Yes') {
            const searchQuery = `${chapters[index]?.name} | ${course?.courseName} ${course?.category} lecture tutorial -shorts`;
            let videoResponse = await Service.getVideos(searchQuery, courseLanguage, 'medium');
            
            if (!videoResponse || videoResponse.length === 0) {
              videoResponse = await Service.getVideos(searchQuery, courseLanguage, 'any');
            }

            if (videoResponse && videoResponse.length > 0) {
              const chapterTitlePart = (chapters[index]?.name || "").toLowerCase();
              const bestVideo = videoResponse.find(v => 
                v.snippet.title.toLowerCase().includes(chapterTitlePart)
              ) || videoResponse[0];
              
              videoId = bestVideo?.id?.videoId || "";
            }
          }
          
          await db.insert(ChapterListSchema).values({
            chapterId: index,
            courseId: course?.courseId,
            content: errorContent,
            videoId: videoId,
          });
        } catch (dbError) {

        }
        
        // Continue with other chapters instead of stopping completely
      }

      if (index < chapters.length - 1) {
        // Increased wait time to 15 seconds to stay safely under 20 RPM (4 requests/min per chapter)

        await new Promise(resolve => setTimeout(resolve, 15000));
      }
    }

    await db.update(CourseListSchema)
      .set({ publish: true })
      .where(eq(CourseListSchema.courseId, course?.courseId));

    // Deduct 100 points
    try {
      const userEmail = user?.primaryEmailAddress?.emailAddress;
      if (userEmail) {
        const userRec = await db.select().from(UserSchema).where(eq(UserSchema.emailAddress, userEmail));
        if (userRec.length > 0) {
          const newPoints = Math.max(0, (userRec[0].points || 0) - 100);
          await db.update(UserSchema)
            .set({ points: newPoints })
            .where(eq(UserSchema.emailAddress, userEmail));
        }
      }
    } catch(e) {

    }

    // Set progress to 100% before navigating
    setProgress(100);
    await new Promise(resolve => setTimeout(resolve, 800));
    
    setLoadingBox(false);
    router.replace('/create-course/' + course?.courseId + '/finish');
  };

  return (
    <div className="px-4 md:px-44 pb-10"
   
    >
      <h2 className="mt-10 font-bold text-3xl text-center bg-gradient-to-b from-teal-500 via-purple-500 to-pink-500 text-transparent bg-clip-text">
        Course Layout
      </h2>
      <LoadingDialog loadingBox={loadingBox} progress={progress} />

      <CourseBasicInfo course={course} refreshData={() => GetCourse()} />
      <CourseDetail course={course} />
      <ChapterList 
        course={course} 
        chapterContent={chapterContent}
        refreshData={() => GetCourse()} 
      />
      
      {course?.publish !== true && (
        <div>
          <center>
        <div className="mb-24 mt-5  justify-center items-center">
          <button
            disabled={loadingBox}
            className="relative flex justify-center items-center gap-2 p-2 cursor-pointer shadow-2xl mt-5 w-[50%] text-white bg-h-14 bg-linear-65 from-purple-500 to-pink-500 rounded-md 
           hover:from-pink-500 hover:to-purple-500 tralsition-all duration-300 hover:scale-105 hover:shadow-xl
            text-lg"
            onClick={GenerateChapterContent}
          >
            <span className={loadingBox ? 'opacity-0' : 'opacity-100'}>Let's Start Journey</span>
            {loadingBox && <TbLoader3 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin w-6 h-6" />}
          </button>
          <h2 className="text-sm text-gray-500 mt-3 hover:text-black">Nova can make mistakes. Check internet connection add the topic names or Regenerate Course.</h2>
        </div>
     </center>
        </div>
      )}
      
      {/* Error Dialog for API Limit */}
      <Dialog open={showErrorDialog} onOpenChange={setShowErrorDialog}>
        <DialogContent className="max-w-md bg-white border-2 border-red-500" showCloseButton={false}>
          <DialogHeader className="flex flex-col items-center justify-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
              <FiAlertTriangle className="text-4xl text-red-600" />
            </div>
            <DialogTitle className="text-xl font-bold text-gray-900">
              Server Overloaded
            </DialogTitle>
          
            <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-600"></div>
              <span>Redirecting to dashboard...</span>
            </div>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Add a validation function for AI responses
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
  const hasOpeningBracket = response.includes('[');
  const hasClosingBracket = response.includes(']');
  
  if (!hasOpeningBracket || !hasClosingBracket) {

    return false;
  }
  
  // Check if response has reasonable length for chapter content
  if (response.length < 10) {

    return false;
  }
  

  return true;
}

// Ultra-robust JSON parsing for chapter content
function parseChapterContentJSON(response) {
  try {
    if (!response || typeof response !== 'string') throw new Error('Invalid response');
    
    // 1. Clean response
    let cleaned = response.trim();
    if (cleaned.includes('```')) {
      cleaned = cleaned.replace(/```json/g, '').replace(/```/g, '').trim();
    }
    
    // 2. Locate JSON array
    const start = cleaned.indexOf('[');
    const end = cleaned.lastIndexOf(']') + 1;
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
          .replace(/,\s*([\]}])/g, '$1');
        try { return JSON.parse(fixed); }
        catch (e2) { return null; }
      }
    };

    let parsed = attemptParse(cleaned);

    // 4. Manual extraction of objects if parsing fails
    if (!parsed || !Array.isArray(parsed)) {
      // Array parse failed, extracting objects manually...
      const items = [];
      const objectMatches = cleaned.matchAll(/\{[^}]*"title"[^}]*"explanation"[^}]*\}/g);
      for (const m of objectMatches) {
        try { items.push(JSON.parse(m[0])); } catch (e) {}
      }
      parsed = items;
    }

    if (!parsed || parsed.length === 0) throw new Error('No valid content found');

    // 5. Normalization
    return parsed.map((item, idx) => ({
      title: item.title || `Topic ${idx + 1}`,
      explanation: item.explanation || 'Content coming soon',
      code: item.code || ''
    }));
  } catch (error) {

    throw error;
  }
}

function validateChapterArray(arr) {
  return arr; // Handled by parseChapterContentJSON
}

// Helper function to manually parse problematic JSON with enhanced error handling
function robustJsonParse(response) {
  try {

    
    // Handle empty or invalid responses
    if (!response || typeof response !== 'string') {
      throw new Error('Invalid response format');
    }
    
    // If response is already a valid JSON array, return it
    if (Array.isArray(response)) {
      return response;
    }
    
    // Validate the response before parsing
    if (!validateAiResponse(response)) {
      throw new Error('Response failed validation');
    }
    
    // First try to extract the JSON array
    const jsonMatch = response.match(/\[[\s\S]*\]/);
    let jsonString = jsonMatch && jsonMatch[0] ? jsonMatch[0] : response;
    
    // Remove any non-JSON text
    jsonString = jsonString
      .replace(/[^\[]+/, '') // Remove text before [
      .replace(/[^\]]+$/, '') // Remove text after ]
      .trim();
    

    
    // Check if we have a valid JSON array structure
    if (!jsonString.startsWith('[') || !jsonString.endsWith(']')) {
      throw new Error('No valid JSON array found in response');
    }
    
    // Enhanced cleaning to fix common JSON issues
    jsonString = jsonString
      // Remove all newlines and extra whitespace first
      .replace(/\n/g, '\\n')
      .replace(/\r/g, '\\r')
      .replace(/\t/g, '\\t')
      // Fix escaped characters
      .replace(/\\n/g, "\\n")
      .replace(/\\r/g, "\\r")
      .replace(/\\t/g, "\\t")
      .replace(/\\b/g, "\\b")
      .replace(/\\f/g, "\\f")
      // Handle unterminated strings - this is the key fix for your error
      .replace(/([^\\])"([^"]*)$/g, '$1"$2"') // Add missing closing quote at end of string
      .replace(/([^\\])"([^"]*?)(\\[^"\\]*)?$/g, function(match, p1, p2, p3) {
        // Fix strings that end with an escape sequence
        if (p3 && p3.endsWith('\\')) {
          return p1 + '"' + p2 + (p3.slice(0, -1)) + '"';
        }
        return match;
      })
      // Fix unescaped quotes in strings
      .replace(/:"([^"]*?)"/g, function(match, p1) {
        // Escape any unescaped quotes within the string value
        const escaped = p1.replace(/(?<!\\)"/g, '\\"');
        return `:"${escaped}"`;
      })
      // Fix trailing commas
      .replace(/,\s*([\]}])/g, '$1')
      // Remove any remaining invalid control characters
      .replace(/[\x00-\x1F\x7F]/g, '')
      .trim();
    

    
    // Try to parse the cleaned JSON
    const parsed = JSON.parse(jsonString);

    return parsed;
  } catch (error) {

    
    // Try one more approach - extract valid objects from malformed JSON
    try {
      // Attempt to extract individual objects
      const objectRegex = /\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}/g;
      const objectMatches = response.match(objectRegex);
      if (objectMatches && objectMatches.length > 0) {
        const objects = [];
        for (let i = 0; i < Math.min(objectMatches.length, 10); i++) { // Limit to 10 objects to prevent excessive processing
          try {
            const obj = JSON.parse(objectMatches[i]);
            // Validate that this is a proper content object
            if (obj.title && (obj.explanation || obj.code !== undefined)) {
              objects.push(obj);
            }
          } catch (objError) {

            // Only create fallback if we don't have enough valid objects
            if (objects.length < 3) {
              objects.push({
                title: `Recovered Content Part ${i + 1}`,
                explanation: "This content was recovered from a parsing error. Original AI response had formatting issues.",
                code: ""
              });
            }
          }
        }
        if (objects.length > 0) {

          return objects;
        }
      }
    } catch (recoveryError) {

    }
    
    // If all else fails, return a basic structure
    return [{
      title: "Content Parsing Error",
      explanation: "There was an error parsing the AI-generated content. Our system will continue processing other chapters. Error: " + error.message,
      code: ""
    }];
  }
}

export default CourseLayout;