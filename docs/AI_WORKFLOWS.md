# 🤖 AI Workflows Documentation

This document explains how the AI-powered features work in Boosted, including the Typebot chat integration and n8n workflow automation.

## 📋 Overview

Boosted integrates with two powerful AI tools to enhance task creation and management:

1. **Typebot** - Interactive chat interface for natural language task creation
2. **n8n** - Workflow automation for AI-enhanced task processing

## 🗣️ Typebot Integration

### What is Typebot?

Typebot is a conversational AI platform that allows you to create chat interfaces without coding. In Boosted, it provides a natural way to create tasks through conversation.

### How It Works

1. **Chat Widget**: A bubble chat widget appears in the bottom-right corner of the app
2. **User Interaction**: Users can click and start a natural conversation
3. **Task Extraction**: Typebot collects task information through guided questions
4. **Data Transmission**: Collected data is sent to the n8n workflow for processing

### Configuration

```typescript
// In your app/page.tsx
<Bubble
  typebot={TYPEBOT_ID} // Your Typebot ID from environment
  apiHost="https://typebot.io" // Typebot API host
  theme={{
    button: { backgroundColor: "#1D1D1D" },
  }}
  prefilledVariables={{
    email: user.email, // Pre-fill user's email
  }}
/>
```

### Environment Variables

Add to your `.env.local`:

```env
NEXT_PUBLIC_TYPEBOT_ID=your-typebot-id-here
```

### Typebot Flow Example

Based on the workflow image, here's how the Typebot conversation typically flows:

1. **Start**: User clicks the chat bubble
2. **Title Collection**:
   - Prompt: "What's this task about?"
   - User types their answer
   - Variable: `todo_title` is set
3. **Description Collection** (optional):
   - Prompt: "Could you describe it better?"
   - User provides more details
   - Variable: `todo_description` is set
4. **Webhook Trigger**: Data is sent to your n8n webhook

## ⚙️ n8n Workflow Automation

### What is n8n?

n8n is a workflow automation tool that connects different services and processes data. In Boosted, it processes the Typebot data and enhances it with AI before creating tasks.

### Workflow Structure

Based on the workflow image, here's the complete n8n workflow:

```mermaid
graph LR
    A[Webhook] --> B[Message Model]
    B --> C{Condition Check}
    C -->|True| D[Search the web]
    C -->|False| E[Message OpenAI model]
    D --> F[Code in JavaScript]
    E --> G[HTTP Request]
    F --> G
    G --> H[Boosted API]
```

### Step-by-Step Breakdown

#### 1. Webhook (Entry Point)

- **Trigger**: Receives POST request from Typebot
- **Data**: Contains `todo_title` and `todo_description`
- **Action**: Passes data to the next node

#### 2. Message Model (Initial Processing)

- **Purpose**: Analyze the incoming task data
- **Action**: Process the title and description
- **Output**: Enhanced understanding of the task

#### 3. Condition Check (Decision Point)

- **Logic**: Determines if web search is needed
- **True Path**: If task needs additional context
- **False Path**: If task is clear and complete

#### 4. Search the web (Context Enhancement)

- **Trigger**: When condition is true
- **Action**: Searches for relevant information
- **Purpose**: Add context and improve task description

#### 5. Code in JavaScript (Data Processing)

- **Purpose**: Process search results
- **Action**: Extract relevant information
- **Output**: Enhanced task data

#### 6. Message OpenAI model (AI Enhancement)

- **Trigger**: When condition is false
- **Action**: Use OpenAI to improve task clarity
- **Purpose**: Enhance task without web search

#### 7. HTTP Request (Final Output)

- **Target**: Your Boosted API endpoint
- **Method**: POST
- **URL**: `https://your-app-domain.com/api/v1/todos`
- **Data**: Final processed task information

### n8n Configuration

#### Webhook Node

```json
{
  "httpMethod": "POST",
  "path": "boosted-todo-webhook",
  "responseMode": "responseNode"
}
```

#### HTTP Request Node

