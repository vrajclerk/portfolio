import fs from "fs";
import path from "path";
import { S3Client, PutObjectCommand, HeadObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { loadEnvConfig } from "@next/env";

// Load environment variables from .env.local / .env
loadEnvConfig(process.cwd());

const accessKeyId = process.env.R2_ACCESS_KEY_ID || process.env.S3_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY || process.env.S3_SECRET_ACCESS_KEY;
const bucket = process.env.R2_BUCKET || process.env.S3_BUCKET;
const endpoint = process.env.R2_ENDPOINT || process.env.S3_ENDPOINT;
const region = process.env.R2_REGION || "auto";
const publicUrl = process.env.R2_PUBLIC_URL?.replace(/\/+$/, "");

const MIME_MAP: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
};

async function main() {
  console.log("==================================================================");
  console.log(" Cloudflare R2 Object Storage Migration & Sync Utility");
  console.log("==================================================================\n");

  if (!accessKeyId || !secretAccessKey || !bucket || !endpoint) {
    console.error("❌ Cloudflare R2 configuration incomplete in environment variables.\n");
    console.log("Required variables in .env.local:");
    console.log("  R2_ACCESS_KEY_ID       (Cloudflare R2 API token Access Key ID)");
    console.log("  R2_SECRET_ACCESS_KEY   (Cloudflare R2 API token Secret Access Key)");
    console.log("  R2_BUCKET              (Name of your R2 bucket, e.g. portfolio-media)");
    console.log("  R2_ENDPOINT            (e.g. https://<ACCOUNT_ID>.r2.cloudflarestorage.com)");
    console.log("  R2_PUBLIC_URL          (e.g. https://media.vrajclerk.com or https://pub-xxx.r2.dev)");
    console.log("\nSee docs/CLOUDFLARE_R2_SETUP_GUIDE.md for complete step-by-step setup.\n");
    process.exit(1);
  }

  console.log(`Endpoint:    ${endpoint}`);
  console.log(`Bucket:      ${bucket}`);
  console.log(`Region:      ${region}`);
  console.log(`Public URL:  ${publicUrl || "(Not set - using S3 endpoint)"}\n`);

  const s3 = new S3Client({
    region,
    endpoint,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
    forcePathStyle: true,
  });

  // Verify connection by listing existing objects
  console.log("🔍 Verifying bucket connection...");
  try {
    const listRes = await s3.send(new ListObjectsV2Command({ Bucket: bucket, MaxKeys: 5 }));
    console.log(`✅ Successfully connected to Cloudflare R2 bucket '${bucket}'.`);
    console.log(`   Current objects in bucket: ${listRes.KeyCount ?? 0}\n`);
  } catch (err) {
    console.error(`❌ Failed to connect to Cloudflare R2 bucket '${bucket}':`, err);
    process.exit(1);
  }

  // Scan local public/media directory
  const mediaDir = path.resolve(process.cwd(), "public/media");
  if (!fs.existsSync(mediaDir)) {
    console.log("No local public/media directory found. Nothing to migrate.");
    process.exit(0);
  }

  const files = fs.readdirSync(mediaDir).filter((file) => file !== ".gitkeep");
  console.log(`📁 Found ${files.length} local media files in public/media/\n`);

  let uploadedCount = 0;
  let skippedCount = 0;

  for (const filename of files) {
    const filePath = path.join(mediaDir, filename);
    const ext = path.extname(filename).toLowerCase();
    const contentType = MIME_MAP[ext] || "application/octet-stream";
    const fileStats = fs.statSync(filePath);

    // Check if file already exists in R2
    let alreadyExists = false;
    try {
      const head = await s3.send(new HeadObjectCommand({ Bucket: bucket, Key: filename }));
      if (head.ContentLength === fileStats.size) {
        alreadyExists = true;
      }
    } catch {
      alreadyExists = false;
    }

    if (alreadyExists) {
      console.log(`⏭️  Skipped [Already exists]: ${filename} (${(fileStats.size / 1024).toFixed(1)} KB)`);
      skippedCount++;
      continue;
    }

    console.log(`⬆️  Uploading: ${filename} (${(fileStats.size / 1024).toFixed(1)} KB) -> [${contentType}]`);
    const fileBuffer = fs.readFileSync(filePath);

    try {
      await s3.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: filename,
          Body: fileBuffer,
          ContentType: contentType,
          CacheControl: "public, max-age=31536000, immutable",
        })
      );
      uploadedCount++;
      const resolvedUrl = publicUrl ? `${publicUrl}/${filename}` : `${endpoint}/${bucket}/${filename}`;
      console.log(`   ✅ Synced: ${resolvedUrl}`);
    } catch (uploadErr) {
      console.error(`   ❌ Failed to upload ${filename}:`, uploadErr);
    }
  }

  console.log("\n==================================================================");
  console.log(` 🎉 Migration Summary: ${uploadedCount} uploaded, ${skippedCount} already synced.`);
  console.log("==================================================================\n");
}

main().catch((err) => {
  console.error("Fatal migration error:", err);
  process.exit(1);
});
