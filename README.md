# ASTRONET - St. Joseph's Astrophysical Society Platform

A comprehensive cosmic-themed web platform for the St. Joseph's Astrophysical Society (SAPS) built with Next.js, featuring authentication, admin dashboard, and dynamic content management.

## 🌟 Features

- **Dual Authentication**: Google OAuth and traditional email/password login
- **Cosmic UI Design**: Dark space theme with purple/blue glowing accents and animated starfield
- **Public Pages**:
  - Home page with hero section
  - Telescope gallery with category filtering
  - Upcoming events with registration
  - Student educational videos
  - Observational learning resources
  
- **Admin Dashboard**:
  - Gallery image upload and management
  - Event creation and editing
  - Learning content management
  - Protected routes with role-based access

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- MySQL database
- Google OAuth credentials (optional, for Google sign-in)

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Create a `.env.local` file in the root directory:
   ```env
   DATABASE_URL="mysql://user:password@localhost:3306/astronet"
   NEXTAUTH_SECRET="your-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   ADMIN_EMAILS="admin@example.com,another@admin.com"
   ```

3. **Set up the database**:
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 🎨 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom cosmic theme
- **Database**: MySQL with Prisma ORM
- **Authentication**: NextAuth.js (Google OAuth + Credentials)
- **UI Components**: Custom React components

## 📁 Project Structure

```
astronet/
├── app/
│   ├── api/              # API routes
│   ├── admin/            # Admin dashboard pages
│   ├── (public pages)    # Gallery, Events, Videos, Learning
│   └── layout.tsx        # Root layout
├── components/           # Reusable components
├── lib/                  # Utilities (Prisma client, etc.)
├── prisma/               # Database schema
└── public/               # Static assets
```

## 🔐 Admin Access

Users listed in the `ADMIN_EMAILS` environment variable will automatically have admin privileges. Admins can:
- Upload gallery images
- Create and manage events
- Add learning resources

## 🌌 Design Philosophy

The platform features a cosmic design with:
- Animated starfield background with three layers of twinkling stars
- Purple and blue gradient accents
- Glass-morphism cards with subtle transparency
- Smooth hover effects and transitions
- Responsive design for all screen sizes

## 📝 License

© 2025 ASTRONET. All rights reserved.

## 🤝 Contributing

This is a project for St. Joseph's Astrophysical Society. For contributions or questions, please contact the SAPS administrators.
