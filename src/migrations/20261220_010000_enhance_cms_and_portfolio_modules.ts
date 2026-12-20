import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres';

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    -- 1. HomepageSettings columns
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "hero_eyebrow" varchar DEFAULT 'Python & Backend Systems Engineer';
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "hero_availability_show_badge" boolean DEFAULT true;
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "hero_availability_label" varchar DEFAULT 'Production Backend & Cloud Systems';
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "hero_availability_status_tone" varchar DEFAULT 'emerald';
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "sections_visibility_show_metrics" boolean DEFAULT true;
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "sections_visibility_show_architecture" boolean DEFAULT true;
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "sections_visibility_show_journey" boolean DEFAULT true;
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "animation_config_enabled" boolean DEFAULT true;
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "animation_config_intensity" varchar DEFAULT 'balanced';
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "animation_config_speed" varchar DEFAULT 'normal';
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "animation_config_enable_scroll_reveals" boolean DEFAULT true;
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "animation_config_enable_hover_effects" boolean DEFAULT true;
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "animation_config_enable_background_topology" boolean DEFAULT true;
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "animation_config_enable_custom_cursor" boolean DEFAULT true;
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "theme_config_default_mode" varchar DEFAULT 'dark';
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "theme_config_light_accent" varchar DEFAULT '#1D4ED8';
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "theme_config_dark_accent" varchar DEFAULT '#FF6B00';
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "theme_config_surface_style" varchar DEFAULT 'glass';
    ALTER TABLE "homepage_settings" ADD COLUMN IF NOT EXISTS "theme_config_font_preset" varchar DEFAULT 'geist-fraunces';

    -- 2. HomepageSettings arrays
    CREATE TABLE IF NOT EXISTS "homepage_settings_hero_metrics" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "value" varchar NOT NULL,
      "label" varchar NOT NULL,
      "detail" varchar,
      "is_accent" boolean DEFAULT false
    );
    CREATE INDEX IF NOT EXISTS "homepage_settings_hero_metrics_order_idx" ON "homepage_settings_hero_metrics" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "homepage_settings_hero_metrics_parent_id_idx" ON "homepage_settings_hero_metrics" USING btree ("_parent_id");

    CREATE TABLE IF NOT EXISTS "homepage_settings_section_manager" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "section_key" varchar NOT NULL,
      "enabled" boolean DEFAULT true,
      "display_order" numeric DEFAULT 1,
      "eyebrow" varchar,
      "heading" varchar,
      "description" varchar
    );
    CREATE INDEX IF NOT EXISTS "homepage_settings_section_manager_order_idx" ON "homepage_settings_section_manager" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "homepage_settings_section_manager_parent_id_idx" ON "homepage_settings_section_manager" USING btree ("_parent_id");

    CREATE TABLE IF NOT EXISTS "homepage_settings_architecture_layers" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "layer_key" varchar NOT NULL,
      "title" varchar NOT NULL,
      "subtitle" varchar,
      "purpose" varchar NOT NULL,
      "production_usage" varchar,
      "technologies" varchar NOT NULL,
      "related_project_slugs" varchar
    );
    CREATE INDEX IF NOT EXISTS "homepage_settings_architecture_layers_order_idx" ON "homepage_settings_architecture_layers" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "homepage_settings_architecture_layers_parent_id_idx" ON "homepage_settings_architecture_layers" USING btree ("_parent_id");

    -- 3. Profile columns & journey array
    ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "availability_status_label" varchar DEFAULT 'Active Software Developer';
    ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "availability_notice_period" varchar DEFAULT '2 Months';
    ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "availability_work_mode" varchar DEFAULT 'Remote / Hybrid / Relocation';
    ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "availability_base_location" varchar DEFAULT 'Ahmedabad / Surat, Gujarat, India';
    ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "availability_response_sla" varchar DEFAULT '< 24h (Business Days)';
    ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "education_summary_degree" varchar DEFAULT 'Bachelor of Engineering / Computer Science';
    ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "education_summary_status" varchar DEFAULT 'Verified Degree';
    ALTER TABLE "profile" ADD COLUMN IF NOT EXISTS "education_summary_coursework" varchar;

    CREATE TABLE IF NOT EXISTS "profile_journey" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "entry_type" varchar DEFAULT 'work' NOT NULL,
      "title" varchar NOT NULL,
      "organization" varchar NOT NULL,
      "location" varchar,
      "period" varchar,
      "start_date" timestamp(3) with time zone,
      "end_date" timestamp(3) with time zone,
      "current" boolean DEFAULT false,
      "summary" varchar,
      "highlights" varchar,
      "technologies" varchar,
      "display_order" numeric DEFAULT 1
    );
    CREATE INDEX IF NOT EXISTS "profile_journey_order_idx" ON "profile_journey" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "profile_journey_parent_id_idx" ON "profile_journey" USING btree ("_parent_id");

    -- 4. Projects columns & metrics arrays (main + versioned)
    ALTER TABLE "projects" ADD COLUMN IF NOT EXISTS "architecture_diagram" jsonb;
    ALTER TABLE "_projects_v" ADD COLUMN IF NOT EXISTS "version_architecture_diagram" jsonb;

    CREATE TABLE IF NOT EXISTS "projects_metrics" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "value" varchar NOT NULL,
      "label" varchar NOT NULL,
      "context" varchar
    );
    CREATE INDEX IF NOT EXISTS "projects_metrics_order_idx" ON "projects_metrics" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "projects_metrics_parent_id_idx" ON "projects_metrics" USING btree ("_parent_id");

    CREATE TABLE IF NOT EXISTS "_projects_v_version_metrics" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" serial PRIMARY KEY NOT NULL,
      "value" varchar,
      "label" varchar,
      "context" varchar,
      "_uuid" varchar
    );
    CREATE INDEX IF NOT EXISTS "_projects_v_version_metrics_order_idx" ON "_projects_v_version_metrics" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "_projects_v_version_metrics_parent_id_idx" ON "_projects_v_version_metrics" USING btree ("_parent_id");

    -- 5. SiteSettings columns & focus areas array
    ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "seo_config_title_template" varchar DEFAULT '%s | Vraj Clerk';
    ALTER TABLE "site_settings" ADD COLUMN IF NOT EXISTS "seo_config_keywords" varchar;

    CREATE TABLE IF NOT EXISTS "site_settings_focus_areas" (
      "_order" integer NOT NULL,
      "_parent_id" integer NOT NULL,
      "id" varchar PRIMARY KEY NOT NULL,
      "label" varchar NOT NULL
    );
    CREATE INDEX IF NOT EXISTS "site_settings_focus_areas_order_idx" ON "site_settings_focus_areas" USING btree ("_order");
    CREATE INDEX IF NOT EXISTS "site_settings_focus_areas_parent_id_idx" ON "site_settings_focus_areas" USING btree ("_parent_id");
  `);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP TABLE IF EXISTS "homepage_settings_hero_metrics";
    DROP TABLE IF EXISTS "homepage_settings_section_manager";
    DROP TABLE IF EXISTS "homepage_settings_architecture_layers";
    DROP TABLE IF EXISTS "profile_journey";
    DROP TABLE IF EXISTS "projects_metrics";
    DROP TABLE IF EXISTS "_projects_v_version_metrics";
    DROP TABLE IF EXISTS "site_settings_focus_areas";

    ALTER TABLE "projects" DROP COLUMN IF EXISTS "architecture_diagram";
    ALTER TABLE "_projects_v" DROP COLUMN IF EXISTS "version_architecture_diagram";
  `);
}

