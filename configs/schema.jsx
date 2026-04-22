import { boolean, integer, json, pgTable, serial, varchar, timestamp } from "drizzle-orm/pg-core";

export const CourseListSchema=pgTable('CourseListSchema',{
    id:serial('id').primaryKey(),
    courseId:varchar('courseId').notNull(),
    courseName:varchar('courseName').notNull(),
    category:varchar('category').notNull(),
    level:varchar('level').notNull(),
    includeVideo:varchar('includeVideo').default('Yes'),
    courseOutput:json('courseOutput').notNull(),
    createdBy:varchar('createdBy').notNull(),
    userName:varchar('userName'),
    userProfileImage:varchar('userProfileImage'),
    coverImage:varchar('coverImage').default('/book.jpg'),
    publish:boolean('publish').default(false),
    Globalpublish:boolean('Globalpublish').default(false),
    createdAt: timestamp('createdAt').defaultNow(),
    language: varchar('language').default('en'),
    price: integer('price').default(0)

})

export const ChapterListSchema=pgTable('ChapterListSchema',{
    id:serial('id').primaryKey(),
    courseId:varchar('courseId').notNull(),
    chapterId:integer('chapterId').notNull(),
    content:json('content').notNull(),
    videoId:varchar('videoId').notNull()
})

export const UserSchema=pgTable('users',{
    id:serial('id').primaryKey(),
    userName:varchar('userName').notNull(),
    emailAddress:varchar('emailAddress').notNull().unique(),
    points:integer('points').default(200),
    accountType:varchar('accountType').default('free'),
    subscriptiondate:varchar('subscriptiondate').default(null)
})

export const CourseMembers = pgTable('CourseMembers', {
    id: serial('id').primaryKey(),
    courseId: varchar('courseId').notNull(),
    userEmail: varchar('userEmail').notNull(),
    createdAt: timestamp('createdAt').defaultNow()
});

export const TransactionHistory = pgTable('TransactionHistory', {
    id: serial('id').primaryKey(),
    buyerEmail: varchar('buyerEmail').notNull(),
    sellerEmail: varchar('sellerEmail').notNull(),
    courseId: varchar('courseId').notNull(),
    pointsTransferred: integer('pointsTransferred').notNull(),
    createdAt: timestamp('createdAt').defaultNow()
});