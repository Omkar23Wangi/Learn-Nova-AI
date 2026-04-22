import Image from 'next/image';
import React from 'react'

function About() {
    return (
        <div className="relative w-full bg-black"
         style={{
          backgroundImage: `url('/space.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
         >
        <div className="py-8 px-5 md:px-16 relative flex flex-col justify-center">
          <div className="max-w-6xl mx-auto">
            
      
            <p className="text-base md:text-xl font-semibold 
            text-center max-w-5xl mx-auto mb-6 md:mb-12
            text-white">
              LearNova AI is an intelligent online learning platform built to empower learners and educators through personalized, AI-driven course experiences. Whether you're learning to code or mastering soft skills, LearNova is your smart companion on the journey of growth.
            </p>
      
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-end gap-6">
              <div className="w-full md:w-auto text-center md:text-left"> 
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                  Why Choose Us?
                </h2>
                <ul className="list-disc pl-5 space-y-2
                text-base md:text-xl font-semibold text-white inline-block text-left">
                  <li>AI-generated courses tailored to your goals</li>
                  <li>Hands-on coding projects and real-world assignments</li>
                  <li>Smart interview preparation & resume tools</li>
                  <li>Community support, mentor guidance & certifications</li>
                </ul>
              </div>
            </div>
            <div className="mt-8 md:mt-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">Our Mission</h2>
        <p className="max-w-3xl mx-auto text-base md:text-xl font-semibold text-white">
          At LearNova AI, our mission is to make high-quality education accessible to everyone through cutting-edge artificial intelligence. We believe in empowering every learner to achieve more with the right tools, mentorship, and personalized content.
        </p>
      </div>

   
          
          </div>
        </div>
       
        </div>
      );
      
}

export default About
