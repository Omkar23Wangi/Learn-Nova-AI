import React from 'react'
import Header from '../_components/Header';

function page() {
    return (
        <div className="relative w-full h-screen bg-black">
            <Header/>
        
        <div className="min-h-screen mt-20 lg:mt-0 md:mt-0 py-12 px-5 md:px-20 relative  flex items-center justify-center h-full ">
          <div className="max-w-6xl mx-auto">
            
      
            <p className="text-lg mt-10 text-center max-w-3xl mx-auto mb-12
             bg-gradient-to-t from-white to-violet-500 text-transparent bg-clip-text">
              LearNova AI is an intelligent online learning platform built to empower learners and educators through personalized, AI-driven course experiences. Whether you're learning to code or mastering soft skills, LearNova is your smart companion on the journey of growth.
            </p>
      
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-2xl font-semibold text-primary mb-4">
                  Why Choose Us?
                </h2>
                <ul className="list-disc pl-5 space-y-2 text-white">
                  <li>AI-generated courses tailored to your goals</li>
                  <li>Hands-on coding projects and real-world assignments</li>
                  <li>Smart interview preparation & resume tools</li>
                  <li>Community support, mentor guidance & certifications</li>
                </ul>
              </div>
      
              <img
                src="/ai.jpg"
                alt="AI Learning"
                className="w-full h-auto rounded-xl shadow-md"
              />
            </div>
            <div className="mt-20 text-center">
        <h2 className="text-2xl font-semibold text-white mb-4">Our Mission</h2>
        <p className=" max-w-3xl mx-auto bg-gradient-to-t from-white  to-violet-500 text-transparent bg-clip-text">
          At LearNova AI, our mission is to make high-quality education accessible to everyone through cutting-edge artificial intelligence. We believe in empowering every learner to achieve more with the right tools, mentorship, and personalized content.
        </p>
      </div>

   
          
          </div>
        </div></div>
      );
      
}

export default page
