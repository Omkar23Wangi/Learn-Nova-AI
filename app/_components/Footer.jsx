"use client";

import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <Link href={'/dashboard'}>
          <div className="md:mt-4 cursor-pointer">
           <Image src={'/logo2.png'} alt="logo" height={1000} width={1000} className="w-32 md:w-56 md:h-16"/>
          </div></Link>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/dashboard" className="hover:text-white">Home</Link></li>
              <li><Link href="/dashboard/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/dashboard" className="hover:text-white">Services</Link></li>
              <li><Link href="/dashboard/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link href="/faq" className="hover:text-white">FAQs</Link></li>
              <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms & Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Link href="https://facebook.com" target="_blank" className="p-2 bg-gray-800 rounded-full hover:bg-blue-600">
                <FaFacebookF size={16} />
              </Link>
              <Link href="https://twitter.com" target="_blank" className="p-2 bg-gray-800 rounded-full hover:bg-sky-500">
                <FaTwitter size={16} />
              </Link>
              <Link href="https://linkedin.com" target="_blank" className="p-2 bg-gray-800 rounded-full hover:bg-blue-700">
                <FaLinkedinIn size={16} />
              </Link>
              <Link href="https://instagram.com" target="_blank" className="p-2 bg-gray-800 rounded-full hover:bg-pink-500">
                <FaInstagram size={16} />
              </Link>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center border-t border-gray-700 mt-6 pt-4 text-center text-sm text-gray-400">
          <Image
                src={"/omkarlogo.png"}
                width={50}
                height={1000}
                alt="logo"
                 className="w-auto h-auto max-w-[120px] sm:max-w-[150px] md:max-w-[200px]"
              /> © 2025 Omkar VeerShaiv Wangi. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
