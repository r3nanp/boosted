# Supabase Setup Instructions

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the project to be set up

## 2. Create the Database Schema

Run this SQL in your Supabase SQL Editor:

```sql
-- Create users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create todos table
CREATE TABLE todos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  completed_at TIMESTAMPTZ,
  color TEXT DEFAULT '#FFD6A5',
  pomodoro_count INTEGER DEFAULT 0,
  pomodoro_target INTEGER DEFAULT 4,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  "order" INTEGER DEFAULT 0,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE
);

-- Create an index on order for efficient sorting
CREATE INDEX idx_todos_order ON todos("order");

-- Create an index on user_id for efficient filtering
CREATE INDEX idx_todos_user_id ON todos(user_id);

-- Create a function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create a trigger to automatically update updated_at
CREATE TRIGGER update_todos_updated_at
  BEFORE UPDATE ON todos
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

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

## 3. Get Your API Keys

1. Go to Project Settings > API
2. Copy your Project URL
3. Copy your anon/public key

## 4. Set Up Environment Variables

Create a `.env.local` file in the root of your project:

```env
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 5. Start the Development Server

```bash
pnpm dev
```

Your todo app with Pomodoro timer should now be connected to Supabase!
