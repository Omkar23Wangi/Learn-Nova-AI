import { NextResponse } from 'next/server';
import { db } from '@/configs/db';
import { eq } from 'drizzle-orm';
import { CourseListSchema, UserSchema, CourseMembers, TransactionHistory } from '@/configs/schema';

export async function POST(req) {
    try {
        const { courseId, buyerEmail } = await req.json();

        // Fetch course
        const courseRes = await db.select().from(CourseListSchema).where(eq(CourseListSchema.courseId, courseId));
        if (!courseRes || courseRes.length === 0) {
            return NextResponse.json({ error: 'Course not found' }, { status: 404 });
        }
        
        const course = courseRes[0];
        const sellerEmail = course.createdBy;
        const price = course.price || 0;

        // Ensure user is not already the owner
        if (sellerEmail === buyerEmail) {
             return NextResponse.json({ error: 'You already own this course' }, { status: 400 });
        }

        // Check if user is already a member
        // Wait, standard Drizzle check is better: 
        // Need to import `and` from drizzle-orm if checking both, but since we just query members we can use `and`. 
        // Wait, since eq doesn't have `and` imported, let me just fetch all course members and array.find
        const membersList = await db.select().from(CourseMembers).where(eq(CourseMembers.courseId, courseId));
        const isAlreadyMember = membersList.some(m => m.userEmail === buyerEmail);
        
        if (isAlreadyMember) {
            return NextResponse.json({ error: 'You are already a member of this course' }, { status: 400 });
        }

        // If course is free, just add them as a member
        if (price === 0) {
            await db.insert(CourseMembers).values({
                courseId: courseId,
                userEmail: buyerEmail
            });
            return NextResponse.json({ message: 'Successfully joined free course', purchased: true }, { status: 200 });
        }

        // Fetch buyer
        const buyerRes = await db.select().from(UserSchema).where(eq(UserSchema.emailAddress, buyerEmail));
        if (buyerRes.length === 0) return NextResponse.json({ error: 'Buyer not found' }, { status: 404 });
        const buyer = buyerRes[0];

        // Ensure buyer has enough points
        if (buyer.points < price) {
            return NextResponse.json({ error: 'Insufficient points' }, { status: 400 });
        }

        // Update buyer points
        await db.update(UserSchema).set({ points: buyer.points - price }).where(eq(UserSchema.emailAddress, buyerEmail));

        // Update seller points
        const sellerRes = await db.select().from(UserSchema).where(eq(UserSchema.emailAddress, sellerEmail));
        if (sellerRes.length > 0) {
             await db.update(UserSchema).set({ points: (sellerRes[0].points || 0) + price }).where(eq(UserSchema.emailAddress, sellerEmail));
        }

        // Log transaction history
        await db.insert(TransactionHistory).values({
            buyerEmail,
            sellerEmail,
            courseId,
            pointsTransferred: price
        });
        
        // Add to course members
        await db.insert(CourseMembers).values({
            courseId: courseId,
            userEmail: buyerEmail
        });

        return NextResponse.json({ message: 'Course purchased successfully', newBalance: buyer.points - price, purchased: true }, { status: 200 });

    } catch(e) {

        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
