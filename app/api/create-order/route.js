import Razorpay from "razorpay";
import { NextResponse } from "next/server";

const razorpay = new Razorpay({
  key_id: process.env.TEST_API_KEY,
  key_secret: process.env.TEST_SECREAT_KEY,
});

export async function POST(req) {
  try {
    const { amount } = await req.json();

    // Razorpay amount is passed in paise (Amount * 100)
    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt_" + Math.random().toString(36).substring(7),
    };

    const order = await razorpay.orders.create(options);
    return NextResponse.json({ 
      order,
      key_id: process.env.TEST_API_KEY 
    }, { status: 200 });

  } catch (error) {

    return NextResponse.json(
      { error: "Error creating razorpay order", details: error.message },
      { status: 500 }
    );
  }
}
