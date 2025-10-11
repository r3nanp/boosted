# 📊 API Documentation

Complete documentation for the Boosted API endpoints, including request/response formats, authentication, and integration examples.

## 🔗 Base URL

```
Production: https://your-domain.com/api/v1
Development: http://localhost:3000/api/v1
```

## 🔐 Authentication

Boosted uses email-based authentication. All API requests require the user's email address to identify and authorize operations.

### Authentication Methods

1. **Query Parameter**: `?email=user@example.com` (for GET requests)
2. **Request Body**: Include email in JSON payload (for POST/PUT requests)

## 📋 Todos API

### GET /todos

Retrieve all todos for a specific user.

#### Request

```http
GET /api/v1/todos?email=user@example.com
```

#### Parameters

| Parameter | Type   | Required | Description          |
| --------- | ------ | -------- | -------------------- |
| email     | string | Yes      | User's email address |

#### Response

**Success (200)**:

```json
[
  {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "title": "Complete project proposal",
    "description": "Write and review the Q1 project proposal",
    "completed_at": null,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z",
    "order": 0
  },
  {
    "id": "987fcdeb-51a2-43d1-8765-123456789abc",
    "title": "Review team feedback",
    "description": "Go through all team feedback from last sprint",
    "completed_at": "2024-01-14T16:45:00Z",
    "created_at": "2024-01-14T09:15:00Z",
    "updated_at": "2024-01-14T16:45:00Z",
    "order": 1
  }
]
```

**Error (422)**:

```json
{
  "ok": false,
  "error": "Invalid email format"
}
```

**Error (400)**:

```json
{
  "ok": false,
  "error": "Email is required"
}
```

### POST /todos

Create a new todo for a specific user.

#### Request

```http
POST /api/v1/todos
Content-Type: application/json

{
  "email": "user@example.com",
  "title": "Complete project proposal",
  "description": "Write and review the Q1 project proposal"
}
```

#### Request Body

| Field       | Type   | Required | Description                              |
| ----------- | ------ | -------- | ---------------------------------------- |
| email       | string | Yes      | User's email address                     |
| title       | string | Yes      | Todo title (1-200 characters)            |
| description | string | Yes      | Todo description (up to 1000 characters) |

#### Response

**Success (200)**:

```json
{
  "ok": true,
  "todo": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "title": "Complete project proposal",
    "description": "Write and review the Q1 project proposal",
    "completed_at": null,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T10:30:00Z",
    "order": 0
  }
}
```

**Error (422)**:

```json
{
  "ok": false,
  "error": "Invalid email format, Title is required"
}
```

**Error (500)**:

```json
{
  "ok": false,
  "error": "Failed to create todo"
}
```

### PUT /todos

Update an existing todo for a specific user.

#### Request

```http
PUT /api/v1/todos
Content-Type: application/json

{
  "email": "user@example.com",
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "title": "Updated project proposal",
  "description": "Write, review, and finalize the Q1 project proposal"
}
```

#### Request Body

| Field       | Type          | Required | Description              |
| ----------- | ------------- | -------- | ------------------------ |
| email       | string        | Yes      | User's email address     |
| id          | string (UUID) | Yes      | Todo ID                  |
| title       | string        | Yes      | Updated todo title       |
| description | string        | Yes      | Updated todo description |

#### Response

**Success (200)**:

```json
{
  "ok": true,
  "todo": {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "title": "Updated project proposal",
    "description": "Write, review, and finalize the Q1 project proposal",
    "completed_at": null,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-01-15T11:15:00Z",
    "order": 0
  }
}
```

**Error (400)**:

```json
{
  "ok": false,
  "error": "Todo not found"
}
```

### DELETE /todos

Delete a specific todo for a user.

#### Request

```http
DELETE /api/v1/todos
Content-Type: application/json

{
  "email": "user@example.com",
  "id": "123e4567-e89b-12d3-a456-426614174000"
}
```

#### Request Body

| Field | Type          | Required | Description          |
| ----- | ------------- | -------- | -------------------- |
| email | string        | Yes      | User's email address |
| id    | string (UUID) | Yes      | Todo ID to delete    |

#### Response

**Success (200)**:

```json
{
  "ok": true,
  "message": "Todo deleted successfully"
}
```

**Error (400)**:

```json
{
  "ok": false,
  "error": "Todo not found"
}
```

## 🔄 CORS Support

All endpoints support CORS for cross-origin requests:

```http
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
```

### Preflight Requests

The API supports OPTIONS requests for CORS preflight:

```http
OPTIONS /api/v1/todos
```

**Response**:

```http
HTTP/1.1 200 OK
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS
Access-Control-Allow-Headers: Content-Type, Authorization
Content-Type: application/json

{
  "ok": true
}
```

## 🤖 n8n Integration

### Webhook Endpoint for n8n

Use the POST endpoint to create todos from n8n workflows:

```http
POST https://your-domain.com/api/v1/todos
Content-Type: application/json

{
  "email": "{{ $json.user_email }}",
  "title": "{{ $json.enhanced_title }}",
  "description": "{{ $json.enhanced_description }}"
}
```

### n8n Workflow Example

