import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$ BEGIN
      CREATE TYPE "public"."enum_homepage_settings_theme_config_background_style" AS ENUM(
        'aurora',
        'isometric',
        'contours',
        'circuit',
        'nodes',
        'dotmatrix',
        'minimal'
      );
    EXCEPTION
      WHEN duplicate_object OR unique_violation THEN NULL;
    END $$;

    DO $$ BEGIN
      ALTER TABLE "homepage_settings"
        ADD COLUMN IF NOT EXISTS "theme_config_background_style" "public"."enum_homepage_settings_theme_config_background_style" DEFAULT 'aurora';
    EXCEPTION
      WHEN duplicate_column OR duplicate_object OR unique_violation THEN NULL;
    END $$;
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "homepage_settings"
      DROP COLUMN IF EXISTS "theme_config_background_style";
    DROP TYPE IF EXISTS "public"."enum_homepage_settings_theme_config_background_style";
  `);
}
