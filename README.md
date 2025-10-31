# DevLibrary

A sleek, minimal web application where developers can discover and share useful resources — curated by category and reviewed by an admin.

## Features

- 🎨 **Modern Design**: Clean, borderful UI with soft shadows and muted neutral colors
- 🌙 **Dark Theme**: Sleek dark interface optimized for developer workflows
- 📚 **Categorized Resources**: Browse resources by Frontend, Backend, Fullstack, DevOps, Design, Tools, and Learning
- ✨ **Smooth Animations**: Powered by Framer Motion
- 🔐 **Admin Dashboard**: Curate and manage resources with authentication
- 📱 **Responsive**: Works beautifully on all devices
- 🚀 **Modal Interface**: Quick resource submission without page navigation

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui (customized)
- **Animations**: Framer Motion
- **Backend**: Supabase (Authentication + Database)
- **Form Validation**: React Hook Form + Zod

## Getting Started

### Prerequisites

- Node.js 18+ and pnpm
- A Supabase account

### Setup

1. **Clone the repository**

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up Supabase**

   Create a new project on [Supabase](https://supabase.com) and run this SQL to create the resources table:

   ```sql
   CREATE TABLE resources (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     name TEXT NOT NULL,
     category TEXT NOT NULL,
     subcategory TEXT,
     description TEXT NOT NULL,
     url TEXT NOT NULL,
     tags TEXT[] DEFAULT '{}',
     status TEXT NOT NULL CHECK (status IN ('pending', 'approved')),
     created_at TIMESTAMPTZ DEFAULT NOW()
   );

   -- Enable Row Level Security
   ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

   -- Allow public read access to approved resources
   CREATE POLICY "Public can view approved resources"
     ON resources FOR SELECT
     USING (status = 'approved');

   -- Allow authenticated users to insert resources
   CREATE POLICY "Authenticated users can insert resources"
     ON resources FOR INSERT
     WITH CHECK (true);

   -- Allow authenticated users (admin) to update and delete
   CREATE POLICY "Authenticated users can update resources"
     ON resources FOR UPDATE
     USING (true);

   CREATE POLICY "Authenticated users can delete resources"
     ON resources FOR DELETE
     USING (true);
   ```

4. **Configure environment variables**

   Copy `.env.local.example` to `.env.local` and add your Supabase credentials:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Create an admin user**

   In your Supabase dashboard, go to Authentication → Users and create a new user with email/password. This will be your admin account.

6. **Run the development server**
   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to see the app.

## Usage

### For Users

1. **Browse Resources**: View all approved resources on the home page
2. **Filter by Category**: Click category tabs to filter resources
3. **View Details**: Click any resource card to see full details
4. **Add Resource**: Click "Add Resource" to open a modal and submit new resources for review

### For Admins

1. Navigate to `/admin`
2. Sign in with your admin credentials
3. **Review Pending Resources**: See all submitted resources
4. **Approve/Reject**: Approve resources to make them visible on the main page
5. **Edit Categories**: Update resource categories and subcategories
6. **Delete Resources**: Remove unwanted resources

## Project Structure

```
devlibrary/
├── src/
│   ├── app/
│   │   ├── admin/          # Admin dashboard
│   │   └── page.tsx        # Home page
│   ├── components/
│   │   ├── ui/             # shadcn components (customized)
│   │   ├── header.tsx      # App header
│   │   ├── add-resource-modal.tsx # Add resource modal
│   │   ├── resource-card.tsx
│   │   ├── category-filter.tsx
│   │   └── theme-provider.tsx
│   └── lib/
│       ├── supabase/       # Supabase clients
│       └── types/          # TypeScript types
└── ...
```

## Customization

### Colors

Edit `src/app/globals.css` to change the color scheme. The app uses CSS variables for theming.

### Categories

Edit the `categories` array in:
- `src/lib/types/database.ts`
- `src/components/add-resource-modal.tsx`
- `src/app/admin/page.tsx`

## Deployment

This app can be deployed to Netlify, Vercel, or any platform supporting Next.js.

### Deploy to Netlify

```bash
pnpm build
```

The app is configured with `netlify.toml` for easy deployment.

## License

MIT
