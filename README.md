# Smart Bookmark App

A modern bookmark manager built with Next.js 14, Supabase, and Tailwind CSS. The focus of this project is performance, privacy, and creating a smooth, real-time user experience.

## Features

### Authentication
Secure Google OAuth sign-in using Supabase Auth with the PKCE flow.

### Real-time Updates
Bookmarks sync instantly across tabs and devices using Supabase Realtime, with updates filtered per user to ensure privacy.

### Privacy and Security
Row Level Security (RLS) is enforced at the database level so users can only access their own bookmarks.

### Server-Side Rendering
Initial data is fetched on the server to improve performance, reduce loading time, and support SEO.

### User Interface
Clean glass-style design with smooth animations and responsive layouts.

### Responsive Design
Optimized for mobile, tablet, and desktop devices.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database and Authentication**: Supabase
- **Styling**: Tailwind CSS 4 with custom animations
- **Icons**: Lucide React
- **Forms and Validation**: React Hook Form

## Challenges and Solutions

### Authentication State Management

**Challenge**: Managing authentication state between server and client components can cause hydration issues or temporary UI flashes.

**Solution**: Implemented middleware to refresh sessions automatically and used a server component (page.tsx) as the main source of truth for authentication state. Added a dedicated auth/callback route to securely handle OAuth redirects.

### Real-time Data Synchronization

**Challenge**: Updating the UI instantly without full page reloads while keeping user data private.

**Solution**: Supabase Realtime subscriptions are used within BookmarkList, filtering events by user_id to ensure users only receive updates related to their own data.

### Performance and User Experience

**Challenge**: Default loading states can feel abrupt, and empty screens may appear broken to new users.

**Solution**: Implemented Next.js loading.tsx for smoother route transitions, added skeleton loaders for components, and designed a clear empty state to guide first-time users.

### Strong Typing

**Challenge**: Early prototypes used loose typing which made debugging and maintenance harder.

**Solution**: Created strict TypeScript interfaces aligned with the database schema and applied them across components and API calls.

## Deployment

Configured for deployment on Vercel.

1. Connect your GitHub repository to Vercel.
2. Add the following environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Deploy.

## Local Development

1. Clone the repository.
2. Run `npm install`.
3. Create a `.env.local` file with your Supabase credentials.
4. Run `npm run dev` to start the development server.
