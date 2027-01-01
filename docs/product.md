# Product

Bear Tracks is a nutrition tracker and accountability partner: a React Native app
with an animated character the user can talk to.

Status: this describes the whole product. The first release leaves out Bear
the character, and [checklist.md](checklist.md) lists what it includes. Only
basic chat and photo analysis endpoints are built so far.

## Bear, the character

- Supportive, empathetic, and a knowledgeable nutrition guide and coach.
- Mirrors the user. After a big night of drinking and greasy food, Bear is
  couch-bound too, and might suggest a giant glass of water and some
  raspberries.
- Knows the user's preferences, usual foods and recent meals, and checks them
  before suggesting anything.

Examples of what Bear should be able to say:

- "You've already eaten 20 different plant foods this week, let's try to make
  it to thirty."
- "Your diet is looking pretty good today, but you've only had 40 grams of
  protein. How about some chicken with dinner tonight?"

## Principles

1. **Code works out the facts; the model does the talking.** Totals, plant
   counts and Bear's state are calculated and handed to the model. It never
   adds up numbers itself.
2. **Allergies are hard rules, checked in code.** A food whose allergens
   haven't been reviewed is unknown, not safe. If the user skipped the allergy
   question, Bear doesn't assume they have none.
3. **Suggestions respect diets and dislikes.** Code removes disliked foods, and
   foods ruled out by a strict diet such as plant-based only, before Bear sees
   the options. Looser diets and goals only guide.
4. **Mirroring is company, not punishment.** Bear never shames the user and
   never rewards undereating. Signs of disordered eating get a gentler path,
   without targets or numbers.
5. **Meals, photos and chats are sensitive.** Users can delete everything. Use
   only AI providers that don't retain or train on the data.

## How it works

- **Photos:** a vision model suggests foods and portions, the user confirms or
  corrects them, and only then is the meal saved. Photos are deleted after
  analysis.
- **Nutrients:** stored per 100g and matched on ingredient and preparation, such
  as raw, cooked or pickled. Each food records its source: we use the entry for
  the user's country, then USDA, and never blend the two. The first country is
  Australia. A food with no match shows "no data", never zero. Amounts are shown as approximate.
- **Seasonal food:** a table by region and month.
- **Usual foods:** a query over past meals, by frequency and meal type.
- **Ingredients:** "anchovies" is one ingredient however many ways the food data
  lists it. Plant counts, seasons, opinions and allergies use ingredients.
- **Bear's state:** calculated on the server from recent meals. The same value
  drives the animation and the tone of the chat, so they always match.
- **Targets:** the user chooses their own, with a sensible suggested default.
- **RAG:** only for written guidance, such as why polyphenols matter. It will
  use `pgvector` in the same database. The table comes with that step, because
  its column size depends on the embedding model.

## Reusing meals

- Every meal is saved. Eating the same dish 50 times makes one dish and 50
  history entries. Editing today's meal never changes a past one.
- **Add food** offers usual dishes for that time of day, then the recipe book
  (starred dishes), then search across everything.
- **What a dish starts with:** ingredients from at least two of the last three
  times it was eaten. If it has only been eaten once or twice, the latest
  version. So one-off anchovies don't stick, but a repeated change does.
- Occasional ingredients are offered as one-tap additions.
- When a photo looks like an existing dish, ask "Is this your homemade pizza?"
  rather than creating a duplicate.

## Food preferences

Onboarding and the preferences screen edit the same data.

- **Onboarding** asks a few skippable questions: allergies, diet, goals, and
  foods they don't like. Timezone and region come from the phone.
- **The preferences screen** shows all of that plus targets and everything Bear
  has learned, so the user can correct any of it at any time.
- **Bear learns too.** After a new food it might ask "Did you like the
  anchovies?" At most one question a day, and never twice about one food.
- **A dislike is not an allergy.** If someone says a food made their mouth itch,
  Bear asks whether to record an allergy. Bear never removes one.
- Logging a disliked food is fine and gets no comment.

## Accounts and security

- **First launch:** the API creates an anonymous user and returns a token. The
  app keeps it in secure storage and sends it with every request.
- **Every query is limited to the signed-in user's ID**, taken from the token
  and never from the request body.
- **Limits:** per-user AI limits, a limit on new accounts, and a daily spending
  cap for the whole app.
- **Soon after the first release:** App Attest (iOS) and Play Integrity
  (Android) when an account is created, and an optional Apple or Google sign-in
  linked to the same user, so a lost phone doesn't mean lost history. Until
  then, the limits above are the only protection against scripted abuse.

## Endpoints

All under `/api/v1`.

| Endpoint              | Purpose                                 | Status            |
| --------------------- | --------------------------------------- | ----------------- |
| `POST /accounts`      | Create an anonymous account             | Planned           |
| `DELETE /accounts/me` | Delete the user and their data          | Planned           |
| `/preferences`        | Everything on the preferences screen    | Planned           |
| `/dishes`             | List, search, star, rename and delete   | Planned           |
| `/meals`              | Save, list, edit and delete meals       | Planned           |
| `POST /meals/analyze` | Photo in, suggested items out           | Built, no auth    |
| `GET /today`          | Totals, plant count and Bear's state    | Planned           |
| `POST /chat`          | Talk to Bear                            | Built, no context |

## Build order

[checklist.md](checklist.md) says what is in the first release and what comes
later. This is the order for the first release:

1. Database, anonymous accounts and AI limits
2. Ingredient list, and saving, editing and deleting meals
3. Photo logging
4. Food data and nutrient breakdown
5. Weekly plant count
6. Preferences

## Database

Neon Postgres with Drizzle. The draft schema is in
`apps/api/server/db/schema/`.
