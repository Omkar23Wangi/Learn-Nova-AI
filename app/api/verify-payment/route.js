import crypto from "crypto";
import { NextResponse } from "next/server";
import { db } from "@/configs/db";
import { UserSchema } from "@/configs/schema";
import { eq } from "drizzle-orm";

export async function POST(req) {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      email,
      pointsToAdd,
      newAccountType,
    } = await req.json();

    const secret = process.env.TEST_SECREAT_KEY;

    // Verify Signature
    const generated_signature = crypto
      .createHmac("sha256", secret)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (generated_signature !== razorpay_signature) {
      return NextResponse.json(
        { error: "Invalid payment signature" },
        { status: 400 }
      );
    }

    // Payment is authentic, now fetch the user and update points
    const result = await db
      .select({ id: UserSchema.id, points: UserSchema.points })
      .from(UserSchema)
      .where(eq(UserSchema.emailAddress, email));

    if (result.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const currentPoints = result[0].points || 0;
    const updatedPoints = currentPoints + pointsToAdd;

    // Update DB
    await db
      .update(UserSchema)
      .set({
        points: updatedPoints,
        accountType: newAccountType,
        subscriptiondate: new Date().toISOString()
      })
      .where(eq(UserSchema.emailAddress, email));

    return NextResponse.json(
      { message: "Payment verified and points updated successuflly!", updatedPoints },
      { status: 200 }
    );
  } catch (error) {

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
