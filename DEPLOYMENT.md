# 🚀 Deployment Guide

This guide covers deploying Boosted to production, including all the AI workflow integrations.

## 📋 Prerequisites

Before deploying, ensure you have:

- ✅ Supabase project set up with database schema
- ✅ Typebot created and configured (optional)
- ✅ n8n workflow set up (optional)
- ✅ Domain name ready for deployment
- ✅ Environment variables prepared

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

Vercel provides seamless deployment for Next.js applications with built-in support for environment variables and API routes.

#### 1. Prepare for Deployment

```bash
# Ensure your app builds successfully
pnpm build

# Test the production build locally
pnpm start
```

#### 2. Deploy to Vercel

1. **Connect your repository**:

   - Go to [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will auto-detect it's a Next.js app

2. **Configure environment variables**:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   NEXT_PUBLIC_TYPEBOT_ID=your-typebot-id
   ```

3. **Deploy**:
   - Click "Deploy" and wait for the build to complete
   - Your app will be available at `https://your-app.vercel.app`

#### 3. Configure Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Add your custom domain
3. Update your DNS records as instructed
4. SSL certificate will be automatically provisioned

## 🔧 Production Configuration

### Environment Variables

Create a production `.env.local`:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_TYPEBOT_ID=your-typebot-id
```

### Supabase Production Setup

1. **Enable Row Level Security**:

   ```sql
   -- Ensure RLS is enabled
   ALTER TABLE users ENABLE ROW LEVEL SECURITY;
   ALTER TABLE todos ENABLE ROW LEVEL SECURITY;
   ```

2. **Update RLS Policies**:

   ```sql
   -- Drop existing policies
   DROP POLICY IF EXISTS "Users can view their own todos" ON todos;
   DROP POLICY IF EXISTS "Users can insert their own todos" ON todos;
   DROP POLICY IF EXISTS "Users can update their own todos" ON todos;
   DROP POLICY IF EXISTS "Users can delete their own todos" ON todos;

   -- Create secure policies
   CREATE POLICY "Users can view their own todos" ON todos
     FOR SELECT USING (user_id = (SELECT id FROM users WHERE email = auth.jwt() ->> 'email'));

   CREATE POLICY "Users can insert their own todos" ON todos
     FOR INSERT WITH CHECK (user_id = (SELECT id FROM users WHERE email = auth.jwt() ->> 'email'));

   CREATE POLICY "Users can update their own todos" ON todos
     FOR UPDATE USING (user_id = (SELECT id FROM users WHERE email = auth.jwt() ->> 'email'));

   CREATE POLICY "Users can delete their own todos" ON todos
     FOR DELETE USING (user_id = (SELECT id FROM users WHERE email = auth.jwt() ->> 'email'));
   ```

3. **Configure CORS**:
   - Go to Supabase Dashboard > Settings > API
   - Add your production domain to allowed origins

### n8n Production Setup

1. **Update Webhook URLs**:

   - Change webhook URLs from localhost to your production domain
   - Update the HTTP Request node to point to your production API

2. **Configure Production n8n**:

   ```bash
   # Set environment variables
   export N8N_BASIC_AUTH_ACTIVE=true
   export N8N_BASIC_AUTH_USER=admin
   export N8N_BASIC_AUTH_PASSWORD=your-secure-password
   export WEBHOOK_URL=https://your-n8n-domain.com
   ```

3. **Deploy n8n**:
   ```bash
   # Using Docker
   docker run -it --rm \
     --name n8n \
     -p 5678:5678 \
     -v ~/.n8n:/home/node/.n8n \
     -e N8N_BASIC_AUTH_ACTIVE=true \
     -e N8N_BASIC_AUTH_USER=admin \
     -e N8N_BASIC_AUTH_PASSWORD=your-password \
     n8nio/n8n
   ```

### Typebot Production Setup

1. **Update Webhook URLs**:

   - Change the webhook URL in your Typebot to point to your production n8n instance

2. **Configure Custom Domain** (Optional):
   - Set up a custom domain for your Typebot
   - Update CORS settings if needed

## 🔒 Security Considerations

### API Security

1. **Rate Limiting**:

   ```typescript
   // Add rate limiting to your API routes
   import { rateLimit } from "express-rate-limit";

   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100, // limit each IP to 100 requests per windowMs
   });
   ```

2. **Input Validation**:

   ```typescript
   // Already implemented with Zod, but ensure all endpoints have validation
   const schema = z.object({
     email: z.email(),
     title: z.string().min(1).max(200),
     description: z.string().max(1000),
   });
   ```

3. **CORS Configuration**:
   ```typescript
   // In your API routes
   const corsHeaders = {
     "Access-Control-Allow-Origin": "https://your-domain.com",
     "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
     "Access-Control-Allow-Headers": "Content-Type, Authorization",
   };
   ```

### Data Security

1. **Environment Variables**:

   - Never commit sensitive data to version control
   - Use secure secret management in production

2. **Database Security**:

   - Enable RLS on all tables
   - Use least-privilege access patterns
   - Regular security audits

3. **HTTPS**:
   - Always use HTTPS in production
   - Configure proper SSL certificates

## 📊 Monitoring & Analytics

### Error Tracking

1. **Sentry Integration**:

   ```bash
   pnpm add @sentry/nextjs
   ```

   ```typescript
   // sentry.client.config.ts
   import * as Sentry from "@sentry/nextjs";

   Sentry.init({
     dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
   });
   ```

2. **Logging**:
   ```typescript
   // Add structured logging
   console.log("API Request", {
     method: req.method,
     url: req.url,
     timestamp: new Date().toISOString(),
     user: user?.email,
   });
   ```

### Performance Monitoring

1. **Vercel Analytics**:

   ```bash
   pnpm add @vercel/analytics
   ```

2. **Core Web Vitals**:
   - Monitor using Vercel's built-in analytics
   - Set up alerts for performance degradation

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"

      - name: Setup pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Run tests
        run: pnpm test

      - name: Build application
        run: pnpm build
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}
          NEXT_PUBLIC_TYPEBOT_ID: ${{ secrets.NEXT_PUBLIC_TYPEBOT_ID }}

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: "--prod"
```

## 🚨 Troubleshooting

### Common Deployment Issues

1. **Build Failures**:

   - Check all environment variables are set
   - Ensure all dependencies are in package.json
   - Verify TypeScript compilation

2. **Runtime Errors**:

   - Check browser console for client-side errors
   - Monitor server logs for API errors
   - Verify database connections

3. **Performance Issues**:
   - Enable Next.js Image Optimization
   - Implement proper caching strategies
   - Monitor bundle size

### Debug Commands

```bash
# Check build locally
pnpm build && pnpm start

# Analyze bundle size
pnpm add -D @next/bundle-analyzer

# Check environment variables
echo $NEXT_PUBLIC_SUPABASE_URL

# Test API endpoints
curl -X GET "https://your-domain.com/api/v1/todos?email=test@example.com"
```

## 📈 Post-Deployment Checklist

- [ ] All environment variables configured
- [ ] Database schema applied
- [ ] RLS policies enabled
- [ ] CORS configured
- [ ] SSL certificate active
- [ ] n8n workflow updated with production URLs
- [ ] Typebot webhook updated
- [ ] Error tracking configured
- [ ] Performance monitoring active
- [ ] Backup strategy implemented
- [ ] Documentation updated

---

Your Boosted app is now ready for production! 🚀

Remember to monitor performance, keep dependencies updated, and maintain security best practices as your application grows.
