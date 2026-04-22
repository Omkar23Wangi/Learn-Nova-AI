"use client"
import React, { useState, useRef } from 'react';
import axios from 'axios';
import { toast } from 'sonner';
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { FaYoutube } from "react-icons/fa";
function ContactUs() {
  const form = useRef<HTMLFormElement>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    setStatusMessage('Sending message...');
    setIsError(false);

    try {
      const formData = new FormData(form.current);
      const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
      };

      const response = await axios.post('/api/contact', data);

      if (response.status === 200) {
        setStatusMessage('Email sent successfully!');
        setIsError(false);
        form.current?.reset();
        toast.success("Feedback sent successfully!");
        setTimeout(() => setStatusMessage(''), 5000);
      }
    } catch (error: any) {

      const errorMessage = error.response?.data?.error || 'Failed to send email. Please try again.';
      setStatusMessage(errorMessage);
      setIsError(true);
      toast.error(errorMessage);
      setTimeout(() => {
        setStatusMessage('');
        setIsError(false);
      }, 5000);
    }
  };


  return (
    <div className='mt-5 max-w-4xl mx-auto px-4'>
      <h2 className='text-2xl sm:text-3xl font-bold mb-5 bg-gradient-to-b from-teal-500 via-purple-500 to-pink-500 text-transparent bg-clip-text'>Contact Us</h2>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8'>
        <div>
          <h3 className='text-xl sm:text-2xl font-semibold mb-3'>Get In Touch</h3>
          <p className='text-gray-700 mb-4 sm:mb-6 text-sm sm:text-base'>
            Have questions, feedback, or ideas? We’d love to hear from you.
            Our team at LearNova AI is here to help you with course generation, technical support, or collaboration inquiries.
            Whether you’re an educator, student, or curious learner, we’re just a message away.
            Reach out and let’s make your learning experience even smarter.
            Your insights help us shape the future of personalized education.
          </p>

          <div className='space-y-4'>
            <div>
              <h4 className='font-semibold text-base sm:text-lg mb-2'>Email</h4>
              <p className='text-gray-600 text-sm sm:text-base break-all'>support@LearnNovaAi.ai</p>
            </div>



            <div>
              <h4 className='font-semibold text-base sm:text-lg mb-2'>Social Media</h4>
              <div className='flex flex-wrap gap-2 sm:gap-3 text-gray-600'>
                <a href="#" className='hover:text-blue-500 flex items-center gap-1 text-xs sm:text-sm'>
                  <FaTwitter className='flex-shrink-0' size={16} />
                  <span className='hidden sm:inline'>Twitter</span>
                </a>
                <a href="#" className='hover:text-red-500 flex items-center gap-1 text-xs sm:text-sm'>
                  <FaYoutube className='flex-shrink-0' size={16} />
                  <span className='hidden sm:inline'>YouTube</span>
                </a>
                <a href="#" className='hover:text-blue-800 flex items-center gap-1 text-xs sm:text-sm'>
                  <FaLinkedin className='flex-shrink-0' size={16} />
                  <span className='hidden sm:inline'>LinkedIn</span>
                </a>
                <a href="#" className='hover:text-black flex items-center gap-1 text-xs sm:text-sm'>
                  <FaGithub className='flex-shrink-0' size={16} />
                  <span className='hidden sm:inline'>GitHub</span>
                </a>
                <a href="#" className='hover:text-pink-500 flex items-center gap-1 text-xs sm:text-sm'>
                  <RiInstagramFill className='flex-shrink-0' size={16} />
                  <span className='hidden sm:inline'>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div>
          <form ref={form} onSubmit={sendEmail} className="space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs sm:text-sm font-medium text-gray-700"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="mt-1 block w-full p-2 sm:p-3 text-sm sm:text-base text-gray-900 bg-white border border-gray-300 rounded-xl shadow-sm focus:ring-primary focus:border-primary focus:outline-none"
                  placeholder="Mr. Tony"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs sm:text-sm font-medium text-gray-700"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="mt-1 block w-full p-2 sm:p-3 text-sm sm:text-base text-gray-900 bg-white border border-gray-300 rounded-xl shadow-sm focus:ring-primary focus:border-primary focus:outline-none"
                  placeholder="tony@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-xs sm:text-sm font-medium text-gray-700 "
              >
                Your Message
              </label>
              <textarea
                name="message"
                id="message"
                rows={5}
                required
                className="mt-1 block w-full p-2 sm:p-3 text-sm sm:text-base text-gray-900 bg-white border border-gray-300 rounded-xl shadow-sm focus:ring-primary focus:border-primary focus:outline-none resize-none"
                placeholder="Write your message here..."
              />
            </div>

            {statusMessage ? (
              <div className="text-center">
                <div className={`inline-block p-2 sm:p-3 w-full font-semibold text-xs sm:text-sm rounded-lg text-white shadow-md animate-fade-in ${isError ? 'bg-red-700' : 'bg-primary'
                  }`}>
                  {statusMessage}
                </div>
              </div>
            ) : (
              <div className="text-center">
                <button
                  type="submit"
                  className="p-2 sm:p-3 bg-gradient-to-r from-purple-500 bg-pink-500    hover:from-pink-500 hover:to-purple-500 tralsition-all  w-full cursor-pointer text-white font-semibold text-sm sm:text-base rounded-xl hover:scale-105 transition-all duration-300 shadow-md"
                >
                  Send Message
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
