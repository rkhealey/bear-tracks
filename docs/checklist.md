# Features and decisions

Tick an item when it's built and tested, or when a decision is made. Keep each
item to two sentences at most; the detail lives in [product.md](product.md).

## Done

- [x] **Project setup:** Next.js, Tailwind, Storybook, Rive and the AI SDK.
- [x] **Playground:** Pages for testing chat and the character in a browser.
- [x] **Mobile app setup:** Expo app in the same repo, with screens built in Storybook. One sample screen so far.
- [x] **Draft database schema:** Tables and a first migration, tested on a temporary Postgres.

## Build now: first release

Photograph a meal, correct it, save it, and see how many plants you've eaten
this week. No Fido yet.

### Foundations

- [ ] **Schema update:** Link meal items straight to ingredients, so plants can be counted without nutrient data.
- [ ] **Live database:** Create the Neon project and apply the migration.
- [ ] **Anonymous accounts:** Created on first launch, with nothing to fill in.
- [ ] **AI limits:** Per-user photo limits, a limit on new accounts and a daily spending cap.
- [ ] **Delete my data:** The user can delete their account and everything in it.
- [ ] **Error reporting:** Send errors to Sentry. They only go to the server log for now.

### Meals

- [ ] **Photo logging:** AI suggests the foods and ingredients. The user confirms before anything is saved.
- [ ] **Edit and delete:** Change or remove meals, foods and ingredients. Users can also add them by hand.
- [ ] **Ingredient list:** A few hundred common ingredients, each marked as a plant or not.
- [ ] **Weekly plant count:** Counts different plant foods towards a target of 30.

### Preferences

- [ ] **Preferences screen:** Save and edit allergies, diet, goals, likes and dislikes. Nothing acts on them until Fido arrives.

### Release

- [ ] **Mobile screens:** Build each screen in Storybook, then connect it to the API.
- [ ] **Hosting:** Put the API online with its production keys.
- [ ] **App store basics:** Privacy policy, health disclaimer and store listings.

### Decisions needed

- [ ] **Database region:** Where will most users be?
- [ ] **Photo model:** Compare options on accuracy and cost, using real food photos.
- [ ] **Look and feel:** The app's font, colours and design tokens.

## Build later

### Soon after release

- [ ] **Reuse a dish:** Pick a past dish and adjust it without changing past meals.
- [ ] **App checks:** App Attest and Play Integrity, to block fake clients. Needed before promoting the app widely.
- [ ] **Apple and Google sign-in:** Optional, so a lost phone doesn't mean lost history.

### Fido

- [ ] **Basic chat:** The endpoint is built, but hasn't been tested with a real OpenRouter key.
- [ ] **Chat with context:** Fido knows the user's preferences, recent meals and today's summary.
- [ ] **Mirroring:** Recent meals set one of three moods, which drives both the animation and the tone.
- [ ] **Character animation:** Replace the sample van with Fido's own Rive file, covering all three moods.
- [ ] **Allergy checks:** Enforced in code, never left to the AI. Must ship with Fido's first food suggestions.
- [ ] **Allergen review:** Tag allergens on common foods. Allergy checks depend on it.
- [ ] **Disordered eating safeguards:** A gentler path without targets or numbers. Must ship with Fido.
- [ ] **"Did you like it?":** Fido asks about new foods and remembers the answer.

### Nutrition

- [ ] **Food data:** Import nutrients from USDA FoodData Central.
- [ ] **Daily summary:** Totals such as protein, calculated in code.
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
- [x] **Database:** Neon Postgres with Drizzle.
- [x] **Accounts:** Anonymous first, with sign-in added later.
- [x] **Saving meals:** Save every meal, and make the recipe book the starred dishes.
- [x] **Dish ingredients:** Start with those used in two of the last three times. With only one or two past meals, use the latest.
- [x] **Onboarding:** Every question can be skipped.
- [x] **Targets:** Users choose their own, with a suggested default.
- [x] **Photos:** Deleted after analysis.
- [x] **First release:** Photo logging, editing, plant counts and preferences. Fido the character comes later.
