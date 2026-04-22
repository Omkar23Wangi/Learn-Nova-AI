import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Suspense } from "react";
import NextTopLoader from 'nextjs-toploader';
import { LoadingProvider } from "./_context/LoadingContext";
import { Toaster } from "sonner";
import ClerkErrorOverlay from "./_components/ClerkErrorOverlay";
import ClickLock from "./_components/ClickLock";

export const metadata = {
  title: "LearNova AI",
  description: "Created By Omkar M. VeershaivWangi",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>
      <html lang="en" style={{ height: 'auto', overflow: 'auto' }}>
        <body
          style={{ 
            height: 'auto',
            margin: 0,
            padding: 0,
            overflowX: 'hidden',
            overflowY: 'auto',
            position: 'relative'
          }}
        >
          <LoadingProvider>
            <div id="__next" style={{ 
              height: 'auto',
              position: 'relative',
              minHeight: '100vh'
            }}>
              <NextTopLoader 
                color="linear-gradient(to right, #a855f7, #14b8a6, #ec4899)" 
                initialPosition={0.08}
                crawlSpeed={200}
                height={4}
                crawl={true}
                showSpinner={false}
                easing="ease"
                speed={200}
                shadow="0 0 15px rgba(245, 28, 137, 1), 0 0 5px rgba(120, 14, 219, 1)"
              />
              <ClickLock />
              <ClerkErrorOverlay />
              {children}
              <Toaster
                position="bottom-right"
                toastOptions={{
                  style: {
                    background: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '12px',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                  },
                }}
              />
            </div>
          </LoadingProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}