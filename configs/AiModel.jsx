const {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
  } = require("@google/generative-ai");

  const apiKey = process.env.NEXT_PUBLIC_GEMINI_KEY?.trim();
  const API_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";

  const SUPPORTED_MODELS = [
    "gemini-1.5-flash-latest",
    "gemini-flash-latest"
  ];

  const callAiDirect = async (modelName, systemPrompt, userPrompt, apiVersion = "v1beta") => {
    // Key validation - support both new AQ. and legacy AIzaSy formats
    if (!apiKey) {
       console.error("❌ Error: NEXT_PUBLIC_GEMINI_KEY is missing!");
       throw new Error("api_key_missing");
    }

    const url = `https://generativelanguage.googleapis.com/${apiVersion}/models/${modelName}:generateContent?key=${apiKey}`;
    
    const payload = {
      contents: [
        {
          role: "user",
          parts: [{ text: userPrompt }]
        }
      ],
      generationConfig: {
        temperature: 0.1, // Near zero for consistent JSON structure
        topP: 0.95,
        topK: 40,
        maxOutputTokens: 8192,
        responseMimeType: apiVersion === "v1beta" ? "application/json" : undefined
      }
    };

    if (apiVersion === "v1beta") {
      payload.systemInstruction = {
        parts: [{ text: systemPrompt }]
      };
    } else {
      payload.contents[0].parts[0].text = `SYSTEM INSTRUCTION: ${systemPrompt}\n\nUSER REQUEST: ${userPrompt}\n\n(Return ONLY a valid JSON object starting with { )`;
    }

    const response = await fetch(url, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey 
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      const error = new Error(data.error?.message || "AI_REQUEST_FAILED");
      error.status = response.status;
      throw error;
    }

    return data;
  };

  const callAiWithFallback = async (systemPrompt, userPrompt) => {
    let lastError = null;
    const API_VERSIONS = ["v1beta", "v1"];

    for (const modelName of SUPPORTED_MODELS) {
      for (const apiVer of API_VERSIONS) {
        // 5 Retries for maximum reliability during demand spikes
        for (let attempt = 0; attempt < 5; attempt++) {
          try {
            console.log(`🌐 Calling AI (${modelName}): Attempt ${attempt + 1}...`);
            const result = await callAiDirect(modelName, systemPrompt, userPrompt, apiVer);
            
            if (result?.candidates?.[0]?.content?.parts?.[0]?.text) {
              return {
                response: {
                  text: () => result.candidates[0].content.parts[0].text
                }
              };
            }
            throw new Error("EMPTY_RESPONSE");
          } catch (error) {
            lastError = error;
            
            // Immediately switch version/model on 429 (Quota)
            if (error.status === 429) {
                console.warn(`Quota reached for ${modelName} on ${apiVer}.`);
                break;
            }

            // Retry on 503 (Busy) with exponential wait
            if (error.status === 503 && attempt < 4) {
              const waitTime = Math.pow(2, attempt) * 1000 + Math.random() * 1000;
              console.warn(`Server busy. Retrying in ${Math.round(waitTime/1000)}s...`);
              await new Promise(r => setTimeout(r, waitTime));
              continue;
            }

            // Switch on 404 (Not Found)
            if (error.status === 404) break;

            // Stop on fatal errors
            if (error.status === 401 || error.status === 403) throw error;
            
            break; // Break attempt loop for other errors
          }
        }
      }
    }

    throw lastError || new Error("AI_GENERATION_FAILED");
  };

  export const GenerateCourseLayout_AI = async (prompt) => {
    const COURSE_SYSTEM_PROMPT = "Generate a course tutorial JSON object with fields: course.name, course.description, course.category, course.topic, course.level, course.totalDuration, course.numberOfChapters, course.language, course.chapters. Each chapter needs: name, about, duration. Return ONLY JSON.";
    return await callAiWithFallback(COURSE_SYSTEM_PROMPT, prompt);
  };

  export const GenerateChapterContent_AI = async (prompt) => {
    const chapterContentSystemPrompt = "Generate a JSON array of topic objects for a course chapter. Each object needs: title, explanation, and optional code.";
    return await callAiWithFallback(chapterContentSystemPrompt, prompt);
  };
