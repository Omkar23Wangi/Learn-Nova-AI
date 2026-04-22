import { NextResponse } from 'next/server';
import { db } from '@/configs/db';
import { TransactionHistory, CourseListSchema } from '@/configs/schema';
import { eq, or, desc } from 'drizzle-orm';

export async function GET(req) {
    try {
        const { searchParams } = new URL(req.url);
        const email = searchParams.get('email');
        if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 });

        const history = await db.select({
             id: TransactionHistory.id,
             buyerEmail: TransactionHistory.buyerEmail,
             sellerEmail: TransactionHistory.sellerEmail,
             courseId: TransactionHistory.courseId,
             pointsTransferred: TransactionHistory.pointsTransferred,
             createdAt: TransactionHistory.createdAt,
             courseName: CourseListSchema.courseName
        })
        .from(TransactionHistory)
        .leftJoin(CourseListSchema, eq(TransactionHistory.courseId, CourseListSchema.courseId))
        .where(
             or(eq(TransactionHistory.buyerEmail, email), eq(TransactionHistory.sellerEmail, email))
        );

        // Sort descending locally to avoid complex dialect desc imports
        const sortedHistory = history.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
        
        return NextResponse.json({ transactions: sortedHistory }, { status: 200 });
    } catch(e) {

        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
