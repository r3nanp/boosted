# PomoTodo - Focus with Pomodoro

A beautiful, modern todo app with integrated Pomodoro timer, inspired by pomofocus with a sleek card-based UI like Apple Notes and Google Keep. Built with Next.js, Supabase, and Framer Motion.

## ✨ Features

- 🔐 **Email Authentication** - Simple email-based login, no password needed
- 👤 **Personal Todo Lists** - Each user has their own private todo list
- 🍅 **Pomodoro Timer** - 25-minute focus sessions with automatic short and long breaks
- ✅ **Beautiful Todo Cards** - Color-coded cards with smooth animations
- 📊 **Progress Tracking** - Track pomodoros completed per task
- 🎯 **Focus Mode** - Select a task to work on with the timer
- 🔄 **Real-time Sync** - Changes sync instantly across all devices
- 🌙 **Dark Mode** - Automatic dark mode support
- 📱 **Responsive Design** - Works beautifully on all devices

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and pnpm installed
- A Supabase account (free tier works great!)

### Installation

1. **Clone and install dependencies**

```bash
pnpm install
```

2. **Set up Supabase**

   - Go to [supabase.com](https://supabase.com) and create a new project
   - Wait for the project to be ready
   - Go to the SQL Editor and run the SQL from `SUPABASE_SETUP.md`
   - Get your Project URL and anon key from Project Settings > API

3. **Configure environment variables**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

4. **Run the development server**

```bash
pnpm dev
```

5. **Open your browser and sign in**

Navigate to [http://localhost:3000](http://localhost:3000) and you'll be redirected to the login page. Enter your email to create an account and access your personal todo list.

## 🎨 Features Explained

### Pomodoro Timer

- **Focus Mode**: 25 minutes of concentrated work
- **Short Break**: 5 minutes to recharge
- **Long Break**: 15 minutes after every 4 pomodoros
- Auto-switches between modes
- Beautiful progress ring animation
- Counts completed pomodoros

### Todo Cards

- **Color Selection**: Choose from 8 beautiful pastel colors
- **Pomodoro Targets**: Set how many pomodoros each task needs
- **Progress Tracking**: Visual progress bar and percentage
- **Drag to Reorder**: (Coming soon)
- **Smart Animations**: Smooth transitions with Framer Motion

### Active Task Selection

- Click any todo card to mark it as active
- Timer shows which task you're working on
- Completed pomodoros automatically increment the active task's counter

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Database**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Language**: TypeScript

## 📝 Database Schema

### Users Table

- `id`: UUID (primary key)
- `email`: Text (unique, required)
- `created_at`: Timestamp

### Todos Table

- `id`: UUID (primary key)
- `user_id`: UUID (foreign key to users)
- `title`: Text (required)
- `description`: Text (optional)
- `completed_at`: Timestamp (null if not completed)
- `color`: Text (hex color)
- `pomodoro_count`: Integer (completed pomodoros)
- `pomodoro_target`: Integer (goal pomodoros)
- `order`: Integer (for sorting)
- `created_at`: Timestamp
- `updated_at`: Timestamp (auto-updated)

> **Note**: If you're migrating from an older version without authentication, see `MIGRATION_GUIDE.md`

## 🔮 Future Enhancements

- [x] User authentication ✨
- [ ] Task categories/tags
- [ ] Statistics and analytics
- [ ] Daily/weekly reports
- [ ] Sound notifications
- [ ] Keyboard shortcuts
- [ ] Drag and drop reordering
- [ ] Export/import data
- [ ] Mobile app (React Native)

## 📄 License

MIT License - feel free to use this project however you'd like!

## 🙏 Acknowledgments

- Inspired by [pomofocus.io](https://pomofocus.io)
- UI inspiration from Apple Notes and Google Keep
- Built with love using modern web technologies

---

Happy focusing! 🎯✨
