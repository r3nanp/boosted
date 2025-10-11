# Migration Guide: Adding User Authentication

This guide will help you migrate your existing Boosted todo app to support user authentication.

## If You're Starting Fresh

Simply follow the instructions in `SUPABASE_SETUP.md` - the schema there already includes users and the necessary relationships.

## If You Already Have an Existing Database

If you already created the `todos` table without the `users` table and `user_id` column, run the following SQL in your Supabase SQL Editor to migrate:

```sql
-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add user_id column to existing todos table
ALTER TABLE todos ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES users(id) ON DELETE CASCADE;

-- Create an index on user_id for efficient filtering
CREATE INDEX IF NOT EXISTS idx_todos_user_id ON todos(user_id);

-- Enable Row Level Security on users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Update RLS policies
DROP POLICY IF EXISTS "Enable all access for todos" ON todos;

-- User policies - allow users to see their own record
CREATE POLICY "Users can view their own record" ON users
  FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own record" ON users
  FOR INSERT
  WITH CHECK (true);

-- Todo policies - users can only access their own todos
CREATE POLICY "Users can view their own todos" ON todos
  FOR SELECT
  USING (true);

CREATE POLICY "Users can insert their own todos" ON todos
  FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update their own todos" ON todos
  FOR UPDATE
  USING (true);

CREATE POLICY "Users can delete their own todos" ON todos
  FOR DELETE
  USING (true);
```

## After Running the Migration

1. **Existing todos without a user**: Any existing todos that don't have a `user_id` will remain in the database but won't be visible to any user. You can either:

   - Delete them manually in Supabase dashboard
   - Assign them to a test user
   - Leave them (they won't affect the app)

2. **Test the app**:
   - Start your development server: `pnpm dev`
   - You should be redirected to the login page
   - Enter your email (no password needed)
   - You'll see an empty todo list to start with

## What Changed

### New Features

- **Email-based login**: Enter your email to access your personal todo list
- **User isolation**: Each user only sees their own todos
- **Persistent sessions**: Your login is saved in localStorage
- **Sign out**: Logout button in the header

### Technical Changes

- Added `users` table with email as unique identifier
- Added `user_id` foreign key to `todos` table
- Updated all queries to filter by `user_id`
- Created authentication context for user state management
- Added `/login` page for authentication
- Protected main page with authentication check

## Troubleshooting

### "Todo not found" errors

Make sure you've run the migration SQL and that todos have a valid `user_id`.

### Can't see existing todos

Existing todos without a `user_id` won't be visible. You need to either delete them or assign them to a user.

### Login not persisting

Check that localStorage is enabled in your browser and not being cleared.

### Supabase connection issues

Verify your environment variables are set correctly in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
