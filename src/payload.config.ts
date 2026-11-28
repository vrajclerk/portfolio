import path from "path";
import { fileURLToPath } from "url";
import { vercelPostgresAdapter } from "@payloadcms/db-vercel-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Categories } from "@/collections/Categories";
import { Media } from "@/collections/Media";
import { Posts } from "@/collections/Posts";
import { Projects } from "@/collections/Projects";
import { Tags } from "@/collections/Tags";
import { Users } from "@/collections/Users";
import { Inquiries } from "@/collections/Inquiries";

import { HomepageSettings } from "@/globals/HomepageSettings";
import { Profile } from "@/globals/Profile";
import { SiteSettings } from "@/globals/SiteSettings";

import { migrations } from "@/migrations";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const hasR2Storage = Boolean(
  (process.env.R2_ACCESS_KEY_ID || process.env.S3_ACCESS_KEY_ID) &&
  (process.env.R2_SECRET_ACCESS_KEY || process.env.S3_SECRET_ACCESS_KEY) &&
  (process.env.R2_BUCKET || process.env.S3_BUCKET) &&
  (process.env.R2_ENDPOINT || process.env.S3_ENDPOINT)
);

export default buildConfig({
  sharp,
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media, Categories, Tags, Posts, Projects, Inquiries],
  globals: [SiteSettings, Profile, HomepageSettings],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "development_fallback_secret_must_be_changed",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: vercelPostgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL || "",
    },
    push: false,
    prodMigrations: migrations,
  }),
  plugins: [
    ...(hasR2Storage
      ? [
          s3Storage({
            collections: {
              media: true,
            },
            bucket: process.env.R2_BUCKET || process.env.S3_BUCKET || "",
            config: {
              credentials: {
                accessKeyId: process.env.R2_ACCESS_KEY_ID || process.env.S3_ACCESS_KEY_ID || "",
                secretAccessKey:
                  process.env.R2_SECRET_ACCESS_KEY || process.env.S3_SECRET_ACCESS_KEY || "",
              },
              region: process.env.R2_REGION || process.env.S3_REGION || "auto",
              endpoint: process.env.R2_ENDPOINT || process.env.S3_ENDPOINT,
              forcePathStyle: true,
            },
          }),
        ]
      : process.env.BLOB_READ_WRITE_TOKEN
        ? [
            vercelBlobStorage({
              enabled: true,
              collections: {
                media: true,
              },
              token: process.env.BLOB_READ_WRITE_TOKEN,
            }),
          ]
        : []),
  ],
});
