CREATE TYPE "public"."ai_feature" AS ENUM('chat', 'photo');--> statement-breakpoint
CREATE TYPE "public"."message_role" AS ENUM('user', 'assistant');--> statement-breakpoint
CREATE TYPE "public"."allergen" AS ENUM('celery', 'crustaceans', 'egg', 'fish', 'gluten', 'lupin', 'milk', 'molluscs', 'mustard', 'peanut', 'sesame', 'soy', 'sulphites', 'tree_nuts');--> statement-breakpoint
CREATE TYPE "public"."food_source" AS ENUM('usda', 'custom');--> statement-breakpoint
CREATE TYPE "public"."meal_source" AS ENUM('manual', 'photo', 'chat');--> statement-breakpoint
CREATE TYPE "public"."meal_type" AS ENUM('breakfast', 'lunch', 'dinner', 'snack');--> statement-breakpoint
CREATE TYPE "public"."opinion" AS ENUM('liked', 'disliked');--> statement-breakpoint
CREATE TYPE "public"."preference_kind" AS ENUM('diet', 'goal');--> statement-breakpoint
CREATE TABLE "ai_usage" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid,
	"feature" "ai_feature" NOT NULL,
	"model" text NOT NULL,
	"cost_micros" bigint NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "conversations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "messages" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"conversation_id" uuid NOT NULL,
	"client_id" text NOT NULL,
	"role" "message_role" NOT NULL,
	"parts" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "messages_client_id_unique" UNIQUE("conversation_id","client_id")
);
--> statement-breakpoint
CREATE TABLE "food_ingredients" (
	"food_id" uuid NOT NULL,
	"ingredient_id" uuid NOT NULL,
	CONSTRAINT "food_ingredients_food_id_ingredient_id_pk" PRIMARY KEY("food_id","ingredient_id")
);
--> statement-breakpoint
CREATE TABLE "foods" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"source" "food_source" NOT NULL,
	"source_id" text,
	"owner_id" uuid,
	"name" text NOT NULL,
	"allergens" "allergen"[],
	"energy_kcal" real,
	"protein_grams" real,
	"carbohydrate_grams" real,
	"sugar_grams" real,
	"fibre_grams" real,
	"fat_grams" real,
	"saturated_fat_grams" real,
	"sodium_milligrams" real,
	"alcohol_grams" real,
	CONSTRAINT "foods_source_source_id_unique" UNIQUE("source","source_id"),
	CONSTRAINT "foods_custom_has_owner" CHECK (("foods"."source" = 'custom') = ("foods"."owner_id" is not null))
);
--> statement-breakpoint
CREATE TABLE "ingredient_seasons" (
	"ingredient_id" uuid NOT NULL,
	"region" text NOT NULL,
	"month" smallint NOT NULL,
	CONSTRAINT "ingredient_seasons_region_month_ingredient_id_pk" PRIMARY KEY("region","month","ingredient_id"),
	CONSTRAINT "ingredient_seasons_month_valid" CHECK ("ingredient_seasons"."month" between 1 and 12)
);
--> statement-breakpoint
CREATE TABLE "ingredients" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"is_plant" boolean NOT NULL,
	CONSTRAINT "ingredients_name_unique" UNIQUE("name")
);
--> statement-breakpoint
CREATE TABLE "dishes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"name" text NOT NULL,
	"starred_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "meal_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"meal_id" uuid NOT NULL,
	"dish_id" uuid,
	"food_id" uuid,
	"name" text NOT NULL,
	"grams" real NOT NULL,
	"energy_kcal" real,
	"protein_grams" real,
	"carbohydrate_grams" real,
	"sugar_grams" real,
	"fibre_grams" real,
	"fat_grams" real,
	"saturated_fat_grams" real,
	"sodium_milligrams" real,
	"alcohol_grams" real,
	CONSTRAINT "meal_items_grams_positive" CHECK ("meal_items"."grams" > 0)
);
--> statement-breakpoint
CREATE TABLE "meals" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"type" "meal_type" NOT NULL,
	"source" "meal_source" NOT NULL,
	"eaten_at" timestamp with time zone NOT NULL,
	"local_date" date NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "allergies" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"allergen" "allergen",
	"ingredient_id" uuid,
	"other" text,
	CONSTRAINT "allergies_unique" UNIQUE NULLS NOT DISTINCT("user_id","allergen","ingredient_id","other"),
	CONSTRAINT "allergies_one_target" CHECK (num_nonnulls("allergies"."allergen", "allergies"."ingredient_id", "allergies"."other") = 1)
);
--> statement-breakpoint
CREATE TABLE "food_opinions" (
	"user_id" uuid NOT NULL,
	"ingredient_id" uuid NOT NULL,
	"opinion" "opinion",
	"asked_at" timestamp with time zone,
	CONSTRAINT "food_opinions_user_id_ingredient_id_pk" PRIMARY KEY("user_id","ingredient_id"),
	CONSTRAINT "food_opinions_not_empty" CHECK (num_nonnulls("food_opinions"."opinion", "food_opinions"."asked_at") > 0)
);
--> statement-breakpoint
CREATE TABLE "preferences" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"kind" "preference_kind" NOT NULL,
	"value" text NOT NULL,
	CONSTRAINT "preferences_unique" UNIQUE("user_id","kind","value")
);
--> statement-breakpoint
CREATE TABLE "profiles" (
	"user_id" uuid PRIMARY KEY NOT NULL,
	"display_name" text,
	"timezone" text NOT NULL,
	"region" text,
	"protein_target_grams" integer,
	"weekly_plant_target" integer DEFAULT 30 NOT NULL,
	"onboarded_at" timestamp with time zone,
	"allergies_confirmed_at" timestamp with time zone,
	CONSTRAINT "profiles_protein_target_positive" CHECK ("profiles"."protein_target_grams" > 0),
	CONSTRAINT "profiles_plant_target_positive" CHECK ("profiles"."weekly_plant_target" > 0)
);
--> statement-breakpoint
CREATE TABLE "sessions" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"token_hash" text NOT NULL,
	"expires_at" timestamp with time zone NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "sessions_token_hash_unique" UNIQUE("token_hash")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "ai_usage" ADD CONSTRAINT "ai_usage_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "conversations" ADD CONSTRAINT "conversations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "messages" ADD CONSTRAINT "messages_conversation_id_conversations_id_fk" FOREIGN KEY ("conversation_id") REFERENCES "public"."conversations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "food_ingredients" ADD CONSTRAINT "food_ingredients_food_id_foods_id_fk" FOREIGN KEY ("food_id") REFERENCES "public"."foods"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "food_ingredients" ADD CONSTRAINT "food_ingredients_ingredient_id_ingredients_id_fk" FOREIGN KEY ("ingredient_id") REFERENCES "public"."ingredients"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "foods" ADD CONSTRAINT "foods_owner_id_users_id_fk" FOREIGN KEY ("owner_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "ingredient_seasons" ADD CONSTRAINT "ingredient_seasons_ingredient_id_ingredients_id_fk" FOREIGN KEY ("ingredient_id") REFERENCES "public"."ingredients"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "dishes" ADD CONSTRAINT "dishes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meal_items" ADD CONSTRAINT "meal_items_meal_id_meals_id_fk" FOREIGN KEY ("meal_id") REFERENCES "public"."meals"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meal_items" ADD CONSTRAINT "meal_items_dish_id_dishes_id_fk" FOREIGN KEY ("dish_id") REFERENCES "public"."dishes"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meal_items" ADD CONSTRAINT "meal_items_food_id_foods_id_fk" FOREIGN KEY ("food_id") REFERENCES "public"."foods"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meals" ADD CONSTRAINT "meals_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allergies" ADD CONSTRAINT "allergies_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "allergies" ADD CONSTRAINT "allergies_ingredient_id_ingredients_id_fk" FOREIGN KEY ("ingredient_id") REFERENCES "public"."ingredients"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "food_opinions" ADD CONSTRAINT "food_opinions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "food_opinions" ADD CONSTRAINT "food_opinions_ingredient_id_ingredients_id_fk" FOREIGN KEY ("ingredient_id") REFERENCES "public"."ingredients"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "preferences" ADD CONSTRAINT "preferences_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "profiles" ADD CONSTRAINT "profiles_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sessions" ADD CONSTRAINT "sessions_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "ai_usage_user_id_created_at_idx" ON "ai_usage" USING btree ("user_id","created_at");--> statement-breakpoint
CREATE INDEX "ai_usage_created_at_idx" ON "ai_usage" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "conversations_user_id_idx" ON "conversations" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "messages_conversation_id_created_at_idx" ON "messages" USING btree ("conversation_id","created_at");--> statement-breakpoint
CREATE INDEX "food_ingredients_ingredient_id_idx" ON "food_ingredients" USING btree ("ingredient_id");--> statement-breakpoint
CREATE INDEX "foods_owner_id_idx" ON "foods" USING btree ("owner_id");--> statement-breakpoint
CREATE INDEX "dishes_user_id_idx" ON "dishes" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "meal_items_meal_id_idx" ON "meal_items" USING btree ("meal_id");--> statement-breakpoint
CREATE INDEX "meal_items_dish_id_idx" ON "meal_items" USING btree ("dish_id");--> statement-breakpoint
CREATE INDEX "meal_items_food_id_idx" ON "meal_items" USING btree ("food_id");--> statement-breakpoint
CREATE INDEX "meals_user_id_local_date_idx" ON "meals" USING btree ("user_id","local_date");--> statement-breakpoint
CREATE INDEX "sessions_user_id_idx" ON "sessions" USING btree ("user_id");