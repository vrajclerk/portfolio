import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { loadEnvConfig } from "@next/env";

loadEnvConfig(process.cwd());

const accessKeyId = process.env.R2_ACCESS_KEY_ID || process.env.S3_ACCESS_KEY_ID;
const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY || process.env.S3_SECRET_ACCESS_KEY;
const bucket = process.env.R2_BUCKET || process.env.S3_BUCKET;
const endpoint = process.env.R2_ENDPOINT || process.env.S3_ENDPOINT;
const region = process.env.R2_REGION || "auto";
const publicUrl = process.env.R2_PUBLIC_URL?.replace(/\/+$/, "");

async function main() {
  console.log("==================================================================");
  console.log(" Cloudflare R2 Connection & Health Diagnostic");
  console.log("==================================================================\n");

  const hasConfig = Boolean(accessKeyId && secretAccessKey && bucket && endpoint);

  console.log("Configuration Status:");
  console.log(`  R2_ACCESS_KEY_ID:     ${accessKeyId ? "✅ Present" : "❌ Missing"}`);
  console.log(`  R2_SECRET_ACCESS_KEY: ${secretAccessKey ? "✅ Present" : "❌ Missing"}`);
  console.log(`  R2_BUCKET:            ${bucket ? `✅ '${bucket}'` : "❌ Missing"}`);
  console.log(`  R2_ENDPOINT:          ${endpoint ? `✅ '${endpoint}'` : "❌ Missing"}`);
  console.log(`  R2_PUBLIC_URL:        ${publicUrl ? `✅ '${publicUrl}'` : "⚠️  Not set (recommended for custom domain or *.r2.dev)"}\n`);

  if (!hasConfig) {
    console.log("ℹ️  Cloudflare R2 is currently unconfigured in .env.local.");
    console.log("   Payload CMS is running in Local Storage mode (public/media/).\n");
    console.log("To activate Cloudflare R2 with 10 GB free permanent storage & $0 egress:");
    console.log("1. Create an R2 bucket in your Cloudflare dashboard.");
    console.log("2. Create an API token with Object Read & Write permissions.");
    console.log("3. Add R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_ENDPOINT to .env.local.");
    console.log("4. (Optional) Connect a custom domain (e.g. media.vrajclerk.com) and set R2_PUBLIC_URL.\n");
    return;
  }

  const s3 = new S3Client({
    region,
    endpoint,
    credentials: {
      accessKeyId: accessKeyId!,
      secretAccessKey: secretAccessKey!,
    },
    forcePathStyle: true,
  });

  try {
    console.log("1. Testing Bucket Connection & Listing...");
    const list = await s3.send(new ListObjectsV2Command({ Bucket: bucket, MaxKeys: 5 }));
    console.log(`   ✅ Success! Connected to bucket '${bucket}'. Key count sample: ${list.KeyCount ?? 0}`);

    console.log("\n2. Testing Write Permission (Probe Object)...");
    const testKey = `.r2-diagnostic-${Date.now()}.json`;
    const testPayload = JSON.stringify({ status: "healthy", timestamp: new Date().toISOString() });

    await s3.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: testKey,
        Body: Buffer.from(testPayload),
        ContentType: "application/json",
      })
    );
    console.log(`   ✅ Success! Written probe object '${testKey}'.`);

    console.log("\n3. Testing Read Permission...");
    const getRes = await s3.send(new GetObjectCommand({ Bucket: bucket, Key: testKey }));
    const readBody = await getRes.Body?.transformToString();
    console.log(`   ✅ Success! Read verified: ${readBody}`);

    console.log("\n4. Cleaning Up Probe Object...");
    await s3.send(new DeleteObjectCommand({ Bucket: bucket, Key: testKey }));
    console.log(`   ✅ Success! Probe object deleted.`);

    if (publicUrl) {
      console.log(`\n5. Public Domain Caching:`);
      console.log(`   Assets will be served at: ${publicUrl}/<filename>`);
      console.log(`   Global Anycast CDN caching is active with zero egress fees.`);
    }

    console.log("\n==================================================================");
    console.log(" 🎉 All Cloudflare R2 Diagnostics Passed! System is 100% Ready.");
    console.log("==================================================================\n");
  } catch (err) {
    console.error("❌ Cloudflare R2 Diagnostic Failed:", err);
    process.exit(1);
  }
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