```javascript
// In your n8n HTTP Request node
{
  "url": "https://your-domain.com/api/v1/todos",
  "method": "POST",
  "headers": {
    "Content-Type": "application/json"
  },
  "body": {
    "email": "{{ $json.email }}",
    "title": "{{ $json.title }}",
    "description": "{{ $json.description }}"
  }
}
```

## 📱 Frontend Integration

### Using Fetch API

```javascript
// Get todos
const getTodos = async (email) => {
  const response = await fetch(
    `/api/v1/todos?email=${encodeURIComponent(email)}`
  );
  if (!response.ok) throw new Error("Failed to fetch todos");
  return response.json();
};

// Create todo
const createTodo = async (email, title, description) => {
  const response = await fetch("/api/v1/todos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, title, description }),
  });
  if (!response.ok) throw new Error("Failed to create todo");
  return response.json();
};

// Update todo
const updateTodo = async (email, id, title, description) => {
  const response = await fetch("/api/v1/todos", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, id, title, description }),
  });
  if (!response.ok) throw new Error("Failed to update todo");
  return response.json();
};

// Delete todo
const deleteTodo = async (email, id) => {
  const response = await fetch("/api/v1/todos", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, id }),
  });
  if (!response.ok) throw new Error("Failed to delete todo");
  return response.json();
};
```

### Using React Query

```javascript
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

// Get todos
const useTodos = (email) => {
  return useQuery({
    queryKey: ["todos", email],
    queryFn: () => getTodos(email),
    enabled: !!email,
  });
};

// Create todo
const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, title, description }) =>
      createTodo(email, title, description),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(["todos", variables.email]);
    },
  });
};

// Update todo
const useUpdateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, id, title, description }) =>
      updateTodo(email, id, title, description),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(["todos", variables.email]);
    },
  });
};

// Delete todo
const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, id }) => deleteTodo(email, id),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(["todos", variables.email]);
    },
  });
};
```

## 🔍 Error Handling

### Error Response Format

All error responses follow this format:

```json
{
  "ok": false,
  "error": "Error message description"
}
```

### HTTP Status Codes

| Status | Description                                         |
| ------ | --------------------------------------------------- |
| 200    | Success                                             |
| 400    | Bad Request (missing required fields, invalid data) |
| 422    | Unprocessable Entity (validation errors)            |
| 500    | Internal Server Error                               |

### Common Error Scenarios

1. **Invalid Email Format**:

   ```json
   {
     "ok": false,
     "error": "Invalid email format"
   }
   ```

2. **Missing Required Fields**:

   ```json
   {
     "ok": false,
     "error": "Email is required, Title is required"
   }
   ```

3. **Todo Not Found**:

   ```json
   {
     "ok": false,
     "error": "Todo not found"
   }
   ```

4. **Database Error**:
   ```json
   {
     "ok": false,
     "error": "Failed to create todo"
   }
   ```

## 🧪 Testing

### Using cURL

```bash
# Get todos
curl -X GET "https://your-domain.com/api/v1/todos?email=test@example.com"

# Create todo
curl -X POST "https://your-domain.com/api/v1/todos" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "title": "Test todo",
    "description": "This is a test todo"
  }'

# Update todo
curl -X PUT "https://your-domain.com/api/v1/todos" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "id": "todo-uuid",
    "title": "Updated test todo",
    "description": "Updated description"
  }'

# Delete todo
curl -X DELETE "https://your-domain.com/api/v1/todos" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "id": "todo-uuid"
  }'
```

### Using Postman

Import this collection:

```json
{
  "info": {
    "name": "Boosted API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get Todos",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{base_url}}/api/v1/todos?email={{email}}",
          "host": ["{{base_url}}"],
          "path": ["api", "v1", "todos"],
          "query": [
            {
              "key": "email",
              "value": "{{email}}"
            }
          ]
        }
      }
    },
    {
      "name": "Create Todo",
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\n  \"email\": \"{{email}}\",\n  \"title\": \"Test todo\",\n  \"description\": \"Test description\"\n}"
        },
        "url": {
          "raw": "{{base_url}}/api/v1/todos",
          "host": ["{{base_url}}"],
          "path": ["api", "v1", "todos"]
        }
      }
    }
  ],
  "variable": [
    {
      "key": "base_url",
      "value": "https://your-domain.com"
    },
    {
      "key": "email",
      "value": "test@example.com"
    }
  ]
}
```

## 📊 Rate Limiting

Currently, the API doesn't implement rate limiting, but it's recommended for production:

```javascript
// Example rate limiting implementation
const rateLimit = require("express-rate-limit");

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: {
    ok: false,
    error: "Too many requests, please try again later.",
  },
});

// Apply to API routes
app.use("/api/v1/", limiter);
```

## 🔒 Security Considerations

1. **Input Validation**: All inputs are validated using Zod schemas
2. **SQL Injection Prevention**: Using Supabase client with parameterized queries
3. **CORS Configuration**: Properly configured for cross-origin requests
4. **Error Handling**: No sensitive information exposed in error messages

## 📈 Performance

- **Database**: Optimized queries with proper indexing
- **Caching**: Consider implementing Redis for frequently accessed data
- **CDN**: Static assets served through CDN
- **Compression**: Enable gzip compression for API responses

---

This API provides a robust foundation for the Boosted todo application with support for both manual and automated task creation through AI workflows.
