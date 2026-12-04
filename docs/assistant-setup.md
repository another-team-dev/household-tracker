# Text assistant setup

1. Apply the assistant request-budget migration to the Supabase environment and deploy
   the `assistant` Edge Function.
2. Configure `GEMINI_API_KEY` and `GEMINI_MODEL` in Supabase Edge Function secrets. Pick
   a model available to the team's Google AI project that supports structured output.
3. Set `LIVE_ASSISTANT = true` in `app/js/config.js` and publish the frontend only after
   a successful request with a staging guest account. The browser never receives the Gemini key.

The function verifies the current guest/account and household membership. Gemini
receives the message, a short conversation history, and up to 200 active inventory
rows (name, quantity, unit, due date). It can answer inventory questions or suggest
new items; the user must confirm before a suggestion is saved. Text editing or
deletion of existing stock, live image input and live microphone input are outside
this integration. Chats are session-only, as before. The camera and microphone
still play clearly labelled examples with a separate confirmation.

Use `/?mock&assistant` for a local UI check. It simulates replies locally. Try `add Apples` to see the proposed-item review and save flow.
For release testing, use a staging household, verify a real response, confirm a
suggested batch, and check that a different household cannot read it.
