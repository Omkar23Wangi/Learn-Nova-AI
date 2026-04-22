import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { toEmail, userName, courseName, certificateBase64 } = await request.json();

    // Log incoming data for debugging


    // Validate required fields
    if (!toEmail || !userName || !courseName) {

      return NextResponse.json(
        { error: 'Missing required fields: toEmail, userName, courseName' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(toEmail)) {

      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Check if environment variables are set
    console.log('Email config:', {
      email: process.env.NEXT_PUBLIC_NODEMAILER_EMAIL ? 'SET' : 'NOT SET',
      pass: process.env.NODEMAILER_PASS ? 'SET' : 'NOT SET'
    });

    if (!process.env.NEXT_PUBLIC_NODEMAILER_EMAIL || !process.env.NODEMAILER_PASS) {

      return NextResponse.json(
        { error: 'Email configuration is missing. Please check environment variables.' },
        { status: 500 }
      );
    }

    // Dynamic import of nodemailer to avoid issues with Next.js
    const nodemailer = await import('nodemailer');

    // Create transporter using environment variables
    const transporter = nodemailer.default.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true, // use SSL
      auth: {
        user: process.env.NEXT_PUBLIC_NODEMAILER_EMAIL,
        pass: process.env.NODEMAILER_PASS,
      },
    });

    // Verify transporter configuration
    try {
      await transporter.verify();

    } catch (verifyError) {

      return NextResponse.json(
        { error: 'Email server configuration error', details: verifyError.message },
        { status: 500 }
      );
    }

    // Convert base64 to buffer if certificate is provided
    let attachments = [];
    if (certificateBase64) {
      try {
        const buffer = Buffer.from(certificateBase64, 'base64');
        attachments = [
          {
            filename: `${userName}_${courseName}_certificate.jpg`,
            content: buffer,
          }
        ];

      } catch (bufferError) {

        // Continue without attachment if conversion fails
      }
    }

    // Email content for user
    const userMailOptions = {
      from: process.env.NEXT_PUBLIC_NODEMAILER_EMAIL,
      to: toEmail,
      subject: `Congratulations on Completing ${courseName} - LearnNova AI Certificate`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #6a0dad;">Congratulations, ${userName}!</h2>
          <p>You have successfully completed the course <strong>"${courseName}"</strong> on LearnNova AI.</p>
          <p>We're proud of your achievement and dedication to learning.</p>
          <div style="background-color: #f0f0f0; padding: 20px; border-radius: 10px; margin: 20px 0;">
            <p style="margin: 0; font-style: italic;">"Knowledge is power. When you apply it with intent and consistent action, it becomes the force that turns your goals into reality."</p>
            <p style="margin: 10px 0 0 0; text-align: right;">- Omkar Veershaiv Wangi</p>
          </div>
          <p>Your certificate is attached to this email.</p>
          <p>Best wishes,<br/>LearnNova AI<br/>Created by Omkar Veershaiv Wangi</p>
          <hr style="margin: 30px 0;">
          <p style="font-size: 12px; color: #888;">
            This email was sent automatically by LearnNova AI. Please do not reply to this email.
          </p>
        </div>
      `,
      attachments,
    };

    // Send email to user

    const userInfo = await transporter.sendMail(userMailOptions);


    // Send notification email to admin
    const adminMailOptions = {
      from: process.env.NEXT_PUBLIC_NODEMAILER_EMAIL,
      to: process.env.NEXT_PUBLIC_NODEMAILER_EMAIL, // Admin email
      subject: `Certificate Downloaded - ${userName} completed ${courseName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #6a0dad;">Certificate Download Notification</h2>
          <p><strong>Master Omkar,</strong></p>
          <p>The user <strong>${userName}</strong> has completed the course <strong>"${courseName}"</strong> and downloaded the certificate.</p>
          <p><strong>User Details:</strong></p>
          <ul>
            <li>Name: ${userName}</li>
            <li>Email: ${toEmail}</li>
            <li>Course: ${courseName}</li>
            <li>Date: ${new Date().toLocaleString()}</li>
          </ul>
          <p>Best regards,<br/>LearnNova AI System</p>
          <hr style="margin: 30px 0;">
          <p style="font-size: 12px; color: #888;">
            This is an automated notification from LearnNova AI.
          </p>
        </div>
      `,
    };

    // Send email to admin

    const adminInfo = await transporter.sendMail(adminMailOptions);


    return NextResponse.json({ 
      success: true, 
      message: 'Certificate email sent successfully to user and notification sent to admin',
      messageId: userInfo.messageId 
    });
  } catch (error) {

    return NextResponse.json(
      { error: 'Failed to send certificate email', details: error.message, stack: error.stack },
      { status: 500 }
    );
  }
}