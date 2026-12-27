# Backend Integration Projects

A collection of mini backend projects focused on **integrating real-world services into Node.js applications**: payments, email, authentication, file storage, caching, queues and webhooks.

Building an API is one skill. Connecting it safely to the services real products depend on is another. This repository documents that second skill through small, focused projects.

---

## Projects

| #  | Project | Integration | Description |
|----|---------|-------------|-------------|
| 01 | [Email Service](./01-email-service) | Nodemailer / Resend | Send transactional emails (welcome, reset password) with templates. |
| 02 | [Google OAuth Login](./02-google-oauth) | OAuth 2.0, Passport.js | Sign in with Google and manage sessions. |
| 03 | [File Upload API](./03-file-upload-s3) | AWS S3 / Cloudinary | Upload, validate and serve files using presigned URLs. |
| 04 | [Payments with Stripe](./04-stripe-payments) | Stripe Checkout | Create checkout sessions and confirm payments. |
| 05 | [Webhook Receiver](./05-webhook-receiver) | Stripe / GitHub webhooks | Verify signatures, handle events and stay idempotent. |
| 06 | [Redis Caching Layer](./06-redis-cache) | Redis | Cache expensive queries and invalidate on writes. |
| 07 | [Background Job Queue](./07-job-queue) | BullMQ + Redis | Offload emails and image processing to workers with retries. |
| 08 | [SMS / OTP Verification](./08-sms-otp) | Twilio | Phone verification with expiring one-time codes. |
| 09 | [Third-party API Wrapper](./09-api-wrapper) | Weather / Maps API | Wrap an external API with caching, retries and rate-limit handling. |
| 10 | [Real-time Notifications](./10-realtime-notifications) | WebSockets / SSE | Push live notifications to connected clients. |
| 11 | [Firebase Auth + Firestore](./11-firebase-auth-firestore) | Firebase | Auth plus Firestore CRUD with security rules. |
| 12 | [Firebase Cloud Functions](./12-firebase-cloud-functions) | Firebase Functions | Function triggered on signup, such as a welcome email. |
| 13 | [Supabase Postgres + RLS](./13-supabase-postgres-rls) | Supabase | Hosted Postgres with row-level security policies. |
| 14 | [Supabase Auth, Storage & Realtime](./14-supabase-auth-storage-realtime) | Supabase | Auth, file storage and a realtime subscription. |
| 15 | [LLM API Wrapper](./15-llm-api-wrapper) | LLM API, streaming | Backend endpoint that calls an LLM and streams the response. |
| 16 | [AI Chat with History](./16-ai-chat-with-history) | LLM API, database | Conversations stored in a database with context trimming. |
| 17 | [RAG Q&A](./17-rag-qa) | Embeddings, pgvector | Q&A over your own documents using vector search. |
| 18 | [Structured Output & Tool Calling](./18-structured-output-tool-calling) | LLM API, Zod | Force JSON output and call functions from model responses. |
| 19 | [AI Rate Limit & Cost Control](./19-ai-rate-limit-cost-control) | Redis, LLM API | Per-user quotas, prompt caching and usage logging. |

---

## Tech Stack

- **Node.js + Express** – Server and routing
- **MongoDB / PostgreSQL** – Data storage
- **Redis** – Caching, rate limiting and queues
- **BullMQ** – Background jobs
- **Stripe, Twilio, Resend, AWS S3** – Third-party services
- **Firebase** – Auth, Firestore and Cloud Functions
- **Supabase** – Postgres, row-level security, auth, storage and realtime
- **pgvector** – Vector search for embeddings
- **LLM APIs** – Streaming, tool calling and structured output
- **Passport.js / OAuth 2.0** – Authentication
- **Zod** – Request and payload validation
- **dotenv** – Environment-based configuration

*The stack varies between individual projects.*

---

## Concepts Covered

| Area | Concepts |
|------|----------|
| Security | Secrets management, webhook signature verification, presigned URLs, OAuth flow |
| Reliability | Retries with backoff, idempotency keys, error handling for third-party failures |
| Performance | Caching strategies, cache invalidation, background processing |
| Architecture | Service layers, config separation, mocking external services in tests |
| BaaS | NoSQL data modelling, security rules, RLS policies, serverless event triggers |
| AI backends | Keeping keys server-side, streaming responses, context and token management |
| Retrieval | Embeddings, vector search, RAG pipelines |
| LLM control | Tool calling, schema-constrained output, quotas, prompt caching, cost tracking |

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/<your-username>/backend-integration-projects.git

# Open a project
cd backend-integration-projects/01-email-service

# Install dependencies
npm install

# Create your environment file and add your keys
cp .env.example .env

# Start the server
npm run dev
```

> Never commit real API keys. Every project ships with a `.env.example` listing the variables it needs. Use sandbox or test keys wherever the provider offers them.

---

## Repository Structure

```
backend-integration-projects/
├── 01-email-service/
├── 02-google-oauth/
├── ...
├── 10-realtime-notifications/
├── ...
├── 19-ai-rate-limit-cost-control/
└── README.md
```

---

## Goals

- Integrate third-party services safely and reliably
- Handle failure cases, not just the happy path
- Build reusable patterns for production-style backends
