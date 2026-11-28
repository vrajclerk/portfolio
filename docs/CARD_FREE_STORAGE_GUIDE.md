# 100% Card-Free Storage Guide for Portfolio Media

If you do not have a credit or debit card to activate Cloudflare R2, **do not worry**. Our portfolio architecture is designed to support three **100% card-free zero-cost solutions** that require **no payment details whatsoever**.

---

## Comparison of Card-Free Storage Options

| Option | Card Required? | Free Storage | Free Bandwidth | Setup Time | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Supabase Storage (S3 API)** *(Recommended)* | **NO** (GitHub login only) | **1 GB** (~500–1,000 images) | 5 GB cached + 5 GB uncached / mo | 3 minutes | Uses our existing `@payloadcms/storage-s3` adapter. No code changes needed! |
| **2. Vercel Blob (Hobby Plan)** | **NO** (Hobby plan is $0) | **500 MB** | 1 GB / mo | 1 click | Native 1-click integration in Vercel dashboard. Our code already supports it! |
| **3. Local Git Storage (`public/media/`)** | **NO** (No accounts needed) | Unlimited local | Bound to Vercel deployment limits | 0 minutes | Works out of the box locally and deploys as static assets via Git. |

---

## Option 1: Supabase Storage via S3 API (Recommended)

Supabase gives you **1 GB of free file storage** without asking for any card. Because our codebase uses `@payloadcms/storage-s3`, Supabase connects seamlessly.

### Step 1: Create a Free Supabase Project
1. Go to [https://supabase.com](https://supabase.com) and click **Start your project** (sign in with GitHub).
2. Create a new project (e.g. `portfolio-storage`), set a database password, and select your closest region (e.g., `East US` or `South Asia`).

### Step 2: Create a Public Storage Bucket
1. In the Supabase sidebar, click **Storage** (bucket icon).
2. Click **New bucket**.
3. Name it: `portfolio-media`.
4. **Crucial:** Toggle **Public bucket** to **ON** (so images can be viewed publicly by your website visitors).
5. Click **Save**.

### Step 3: Get S3 Access Credentials
1. Go to **Project Settings** (gear icon at the bottom left) → **Storage**.
2. Scroll to the **S3 Access Keys** section.
3. Click **Generate new S3 credentials**.
4. Copy:
   - **Access Key ID**
   - **Secret Access Key**
   - **Endpoint**: `https://<PROJECT_REF>.storage.supabase.co/storage/v1/s3`
   - **Region**: Your project region (e.g. `us-east-1` or `ap-south-1`)

### Step 4: Add to `.env.local` (and Vercel Environment Variables)
Add these keys to your `.env.local`:

```env
# Supabase Storage (100% Free — No Card Required)
S3_ACCESS_KEY_ID=your_supabase_s3_access_key_id
S3_SECRET_ACCESS_KEY=your_supabase_s3_secret_access_key
S3_BUCKET=portfolio-media
S3_ENDPOINT=https://<PROJECT_REF>.storage.supabase.co/storage/v1/s3
S3_REGION=us-east-1
S3_PUBLIC_URL=https://<PROJECT_REF>.supabase.co/storage/v1/object/public/portfolio-media
```

### Step 5: Test & Migrate
Run the built-in diagnostic and migration utilities:
```bash
pnpm r2:check     # Confirms S3 connection and write/read probe
pnpm r2:migrate   # Uploads all existing local images to your Supabase bucket
```

---

## Option 2: Vercel Blob (1-Click on Vercel Dashboard)

If your portfolio is deployed on Vercel, the free **Hobby plan** includes 500 MB of Vercel Blob storage without requiring a card.

### Step 1: Connect Blob in Vercel
1. Open your project in the [Vercel Dashboard](https://vercel.com/).
2. Click the **Storage** tab at the top.
3. Click **Create Database** → select **Blob**.
4. Name the store (e.g. `portfolio-media-blob`) and click **Create**.
5. Vercel automatically injects `BLOB_READ_WRITE_TOKEN` into your production deployment!

### Step 2: (Optional) Local Testing
To test Vercel Blob locally, copy the `BLOB_READ_WRITE_TOKEN` from Vercel’s environment variables tab into your `.env.local`:
```env
BLOB_READ_WRITE_TOKEN=vercel_blob_rw_...
```
Our `payload.config.ts` will automatically detect `BLOB_READ_WRITE_TOKEN` and activate `@payloadcms/storage-vercel-blob`.

---

## Option 3: Local Storage with Git (`public/media/`)

If you want **zero external cloud accounts and zero setup**:

1. Leave cloud storage variables blank in `.env.local`.
2. When creating or editing blog posts and projects locally in the Payload admin (`http://localhost:3000/admin`), Payload saves uploaded images into `public/media/`.
3. When you run:
   ```bash
   git add public/media/
   git commit -m "Add new blog images"
   git push origin main
   ```
4. Vercel deploys those files as static public assets at `/media/filename.jpg`.
5. Next.js serves and optimizes them globally through Vercel's Edge Network for free.
