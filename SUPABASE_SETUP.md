# Supabase Setup Instructions

## 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the project to be set up

## 2. Create the Database Schema

Run this SQL in your Supabase SQL Editor:

```sql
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
  "order" INTEGER DEFAULT 0
);

-- Create an index on order for efficient sorting
CREATE INDEX idx_todos_order ON todos("order");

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

-- Create a policy that allows all operations for now
-- (In production, you'd want to add authentication and user-specific policies)
CREATE POLICY "Enable all access for todos" ON todos
  FOR ALL
  USING (true)
  WITH CHECK (true);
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
