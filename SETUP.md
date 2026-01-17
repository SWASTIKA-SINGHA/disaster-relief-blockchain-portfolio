# Setup Guide

Complete step-by-step guide to set up the Emergency & Disaster Relief Blockchain System.

## Prerequisites

Before you begin, ensure you have:
- Node.js 18 or higher installed
- npm or yarn package manager
- A Supabase account (free tier works fine)

## Step 1: Clone and Install

1. Navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

## Step 2: Set Up Supabase

### Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign in or create a new account
3. Click "New Project"
4. Fill in the project details:
   - **Name**: disaster-relief-blockchain (or any name you prefer)
   - **Database Password**: Create a strong password
   - **Region**: Choose the closest region to your location
5. Click "Create new project" and wait for setup to complete

### Get Your API Credentials

1. Once your project is ready, go to **Settings** (gear icon in sidebar)
2. Click on **API** in the settings menu
3. You'll find two important values:
   - **Project URL**: This is your `VITE_SUPABASE_URL`
   - **anon/public key**: This is your `VITE_SUPABASE_ANON_KEY`

### Database Migration

The database schema is already set up through Supabase migrations. The contact_messages table includes:
- id (uuid, primary key)
- name (text)
- email (text)
- message (text)
- created_at (timestamp)
- read (boolean)

Row Level Security (RLS) is enabled with appropriate policies for public message submission and authenticated admin access.

## Step 3: Configure Environment Variables

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Open `.env` in your text editor

3. Replace the placeholder values with your actual Supabase credentials:
   ```
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-actual-anon-key-here
   ```

**Important**: Never commit the `.env` file to version control. It's already in `.gitignore`.

## Step 4: Run the Development Server

Start the development server:
```bash
npm run dev
```

The application should now be running at `http://localhost:5173`

## Step 5: Test the Application

1. Open your browser and navigate to `http://localhost:5173`
2. Browse through all the sections
3. Test the contact form by submitting a message
4. Check your Supabase dashboard to verify the message was saved

### Verify Database Insertion

1. Go to your Supabase project dashboard
2. Click on **Table Editor** in the sidebar
3. Select the `contact_messages` table
4. You should see your submitted message

## Step 6: Build for Production

When ready to deploy:

```bash
npm run build
```

This creates an optimized production build in the `dist/` directory.

## Troubleshooting

### Issue: "Missing Supabase environment variables"

**Solution**: Ensure your `.env` file exists and contains valid `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` values.

### Issue: Contact form submission fails

**Solutions**:
1. Verify your Supabase credentials are correct
2. Check that the `contact_messages` table exists in your database
3. Ensure RLS policies are properly configured
4. Check browser console for specific error messages

### Issue: Database connection errors

**Solutions**:
1. Verify your Supabase project is active
2. Check that your API keys haven't expired
3. Ensure your internet connection is stable
4. Verify the Supabase URL is correct (should start with `https://`)

### Issue: Build fails

**Solutions**:
1. Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
2. Clear npm cache: `npm cache clean --force`
3. Ensure you're using Node.js 18 or higher: `node --version`

## Viewing Submitted Messages (Admin)

To view submitted messages, you have two options:

### Option 1: Supabase Dashboard
1. Log into your Supabase project
2. Go to **Table Editor**
3. Select `contact_messages` table
4. View all submitted messages

### Option 2: Build an Admin Panel (Future Enhancement)
You can extend this project by adding:
- Admin authentication
- Admin dashboard to view messages
- Mark messages as read/unread
- Reply functionality

## Deployment Options

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Add environment variables in Netlify dashboard
4. Build command: `npm run build`
5. Publish directory: `dist`

### Other Platforms
The production build in `dist/` can be deployed to any static hosting service:
- AWS S3 + CloudFront
- Google Cloud Storage
- Azure Static Web Apps
- GitHub Pages
- Cloudflare Pages

## Environment Variables for Production

When deploying, make sure to set these environment variables in your hosting platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Security Notes

1. **Never expose service_role key**: Only use the anon/public key in frontend code
2. **RLS is critical**: Always keep Row Level Security enabled on database tables
3. **Environment variables**: Keep `.env` file secure and never commit it
4. **HTTPS only**: Always use HTTPS in production
5. **Input validation**: The contact form includes validation, but consider additional server-side validation for production

## Next Steps

Once your application is running:

1. **Customize Content**: Update text, colors, and branding to match your needs
2. **Add Features**: Consider adding blockchain integration, wallet connection, etc.
3. **Admin Panel**: Build an admin interface to manage messages
4. **Analytics**: Add tracking to understand user behavior
5. **SEO**: Optimize meta tags and add sitemap for better search visibility

## Support

If you encounter any issues not covered in this guide:
1. Check the browser console for error messages
2. Review Supabase logs in your project dashboard
3. Ensure all dependencies are up to date
4. Verify your Node.js version is compatible

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

Happy coding!
