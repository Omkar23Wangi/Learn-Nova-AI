"use client";
import React, { useEffect, useState, useContext } from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { useUser } from "@clerk/nextjs";
import { toast } from "sonner";
import { UserPointsContext } from "../../_context/UserPointsContext";
import { useRouter } from "next/navigation";

/* ─── Razorpay Script Loader ───────────────────────────────────── */
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

/* ─── Skeleton helpers ─────────────────────────────────────────── */

function Shimmer({ className = "" }) {
  return (
    <div
      className={`skeleton-loader ${className}`}
    >
    </div>
  );
}

function CardSkeleton({ dark = false }) {
  const base = dark
    ? "bg-gray-800 border-gray-700"
    : "bg-white border-gray-200";
  const line = dark ? "bg-gray-700" : "bg-gray-200";

  return (
    <div className={`rounded-3xl p-8 border shadow-xl flex flex-col gap-5 ${base}`}>
      {/* icon */}
      <Shimmer className={`w-14 h-14 rounded-2xl ${line}`} />
      {/* title + price */}
      <Shimmer className={`h-4 w-24 ${line}`} />
      <Shimmer className={`h-10 w-32 ${line}`} />
      {/* subtitle */}
      <Shimmer className={`h-3 w-full ${line}`} />
      <Shimmer className={`h-3 w-3/4 ${line}`} />
      {/* features */}
      <div className="space-y-3 mt-2">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Shimmer className={`w-5 h-5 rounded-full flex-shrink-0 ${line}`} />
            <Shimmer className={`h-3 flex-1 ${line}`} />
          </div>
        ))}
      </div>
      {/* button */}
      <Shimmer className={`h-14 w-full rounded-full mt-4 ${line}`} />
    </div>
  );
}

