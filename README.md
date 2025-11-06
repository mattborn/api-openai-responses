## Dev locally

```
npm i
npm run dev
```

## Deploy

```
gcloud functions deploy openai-responses \
--allow-unauthenticated \
--no-gen2 \
--runtime=nodejs20 \
--trigger-http \
--update-env-vars OPENAI_API_KEY=PASTE_KEY_HERE

```

## Test

```bash
npm run test
```

See `test.js` for usage example with enum-based schema and descriptions appended to input prompt.

For an alternative approach using schema-based descriptions (currently not working as expected):

```bash
node test2
```

See `test2.js` for usage example with `.describe()` on check objects.
