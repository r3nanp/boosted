# 🚀 Boosted - AI-Powered Todo & Pomodoro App

A modern, intelligent todo application that combines the power of AI workflows with beautiful design. Create tasks through natural conversation, manage them with a Pomodoro timer, and boost your productivity with automated workflows.

![Boosted App](https://img.shields.io/badge/Status-Live-brightgreen)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Supabase](https://img.shields.io/badge/Supabase-Database-green)

## ✨ Key Features

### 🤖 AI-Powered Task Creation

- **Typebot Integration**: Create tasks through natural conversation using the embedded Typebot chat
- **n8n Workflows**: Automated task processing with web search and AI enhancement
- **Smart Task Parsing**: AI extracts title and description from your natural language

### 🔐 User Management

- **Email Authentication**: Simple email-based login, no password required
- **Personal Workspaces**: Each user has their own private todo list
- **Persistent Sessions**: Login state saved across browser sessions

### 🎨 Beautiful Interface

- **Modern Design**: Sleek card-based UI inspired by Apple Notes and Google Keep
- **Smooth Animations**: Powered by Framer Motion for delightful interactions
- **Dark Mode**: Automatic dark theme with beautiful color schemes
- **Responsive**: Works perfectly on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites

- **Node.js 18+** and **pnpm** installed
- **Supabase account** (free tier works great!)
- **Typebot account** (required, for AI chat features)
- **n8n account** (required, for workflow automation)

### Quick Setup

1. **Clone and install dependencies**

```bash
git clone <repository-url>
cd boosted
pnpm install
```

2. **Configure Supabase**

   - Create a new project at [supabase.com](https://supabase.com)
   - Run the SQL schema from `SUPABASE_SETUP.md`
   - Get your Project URL and anon key from Project Settings > API

3. **Set up environment variables**

Create a `.env.local` file:

```env
# Required
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_TYPEBOT_ID=your-typebot-id
```

4. **Launch the application**

```bash
pnpm dev
```

Visit [http://localhost:3000](http://localhost:3000) and start creating tasks!

## 🤖 AI Workflow Integration

### Typebot Chat Integration

The app includes an embedded Typebot chat widget that allows users to create tasks through natural conversation:

```typescript
// Chat widget configuration
<Bubble
  typebot={TYPEBOT_ID}
  apiHost="https://typebot.io"
  theme={{ button: { backgroundColor: "#1D1D1D" } }}
  prefilledVariables={{ email: user.email }}
/>
```

<img src=".github/images/typebot.png" alt="Typebot">

**Features:**

- Natural language task creation
- Context-aware conversation
- Automatic user identification
- Seamless integration with the main app

### n8n Workflow Automation

The n8n workflow processes tasks from the Typebot chat and enhances them with AI:

<img src=".github/images/n8n.png" alt="n8n">

**Workflow Features:**

- **Smart Task Enhancement**: AI analyzes and improves task descriptions
- **Web Search Integration**: Automatically searches for relevant context
- **Conditional Processing**: Different paths based on task complexity
- **API Integration**: Direct connection to Boosted's REST API

## 🛠️ Tech Stack

### Frontend

- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **State Management**: React Query + Context API
- **Icons**: Lucide React
- **Language**: TypeScript

### Backend & Database

- **Database**: Supabase (PostgreSQL)
- **Authentication**: Custom email-based auth
- **API**: Next.js API Routes with Zod validation
- **Real-time**: Supabase real-time subscriptions

### AI & Automation

- **Chat Interface**: Typebot
- **Workflow Automation**: n8n
- **AI Processing**: OpenAI GPT models
- **Web Search**: Integrated search APIs

## 📊 API Documentation

### REST Endpoints

#### Get User's Todos

```http
GET /api/v1/todos?email=user@example.com
```

#### Create New Todo

```http
POST /api/v1/todos
Content-Type: application/json

{
  "email": "user@example.com",
  "title": "Complete project proposal",
  "description": "Write and review the Q1 project proposal"
}
```

#### Update Todo

```http
PUT /api/v1/todos
Content-Type: application/json

{
  "email": "user@example.com",
  "id": "todo-uuid",
  "title": "Updated title",
  "description": "Updated description"
}
```

### n8n Webhook Integration

Your n8n workflow can send tasks to Boosted using this webhook:

```http
POST https://your-app-domain.com/api/v1/todos
Content-Type: application/json

{
  "email": "user@example.com",
  "title": "AI-generated task title",
  "description": "Enhanced task description with context"
}
```

## 📝 Database Schema

### Users Table

```sql
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Todos Table

```sql
CREATE TABLE todos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  "order" INTEGER DEFAULT 0
);
```

## 🎯 Usage Examples

### Creating Tasks via Chat

1. Click the chat bubble in the bottom-right corner
2. Start a conversation: "I need to prepare for the client meeting tomorrow"
3. The AI will ask for clarification and create a structured task
4. The task automatically appears in your todo list

### Manual Task Creation

1. Click "Create New Task" button
2. Fill in title and description
3. The task is saved and ready for use

## 🔧 Development

### Available Scripts

```bash
# Development server with Turbopack
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Lint code
pnpm lint

# Format code
pnpm format
```

### Project Structure

```
boosted/
├── app/                    # Next.js App Router
│   ├── api/v1/todos/      # REST API endpoints
│   ├── login/             # Authentication page
│   └── page.tsx           # Main application
├── components/            # Reusable UI components
│   ├── TodoCard.tsx       # Todo display component
│   ├── UpsertTodo.tsx     # Create/edit form
│   └── TodoModal.tsx      # Modal wrapper
├── hooks/                 # Custom React hooks
│   └── useTodos.ts        # Todo management hooks
├── lib/                   # Utilities and configurations
│   ├── auth-context.tsx   # User authentication
│   ├── queries/           # Database query functions
│   └── supabase/          # Database client and types
└── public/                # Static assets
```

## 🔮 Roadmap

### ✅ Completed

- [x] Email-based authentication
- [x] Personal todo lists
- [x] REST API with validation
- [x] Typebot chat integration
- [x] n8n workflow automation
- [x] Responsive design
- [x] Dark mode theme

### 📋 Planned

- [ ] Statistics and analytics dashboard
- [ ] Daily/weekly productivity reports
- [ ] Sound notifications for Pomodoro
- [ ] Export/import functionality
- [ ] Mobile app (React Native)
- [ ] Team collaboration features
- [ ] Advanced AI task prioritization

## 🤝 Contributing

We welcome contributions!

### Development Setup

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and add tests
4. Run linting: `pnpm lint`
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📚 Documentation

- **[AI Workflows Guide](docs/AI_WORKFLOWS.md)** - Complete guide to Typebot and n8n integration
- **[API Documentation](docs/API.md)** - Detailed API reference with examples
- **[Supabase Setup](SUPABASE_SETUP.md)** - Database schema and configuration

## 📞 Support

- **Documentation**: Check the `/docs` folder for detailed guides
- **Issues**: Report bugs and request features on GitHub Issues
- **Discussions**: Join our community discussions for help and ideas

---

**Ready to boost your productivity?** 🚀 Start by signing in with your email and experience the future of task management!

Made with ❤️ and lots of ☕
