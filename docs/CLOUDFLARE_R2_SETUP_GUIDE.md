# Cloudflare R2 Zero-Cost Storage Setup & Deployment Guide

This guide walks through configuring **Cloudflare R2 Object Storage** for high-resolution portfolio images, responsive WebP derivatives, and PDF slide decks with **10 GB permanent free storage** and **$0 egress bandwidth fees forever**.

---

## 1. Create Your Cloudflare R2 Bucket

1. Sign in to your [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. In the left navigation sidebar, select **R2 Storage** (or **Storage & Databases** > **R2**).
3. Click **Create bucket**.
4. Set **Bucket Name**: `portfolio-media` (or your preferred name).
5. Set **Location**: Choose **Automatic** (recommended) or your preferred geographic region.
6. Click **Create Bucket**.

---

## 2. Generate Cloudflare R2 API Credentials

1. On the main **R2** overview page, click **Manage R2 API Tokens** on the right side.
2. Click **Create API token**.
3. Configure the token:
   - **Token Name**: `portfolio-payload-cms`
   - **Permissions**: Select **Object Read & Write**.
   - **Apply to specific buckets**: Select your bucket (`portfolio-media`).
   - **TTL / Expiry**: Leave as default or set to `Forever` (or your desired rotation schedule).
4. Click **Create API Token**.
5. **Important:** Copy and save the following values immediately (they will not be shown again):
   - **Access Key ID**
   - **Secret Access Key**
   - **Jurisdiction-specific endpoint** (or parent S3 endpoint):
     Format: `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`

---

## 3. Configure Public Access (Custom Domain or R2.dev)

To allow website visitors and Next.js to load your images with global edge caching:

### Option A: Custom Domain (Recommended — `media.vrajclerk.com`)
1. In your bucket settings, go to the **Settings** tab.
2. Scroll down to **Public Access** > **Custom Domains**.
3. Click **Connect Domain**.
4. Enter your custom domain or subdomain (e.g., `media.vrajclerk.com`).
5. Cloudflare will automatically verify DNS and provision a free SSL certificate.
6. Your public URL base will be: `https://media.vrajclerk.com`

### Option B: Managed `r2.dev` Subdomain (Quick Setup)
1. In your bucket settings, go to the **Settings** tab.
2. Under **Public Access** > **R2.dev Subdomain**, click **Allow Access**.
3. Type `allow` to confirm.
4. Copy the public URL (e.g., `https://pub-a1b2c3d4e5f6.r2.dev`).
5. Your public URL base will be: `https://pub-a1b2c3d4e5f6.r2.dev`

---

## 4. Add Environment Variables

### Local Development (`.env.local`)
Add the following keys to your local `.env.local` file:

```env
# Cloudflare R2 Storage (10 GB Free, $0 Egress Bandwidth)
R2_ACCESS_KEY_ID=your_access_key_id_here
R2_SECRET_ACCESS_KEY=your_secret_access_key_here
R2_BUCKET=portfolio-media
R2_ENDPOINT=https://<ACCOUNT_ID>.r2.cloudflarestorage.com
R2_REGION=auto
R2_PUBLIC_URL=https://media.vrajclerk.com
```
*(Replace `https://media.vrajclerk.com` with your `pub-xxx.r2.dev` URL if not using a custom domain).*

### Production Deployment (Vercel Dashboard)
1. Go to your project on the [Vercel Dashboard](https://vercel.com/).
2. Navigate to **Settings** > **Environment Variables**.
3. Add the exact same 6 keys:
   - `R2_ACCESS_KEY_ID`
   - `R2_SECRET_ACCESS_KEY`
   - `R2_BUCKET`
   - `R2_ENDPOINT`
   - `R2_REGION` (`auto`)
   - `R2_PUBLIC_URL`

---

## 5. Verify & Migrate Existing Media

We have built automated utilities into the portfolio to test the setup and migrate files:

### Step 1: Health Diagnostic Probe
Run the diagnostic utility in your terminal:
```bash
pnpm r2:check
```
This tests:
- Credential validity
- Bucket read/list permissions
- Writing a temporary probe object (`.r2-diagnostic-<ts>.json`)
- Reading and verifying the object
- Deleting the probe object
- Public domain configuration

### Step 2: One-Click Existing Media Migration
To upload all current local files (`public/media/*`) into your R2 bucket:
```bash
pnpm r2:migrate
```
This command:
- Scans `public/media/`
- Checks whether each file already exists in R2 (skips duplicates to save API calls)
- Uploads remaining files with immutable 1-year cache headers (`Cache-Control: public, max-age=31536000, immutable`)
- Outputs the resolved public URLs

---

## 6. How the System Works in Production

* **Zero-Friction Fallback**: When running locally without R2 credentials, Payload CMS automatically falls back to local disk storage (`public/media/`), so offline work is never blocked.
* **Master Quality Preservation**: The original uncompressed uploaded image is stored in R2.
* **Sharp Derivative Generation**: Payload CMS and Sharp automatically produce optimized WebP derivatives (`thumbnail` 400x300, `card` 768x432, `tablet` 1024w, `desktop` 1600w at quality 90).
* **Next.js Edge Optimization**: Next.js serves responsive WebP/AVIF images cached globally via Cloudflare Anycast edge servers with zero egress fees.
