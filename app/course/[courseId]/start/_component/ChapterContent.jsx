import React from "react";
import YouTube from "react-youtube";
import Markdown from 'react-markdown'

function ChapterContent({ chapter, content, includeVideo }) {
  const opts = {
    height: "390",
    width: "640",
    playerVars: {
      autoplay: 0,
    },
  };
  return (
    <div className="mt-5">
      <h2 className="text-2xl font-semibold ">{chapter?.name}</h2>
      <h2 className="text-gray-500 text-lg">{chapter?.about}</h2>

      {includeVideo === 'Yes' && (
        content?.videoId ? (
          <div className="flex items-center justify-center my-5">
            <div className="w-full md:max-w-2xl">
              <YouTube
                videoId={content?.videoId}
                className="w-full h-[200px] sm:h-[250px] md:h-[300px] lg:h-[400px]"
                opts={{
                  width: "100%",
                  height: "100%",
                  playerVars: {
                    autoplay: 0,
                  },
                }}
              />
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-6">
            <div className="h-10 w-1/2 skeleton-loader rounded-lg"></div>
            <div className="h-6 w-3/4 skeleton-loader rounded-lg"></div>
            <div className="w-full flex justify-center">
              <div className="w-full md:max-w-2xl h-[200px] sm:h-[300px] md:h-[400px] skeleton-loader rounded-xl"></div>
            </div>
          </div>
        )
      )}

      <div>
        {content?.content ? (() => {
          // Add error handling for content display
          try {
            if (!Array.isArray(content.content)) {

              return (
                <div className="p-5 bg-red-100 rounded-lg mt-2">
                  <h2 className="font-medium text-xl text-red-700">Content Error</h2>
                  <p className="mt-2">There was an error loading the chapter content. The content format is invalid.</p>
                </div>
              );
            }
            
            return content.content.map((item, index) => {
              // Validate each item
              if (!item || typeof item !== 'object') {
                return (
                  <div key={index} className="p-5 bg-red-100 rounded-lg mt-2">
                    <h2 className="font-medium text-xl text-red-700">Content Error</h2>
                    <p className="mt-2">There was an error loading this section of the content.</p>
                  </div>
                );
              }
              
              return (
                <div key={index} className="p-5 bg-purple-100 rounded-lg mt-2">
                  <h2 className="font-medium text-xl">{item.title || "Untitled Section"}</h2>
                  <div className="mt-2 prose max-w-none overflow-hidden">
                    <Markdown>{item?.explanation || "No explanation available."}</Markdown>
                  </div>
                  {item?.code && (
                    <div className="bg-black text-white p-4 mt-3 rounded-md overflow-x-auto">
                      {(() => {
                        try {
                          let code = item.code;
                          code = code
                            .replace(/^<precode>/, "")
                            .replace(/<\/precode>$/, "")
                            .replace(/<pre>/g, "")
                            .replace(/<\/pre>/g, "")
                            .replace(/<code>/g, "")
                            .replace(/<\/code>/g, "");
                          return <code className="whitespace-pre">{code}</code>;
                        } catch (codeError) {

                          return <code className="whitespace-pre">Error displaying code example.</code>;
                        }
                      })()}
                    </div>
                  )}
                </div>
              );
            });
          } catch (contentError) {

            return (
              <div className="p-5 bg-red-100 rounded-lg mt-2">
                <h2 className="font-medium text-xl text-red-700">Content Display Error</h2>
                <p className="mt-2">There was an error displaying the chapter content. Please try refreshing the page.</p>
              </div>
            );
          }
        })()
        
        : (
          <div className="space-y-6 mt-10">
            {[1, 2, 3].map((item, index) => (
              <div key={index} className="p-5 border rounded-lg space-y-4">
                <div className="h-8 w-1/3 skeleton-loader rounded-md"></div>
                <div className="space-y-2">
                  <div className="h-4 w-full skeleton-loader rounded-md"></div>
                  <div className="h-4 w-full skeleton-loader rounded-md"></div>
                  <div className="h-4 w-3/4 skeleton-loader rounded-md"></div>
                </div>
                <div className="h-32 w-full skeleton-loader rounded-md"></div>
              </div>
            ))}
          </div>
        )
        }
      </div>
    </div>
  );
}

export default ChapterContent;
