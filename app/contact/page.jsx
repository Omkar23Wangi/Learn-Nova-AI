'use client';
import { useState, useRef } from 'react';
import Header from '../_components/Header';
import axios from 'axios';

export default function Page() {
  const form = useRef();
  const [statusMessage, setStatusMessage] = useState('');

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!form.current) return;

    setStatusMessage('Sending message...');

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
        form.current.reset();
        setTimeout(() => setStatusMessage(''), 5000);
      }
    } catch (error) {

      const errorMessage = error.response?.data?.error || 'Failed to send email. Please try again.';
      setStatusMessage(errorMessage);
      setTimeout(() => setStatusMessage(''), 5000);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <Header />
      <video
        autoPlay
        muted
        playsInline
        loop
        preload="auto"
        disablePictureInPicture
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="motion.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
     

      <div className="min-h-screen py-10 px-5 relative z-10 flex items-center justify-center h-full pb-28">
      
        <div className="max-w-4xl mx-auto bg-white/20 backdrop-blur-sm p-8 shadow-xl rounded-2xl w-full">
          <h2 className="text-3xl font-bold text-center text-black mb-6">
            Contact Us
          </h2>

          <p className="text-center text-black mb-8">
            Have questions or want to work together? Send us a message.
          </p>

          
          

          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-white"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="mt-1 block w-full p-3 text-white border border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="MR.Tony"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-white"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="mt-1 block w-full p-3 text-white border border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  placeholder="tony@example.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-white"
              >
                Your Message
              </label>
              <textarea
                name="message"
                rows={5}
                required
                className="mt-1 block w-full p-3 text-white border border-gray-300 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500"
                placeholder="Write your message here..."
              />
            </div>

           {statusMessage?  <div className="mb-4 text-center">
              <div className="inline-block p-3 w-full font-semibold text-sm  rounded-lg text-white bg-primary shadow-md animate-fade-in">
                {statusMessage}
              </div>
            </div>
            
            :

        <div className="text-center">
              <button
                type="submit"
                value="Send"
                className="p-3 bg-primary w-full cursor-pointer text-white font-semibold rounded-xl hover:bg-black transition duration-300"
              >
                Send Message
              </button>
            </div>
           
       
          
          }


          </form>
        </div>
      </div>
    </div>
  );
}
