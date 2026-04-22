"use client";
import { useUser } from "@clerk/nextjs";
import { UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Menu } from 'lucide-react';

function Hearder({ toggleSidebar }) {
  const { user, isLoaded } = useUser();

  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div
      className="flex justify-between items-center p-2 md:px-4  shadow-sm"
      style={{
        minHeight: '80px',
        height: 'auto',
        backgroundImage: "url(/nav.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="flex items-center">
        {toggleSidebar && (
          <button onClick={toggleSidebar} className="md:hidden p-2 text-gray-500">
            <Menu className="h-6 w-6" />
          </button>
        )}
        <Link href={'/dashboard'}>
          <div className="flex items-center">
            <div>
              <Image
                src={"/logo3.png"}
                width={200}
                height={1000}
                alt="logo"
                className="w-auto h-auto max-w-[100px] sm:max-w-[130px] md:max-w-[180px]"
              />
            </div>
          </div>
        </Link>
      </div>
      <div className="flex items-center gap-3">
        <h2 className="hidden md:block text-lg font-bold">
          <span className="bg-gradient-to-r from-orange-500 via-indigo-500 to-green-500 text-transparent bg-clip-text">
            Hello,
          </span>
          <span>{mounted && isLoaded && user?.fullName ? ` ${user.fullName}` : ''}</span>
        </h2>
        {mounted && <UserButton afterSignOutUrl="/" />}
      </div>
    </div>
  );
}

export default Hearder;