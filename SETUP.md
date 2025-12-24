# ASTRONET Setup Guide

## Step 1: Install Dependencies

Open a **new terminal/PowerShell window** (to ensure Node.js PATH is loaded) and run:

```bash
cd c:\Users\sreek\Desktop\projects\astronet\Astronet
npm install
```

This will install all required packages including Next.js, React, Prisma, NextAuth, and Tailwind CSS.

## Step 2: Set Up MySQL Database

1. **Install MySQL** if not already installed:
   - Download from: https://dev.mysql.com/downloads/mysql/
   - Or use XAMPP: https://www.apachefriends.org/

2. **Create the database**:
   ```sql
   CREATE DATABASE astronet;
   ```

3. **Update `.env.local`** with your MySQL credentials:
   ```env
   DATABASE_URL="mysql://root:your_password@localhost:3306/astronet"
   ```

## Step 3: Initialize the Database

Run Prisma migrations to create all tables:

```bash
npx prisma generate
npx prisma db push
```

This creates the tables for Users, Gallery, Events, and Learning resources.

## Step 4: Configure Admin Access

Edit `.env.local` and add your email to the admin list:

```env
ADMIN_EMAILS="your.email@gmail.com,another@admin.com"
```

Users with these emails will have admin privileges.

## Step 5: Set Up Google OAuth (Optional)

If you want Google sign-in:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Secret to `.env.local`:
   ```env
   GOOGLE_CLIENT_ID="your-client-id.apps.googleusercontent.com"
   GOOGLE_CLIENT_SECRET="your-client-secret"
   ```

## Step 6: Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site!

## Step 7: Create Your First Admin User

1. Go to `http://localhost:3000/register`
2. Register with one of the emails you added to `ADMIN_EMAILS`
3. Sign in at `http://localhost:3000/login`
4. You should now see the "Admin" link in the navigation

## Step 8: Test Admin Functions

- **Upload an image**: Go to Admin → Gallery
- **Create an event**: Go to Admin → Events
- **Add learning content**: Go to Admin → Learning

## Next Steps

- **Build for production**: `npm run build`
- **Start production server**: `npm start`
- **Deploy to Vercel**: Connect your GitHub repo to Vercel for automatic deployments

## Troubleshooting

### "Command not found" errors
- Close and reopen your terminal/PowerShell
- Or restart your computer to refresh environment variables

### Database connection errors
- Verify MySQL is running
- Check your DATABASE_URL in `.env.local`
- Ensure the database `astronet` exists

### Build errors
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Run `npx prisma generate` again

## Common Commands

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Prisma commands
npx prisma studio              # Open database GUI
npx prisma db push             # Push schema changes
npx prisma migrate dev         # Create migration
npx prisma generate            # Regenerate Prisma client
```