function BuyPointsSkeleton() {
  return (
    <div className="p-5 md:p-10 w-full min-h-screen relative overflow-hidden animate-pulse">
      {/* header */}
      <div className="flex flex-col items-center gap-4 mb-16">
        <Shimmer className="h-6 w-40 rounded-full" />
        <Shimmer className="h-10 w-72 md:w-96" />
        <Shimmer className="h-5 w-56 md:w-80" />
      </div>
      {/* cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton dark />
      </div>
    </div>
  );
}

/* ─── Real content ─────────────────────────────────────────────── */

function BuyPoints() {
  const [loaded, setLoaded] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const { user } = useUser();
  const { setUserPoints, setAccountType } = useContext(UserPointsContext) || {};
  const router = useRouter();

  useEffect(() => {
    // Short delay so skeleton is visible even on fast connections
    const t = setTimeout(() => setLoaded(true), 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (user?.primaryEmailAddress?.emailAddress) {
       fetchTransactionHistory();
    }
  }, [user]);

  const fetchTransactionHistory = async () => {
    try {
      const email = user.primaryEmailAddress.emailAddress;
      const res = await fetch(`/api/transaction-history?email=${email}`);
      const data = await res.json();
      if (res.ok) {
         setTransactions(data.transactions || []);
      }
    } catch(e) {

    }
  }

  const handlePayment = async (planName, amount, pointsToAdd) => {
    if (!user) {
      toast.error("Please login to purchase points!");
      return;
    }
    
    setPaymentLoading(true);
    const isLoaded = await loadRazorpayScript();
    
    if (!isLoaded) {
      toast.error("Failed to load Razorpay SDK.");
      setPaymentLoading(false);
      return;
    }

    try {
      // 1. Create Order
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const data = await res.json();
      
      if (!res.ok) throw new Error(data.error);

      const { order, key_id } = data;

      // 2. Initialize Razorpay
      const options = {
        key: key_id,
        amount: order.amount,
        currency: order.currency,
        name: "LearnNova AI",
        description: `${planName} Plan - ${pointsToAdd} Points`,
        order_id: order.id,
        handler: async function (response) {
          try {
            // 3. Verify Payment and Update DB
            const verifyRes = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                email: user?.primaryEmailAddress?.emailAddress,
                pointsToAdd,
                newAccountType: planName.toLowerCase()
              }),
            });
            const verifyData = await verifyRes.json();
            
            if (verifyRes.ok) {
              toast.success("Payment Successful! Points added.");
              if (setUserPoints) setUserPoints(verifyData.updatedPoints);
              if (setAccountType) setAccountType(planName.toLowerCase());
              fetchTransactionHistory(); // Refresh table on checkout
              router.refresh();
            } else {
              toast.error(verifyData.error || "Payment verification failed");
            }
          } catch (err) {
            toast.error("Error verifying payment");
          }
        },
        prefill: {
          name: user?.fullName || "User",
          email: user?.primaryEmailAddress?.emailAddress || "",
        },
        theme: {
          color: "#875bf9" // Primary purple color
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        toast.error(response.error.description || "Payment Failed");
      });
      rzp.open();

    } catch (err) {

      toast.error("Could not initiate payment. Please try again.");
    } finally {
      setPaymentLoading(false);
    }
  };

  if (!loaded) return <BuyPointsSkeleton />;

  return (
    <div
      className="p-5 md:p-10 w-full min-h-screen relative overflow-hidden animate-[fadeIn_0.4s_ease-out]"
    >
      {/* Decorative blurred backgrounds */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-400/20 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-pink-400/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
        <div className="inline-block bg-white px-4 py-1.5 rounded-full shadow-sm border border-gray-100 mb-6">
          <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-transparent bg-clip-text text-xs font-bold tracking-widest uppercase">
            LEARNNOVA AI PLATFORM
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">
          Select The Best Plan<br />For Your Needs
        </h2>
        <p className="text-lg text-gray-500 font-medium">
          Power up your LearnNova AI experience with credit packs that suit your course generation needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto relative z-10 items-stretch">
        {/* Card 1: Free */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-xl flex flex-col justify-between h-full transition-all hover:shadow-2xl">
          <div>
            <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 text-purple-600 font-bold text-2xl shadow-inner border border-purple-100/50 animate-pulse">✦</div>
            <h3 className="text-xl font-bold text-gray-500 mb-2">Starter</h3>
            <h2 className="text-5xl font-black text-gray-900 mb-4">Free</h2>
            <p className="text-base text-gray-500 mb-8 border-b border-gray-100 pb-6">For those getting started with LearnNova.</p>
            <ul className="space-y-5">
              <li className="flex items-center gap-4 text-gray-700 font-medium text-lg"><FaCheckCircle className="text-purple-500 text-xl" /> Standard AI Mode</li>
              <li className="flex items-center gap-4 text-gray-700 font-medium text-lg"><FaCheckCircle className="text-purple-500 text-xl" /> Foundational Assets</li>
              <li className="flex items-center gap-4 text-gray-700 font-medium text-lg"><FaCheckCircle className="text-purple-500 text-xl" /> Initial 200 Points</li>
              <li className="flex items-center gap-4 text-gray-700 font-medium text-lg"><FaCheckCircle className="text-purple-500 text-xl" /> Basic Course Options</li>
            </ul>
          </div>
          <button className="mt-10 w-full py-4 rounded-full bg-gray-100 text-gray-400 font-bold text-lg cursor-not-allowed">Current Plan</button>
        </div>

        {/* Card 2: Basic */}
        <div className="bg-white rounded-3xl p-8 border-2 border-primary shadow-2xl flex flex-col justify-between h-full relative">
          {/* Wrapper for dead-center alignment */}
          <div className="absolute -top-4 inset-x-0 flex justify-center w-full z-20">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-bold px-4 py-2 rounded-full shadow-md tracking-wider flex items-center justify-center whitespace-nowrap ml-5">
              MOST POPULAR
            </div>
          </div>
          <div>
            <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 text-purple-600 font-bold text-2xl shadow-inner border border-purple-200 animate-pulse">✦✦</div>
            <h3 className="text-xl font-bold text-gray-500 mb-2">Basic</h3>
            <h2 className="text-5xl font-black text-gray-900 mb-2">₹500</h2>
            <p className="text-md font-bold text-primary mb-4 p-2 bg-purple-50 rounded-lg inline-block border border-purple-100 shadow-sm">1,000 Points instantly</p>
            <p className="text-base text-gray-500 mb-8 border-b border-gray-100 pb-6">For better experience with LearnNova.</p>
            <ul className="space-y-5">
              <li className="flex items-center gap-4 text-gray-700 font-medium text-lg"><FaCheckCircle className="text-purple-500 text-xl" /> Generate up to 10 Pro Courses</li>
              <li className="flex items-center gap-4 text-gray-700 font-medium text-lg"><FaCheckCircle className="text-purple-500 text-xl" /> Get Certification</li>
              <li className="flex items-center gap-4 text-gray-700 font-medium text-lg"><FaCheckCircle className="text-purple-500 text-xl" /> Access to Premium Features</li>
              <li className="flex items-center gap-4 text-gray-700 font-medium text-lg"><FaCheckCircle className="text-purple-500 text-xl" /> Dedicated Video Support</li>
            </ul>
          </div>
          <button 
            disabled={paymentLoading}
            onClick={() => handlePayment("Basic", 500, 1000)}
            className="mt-10 w-full py-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg shadow-xl shadow-purple-500/40 hover:shadow-2xl transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-wait"
          >
            {paymentLoading ? "Processing..." : "Buy 1000 Points"}
          </button>
        </div>

        {/* Card 3: Business */}
        <div className="bg-gradient-to-br from-gray-900 to-slate-900 rounded-3xl p-8 border border-gray-800 shadow-2xl flex flex-col justify-between h-full transition-all hover:shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 mix-blend-overlay pointer-events-none" />
          <div className="relative z-10">
            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-white font-bold text-2xl backdrop-blur-sm border border-white/10 shadow-inner animate-pulse">✦✦✦</div>
            <h3 className="text-xl font-bold text-gray-400 mb-2">Business</h3>
            <h2 className="text-5xl font-black text-white mb-2">₹1000</h2>
            <p className="text-md font-bold text-pink-400 mb-4 p-2 bg-pink-500/10 rounded-lg inline-block border border-pink-500/20 shadow-sm">BEST VALUE — 2,000 Points</p>
            <p className="text-base text-gray-400 mb-8 border-b border-gray-800 pb-6">For the ultimate experience at scale.</p>
            <ul className="space-y-5">
              <li className="flex items-center gap-4 text-gray-300 font-medium text-lg"><FaCheckCircle className="text-pink-500 text-xl" /> Generate up to 20 Pro Courses</li>
               <li className="flex items-center gap-4 text-gray-300 font-medium text-lg"><FaCheckCircle className="text-pink-500 text-xl" /> Get Certification</li>
               <li className="flex items-center gap-4 text-gray-300 font-medium text-lg"><FaCheckCircle className="text-pink-500 text-xl" /> Publish Courses</li>
              <li className="flex items-center gap-4 text-gray-300 font-medium text-lg"><FaCheckCircle className="text-pink-500 text-xl" /> High-Priority Generation</li>
             
              <li className="flex items-center gap-4 text-gray-300 font-medium text-lg"><FaCheckCircle className="text-pink-500 text-xl" /> Priority 24/7 Support</li>
            </ul>
          </div>
          <button 
            disabled={paymentLoading}
            onClick={() => handlePayment("Business", 1000, 2000)}
            className="relative z-10 mt-10 w-full py-4 rounded-full bg-white text-gray-900 font-black text-lg shadow-xl hover:shadow-2xl hover:bg-gray-100 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-wait"
          >
            {paymentLoading ? "Processing..." : "Buy 2000 Points"}
          </button>
        </div>
      </div>

      {/* Transaction History Section */}
      <div className="max-w-7xl mx-auto mt-20 relative z-10 px-4 md:px-0">
         <h2 className="text-2xl font-bold text-gray-800 mb-6">Course Transaction Ledger</h2>
         <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
            {transactions.length > 0 ? (
               <div className="overflow-x-auto">
                 <table className="w-full text-left border-collapse">
                    <thead>
                       <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm tracking-wider uppercase">
                          <th className="p-4 font-semibold w-1/4">Date</th>
                          <th className="p-4 font-semibold w-1/4">Course Access</th>
                          <th className="p-4 font-semibold">Type</th>
                          <th className="p-4 font-semibold">Points</th>
                          <th className="p-4 font-semibold">Counterparty</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                       {transactions.map((tx) => {
                          const isBuyer = tx.buyerEmail === user?.primaryEmailAddress?.emailAddress;
                          const dateObj = new Date(tx.createdAt);
                          const formattedDate = dateObj.toLocaleDateString() + ' ' + dateObj.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
                          
                          return (
                             <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                                <td className="p-4 text-sm text-gray-600 font-medium whitespace-nowrap">{formattedDate}</td>
                                <td className="p-4 text-sm font-semibold text-gray-800 max-w-[200px] truncate">{tx.courseName || 'Course Access'}</td>
                                <td className="p-4">
                                   <span className={`px-3 py-1 rounded-full text-xs font-bold ${isBuyer ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                                      {isBuyer ? 'PURCHASED' : 'SOLD'}
                                   </span>
                                </td>
                                <td className="p-4 text-sm font-black whitespace-nowrap">
                                   <span className={isBuyer ? 'text-red-500' : 'text-green-500'}>
                                     {isBuyer ? '- ' : '+ '}{tx.pointsTransferred}
                                   </span>
                                </td>
                                <td className="p-4 text-sm text-gray-500 max-w-[150px] truncate" title={isBuyer ? tx.sellerEmail : tx.buyerEmail}>
                                   {isBuyer ? tx.sellerEmail : tx.buyerEmail}
                                </td>
                             </tr>
                          )
                       })}
                    </tbody>
                 </table>
               </div>
            ) : (
               <div className="p-10 text-center text-gray-500 flex flex-col items-center">
                  <p className="font-semibold text-lg text-gray-600">No transactions yet!</p>
                  <p className="text-sm mt-1">Publish courses to earn points, or explore the platform to purchase premium content from others.</p>
               </div>
            )}
         </div>
      </div>
    </div>
  );
}

export default BuyPoints;
