# LearnNova AI - AI-Powered Learning Platform
## Developed by Omkar M. VeershaivWangi

LearnNova AI is a cutting-edge educational platform that leverages AI to generate comprehensive, structured courses on any topic. From syllabus creation to deep-dive chapter content with integrated YouTube videos, LearnNova AI simplifies the learning journey through intelligent automation.

## 🚀 Features

- **AI-Powered Syllabus Generation:** Instantly create a multi-chapter course roadmap for any topic or category.
- **Deep-Dive Chapter Content:** Detailed, AI-generated educational content for every chapter, tailored to the chosen language.
- **YouTube Video Integration:** Automatically searches and embeds relevant educational videos for each chapter using the YouTube Data API.
- **Progress Tracking:** An interactive course viewer that tracks your learning journey as you complete chapters.
- **Certificate of Completion:** Earn and download professional, high-quality certificates upon finishing a course.
- **Course Marketplace (Explore):** Publish your own courses or explore community-generated content for a shared learning experience.
- **Point-Based System:** A robust credit system (UserPoints) ensures sustainable AI usage, with a professional tiered plan system.
- **Stunning UI/UX:** Built with a premium glassmorphic dark-mode aesthetic, featuring smooth animations, custom cursors, and responsive layouts.

## 🛠️ Technology Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Authentication:** [Clerk](https://clerk.dev/)
- **Database:** [Neon](https://neon.tech/) (PostgreSQL)
- **ORM:** [Drizzle ORM](https://orm.drizzle.team/)
- **AI Engine:** [Google Gemini AI (Generative AI SDK)](https://ai.google.dev/)
- **Video Search:** [YouTube Data API v3](https://developers.google.com/youtube/v3)
- **Icons & UI:** [Lucide React](https://lucide.dev/), [Shadcn UI](https://ui.shadcn.com/), [Framer Motion](https://www.framer.com/motion/)

## 🔄 User Flow

```mermaid
graph TD
    A[User Sign-in] --> B[Dashboard]
    B --> C[Create Course]
    C --> D[Select Category]
    D --> E[Define Topic & Options]
    E --> F[AI Syllabus Generation]
    F --> G[Course Created & Saved]
    G --> H[Course Viewer]
    H --> I[Chapter Selection]
    I --> J[AI Content & YT Video]
    J --> K[Course Completion]
    K --> L[Generate Certificate]
    G --> M[Publish to Explore]
```

## 🏁 Getting Started

### Prerequisites

- Node.js 18+ 
- NPM / PNPM / Bun


## 📜 Database Overview
The project platform uses Drizzle ORM to manage the Following schemas:
- **CourseList**: Stores core course metadata, syllabus structure, and publication status.
- **Chapters**: Stores detailed AI-generated content for each specific chapter.
- **UserPoints**: Manages user credit balances, transaction history, and subscription tiers.

---