```json
{
  "url": "https://your-app-domain.com/api/v1/todos",
  "method": "POST",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "email": "{{ $json.email }}",
    "title": "{{ $json.enhanced_title }}",
    "description": "{{ $json.enhanced_description }}"
  }
}
```

## 🔧 Setup Instructions

### 1. Create a Typebot

1. Go to [typebot.io](https://typebot.io) and create an account
2. Create a new typebot with this flow:
   - Start node
   - Text input for task title
   - Optional text input for description
   - Webhook node pointing to your n8n workflow

### 2. Set up n8n Workflow

1. Create an n8n account at [n8n.cloud](https://n8n.cloud)
2. Create a new workflow with the nodes shown in the diagram
3. Configure each node according to the specifications above
4. Test the workflow with sample data

### 3. Configure Your App

1. Add your Typebot ID to environment variables
2. Ensure your n8n webhook URL is correct
3. Test the complete flow from chat to task creation

## 📊 Data Flow Example

Here's a complete example of how data flows through the system:

### 1. User Input (Typebot)

```
User: "I need to prepare for the client meeting tomorrow"
```

### 2. Typebot Processing

```json
{
  "todo_title": "Prepare for client meeting",
  "todo_description": "Meeting is tomorrow, need to review materials"
}
```

### 3. n8n Workflow Processing

```json
{
  "original_title": "Prepare for client meeting",
  "original_description": "Meeting is tomorrow, need to review materials",
  "enhanced_title": "Prepare comprehensive presentation for client meeting",
  "enhanced_description": "Review all project materials, prepare presentation slides, and gather relevant data for tomorrow's client meeting. Focus on deliverables and next steps.",
  "email": "user@example.com"
}
```

### 4. Boosted API Call

```json
{
  "email": "user@example.com",
  "title": "Prepare comprehensive presentation for client meeting",
  "description": "Review all project materials, prepare presentation slides, and gather relevant data for tomorrow's client meeting. Focus on deliverables and next steps."
}
```

### 5. Task Created

The task appears in the user's todo list with the enhanced title and description.

## 🚀 Advanced Features

### Custom AI Prompts

You can customize the AI processing by modifying the prompts in your n8n workflow:

```javascript
// Example custom prompt for task enhancement
const prompt = `
Enhance this task to be more specific and actionable:
Title: ${title}
Description: ${description}

Return a JSON object with enhanced_title and enhanced_description.
`;
```

### Conditional Logic

The workflow can include complex conditional logic:

```javascript
// Example condition for web search
const needsSearch =
  description.length < 50 ||
  title.toLowerCase().includes("research") ||
  description.toLowerCase().includes("find");
```

### Error Handling

Include error handling in your n8n workflow:

```javascript
// Example error handling
try {
  const response = await $http.request({
    url: "https://your-api.com/todos",
    method: "POST",
    data: taskData,
  });
  return response.data;
} catch (error) {
  console.error("Failed to create task:", error);
  // Fallback: create task without enhancement
  return await createBasicTask(taskData);
}
```

## 🔍 Troubleshooting

### Common Issues

1. **Typebot not appearing**

   - Check `NEXT_PUBLIC_TYPEBOT_ID` is set correctly
   - Verify the Typebot is published and active

2. **Tasks not being created**

   - Check n8n workflow is active
   - Verify webhook URL is correct
   - Check API endpoint is accessible

3. **Data not flowing correctly**
   - Check n8n workflow execution logs
   - Verify data mapping between nodes
   - Test each node individually

### Debug Tips

1. **Enable n8n execution logs**
2. **Test Typebot webhook separately**
3. **Check browser console for errors**
4. **Verify API responses**

## 📚 Additional Resources

- [Typebot Documentation](https://docs.typebot.io/)
- [n8n Documentation](https://docs.n8n.io/)
- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)

---

This AI workflow system makes Boosted truly intelligent, allowing users to create better, more detailed tasks through natural conversation while leveraging the power of AI to enhance productivity.
