# Features and decisions

Tick an item when it's built and tested, or when a decision is made. Keep each
item to two sentences at most; the detail lives in [product.md](product.md).

## Done

- [x] **Project setup:** Next.js, Tailwind, Storybook, Rive and the AI SDK.
- [x] **Playground:** Pages for testing chat and the character in a browser.
- [x] **Mobile app setup:** Expo app in the same repo, with screens built in Storybook. One sample screen so far.
- [x] **Draft database schema:** Tables and a first migration, tested on a temporary Postgres.
- [x] **Live database:** Neon project created, first migration applied, and tested through the running API.

## Build now: first release

Photograph a meal, correct it, save it, see its nutrients, and see how
many plants you've eaten this week. No Bear yet.

### Foundations

- [ ] **Schema update:** Link meal items straight to ingredients, so plants can be counted without nutrient data. Save each one's grams and preparation (raw, cooked, pickled and so on).
- [ ] **Anonymous accounts:** Created on first launch, with nothing to fill in.
- [ ] **AI limits:** Per-user photo limits, a limit on new accounts and a daily spending cap.
- [ ] **Delete my data:** The user can delete their account and everything in it.
- [ ] **Error reporting:** Send errors to Sentry. They only go to the server log for now.
- [ ] **Lint check:** GitHub Actions lints both apps on pull requests and on pushes to `main`. Tick once the first run passes.

### Meals

- [ ] **Photo logging:** AI suggests the foods and ingredients, and the user confirms before anything is saved. The endpoint and playground page are built, but not yet tested with a real key.
- [ ] **Edit and delete:** Change or remove meals, foods and ingredients. Users can also add them by hand.
- [ ] **Ingredient list:** A few hundred common ingredients with Australian names, each marked as a plant or not. Start this only once the database is set up.
- [ ] **Weekly plant count:** Counts different plant foods towards a target of 30.

### Nutrients

- [ ] **Food data:** Import nutrients, vitamins and minerals from the Australian Food Composition Database and USDA, after checking the Australian licence and coverage. Link each common ingredient and preparation to one entry per source.
- [ ] **Other names:** Each ingredient lists its other names, so aubergine and eggplant find the same entry.
- [ ] **Nutrient breakdown:** Totals for each meal and day, calculated in code and shown as approximate. Say when an ingredient has no data.

### Preferences

- [ ] **Preferences screen:** Save and edit allergies, diet, goals, likes and dislikes. Nothing acts on them until Bear arrives.

### Release

- [ ] **Mobile screens:** Build each screen in Storybook, then connect it to the API.
- [ ] **Hosting:** Put the API online with its production keys.
- [ ] **App store basics:** Privacy policy, health disclaimer and store listings.

### Decisions needed

- [ ] **Photo model:** Compare options on accuracy and cost, using real food photos.
- [ ] **Varieties:** Proposed: purple and orange carrots are both "carrot", with the variety saved as a note. Split them only when nutrients differ a lot, such as white and brown rice.
- [ ] **Coriander:** Proposed: leaf and seed are separate ingredients, with cilantro as another name for the leaf.
- [ ] **Look and feel:** The app's font, colours and design tokens.

## Build later

### Soon after release

- [ ] **Reuse a dish:** Pick a past dish and adjust it without changing past meals.
- [ ] **App checks:** App Attest and Play Integrity, to block fake clients. Needed before promoting the app widely.
- [ ] **Apple and Google sign-in:** Optional, so a lost phone doesn't mean lost history.

### Bear

- [ ] **Basic chat:** The endpoint is built, but hasn't been tested with a real OpenRouter key.
- [ ] **Chat with context:** Bear knows the user's preferences, recent meals and today's summary.
- [ ] **Mirroring:** Recent meals set one of three moods, which drives both the animation and the tone.
- [ ] **Character animation:** Replace the sample van with Bear's own Rive file, covering all three moods.
- [ ] **Allergy checks:** Enforced in code, never left to the AI. Must ship with Bear's first food suggestions.
- [ ] **Allergen review:** Tag allergens on common foods. Allergy checks depend on it.
- [ ] **Disordered eating safeguards:** A gentler path without targets or numbers. Must ship with Bear.
- [ ] **"Did you like it?":** Bear asks about new foods and remembers the answer.

### Nutrition

- [ ] **More countries:** Add food data for other countries, such as CoFID for the UK. Each needs its own import, links and licence check.
- [ ] **Polyphenols:** Add after vitamins and minerals. Check whether Phenol-Explorer's licence allows commercial use.
- [ ] **Seasonal foods:** Suggest what's in season in the user's region.
- [ ] **Nutrition library:** Searchable guidance (RAG) on topics such as polyphenols.

### Meals and preferences

- [ ] **Onboarding questions:** Allergies, diet, goals and dislikes, all skippable.
- [ ] **Recipe book:** Star dishes to find them quickly.
- [ ] **Usual foods:** Suggest what the user often eats at that time of day.
- [ ] **Duplicate check:** Ask "Is this your homemade pizza?" when a photo looks like an existing dish.

### Decisions needed

- [ ] **Chat model:** Claude Sonnet 5.6 is a placeholder until we compare options.
- [ ] **Duplicate check method:** Proposed: the photo analysis also looks for a match among about 30 usual dishes.
- [ ] **Embedding model:** Needed before building the nutrition library.
- [ ] **Seasonal data:** Which source, and which regions first?

## Decisions made

- [x] **API:** The native app calls HTTP endpoints under `/api/v1`. API keys stay on the server.
- [x] **One repo:** The API and mobile app live side by side and deploy separately.
- [x] **AI provider:** OpenRouter.
- [x] **Database:** Neon Postgres with Drizzle, using the `pg` driver.
- [x] **Database region:** Ohio (`us-east-2`).
- [x] **Accounts:** Anonymous first, with sign-in added later.
- [x] **Saving meals:** Save every meal, and make the recipe book the starred dishes.
- [x] **Dish ingredients:** Start with those used in two of the last three times. With only one or two past meals, use the latest.
- [x] **Onboarding:** Every question can be skipped.
- [x] **Targets:** Users choose their own, with a suggested default.
- [x] **Photos:** Deleted after analysis.
- [x] **Nutrients:** Looked up in our own food table and added up in code, never supplied by the AI. In the first release, except polyphenols.
- [x] **Food sources:** Use the entry for the user's country, then USDA, then show "no data", and never blend sources. Start with Australia and add other countries when there are enough users.
- [x] **User's country:** Comes from the phone's region setting, not its location, and can be changed in preferences. Changing it never alters saved meals.
- [x] **Name:** The app is Bear Tracks, and its character is Bear for now. Check trademarks, app stores and domains before publishing.
- [x] **First release:** Photo logging, editing, nutrients, plant counts and preferences. Bear the character comes later.
