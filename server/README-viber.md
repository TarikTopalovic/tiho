# Viber bot

`server/viber.ts` answers messages sent to a Viber bot on `POST /viber/webhook`. To everyone it is a friendly recipe bot (it looks
recipes up by name or ingredient in `src/covers/recipe.ts`). Whoever sends the secret word (`tenants/<id>.json` "door") gets the
help instead: the emergency numbers as plain text, a link to the cover site and a reminder to delete the chat.

## Read this first

- **Since February 2024 Viber bots need a commercial agreement with Rakuten Viber.** The fees are unknown to us. Nothing here can
  go live until the NGO has such an agreement and a bot account; that is a decision for a person, not for this code.
- **Viber sees everything that is typed to the bot.** Bot chats are not end-to-end encrypted, so the secret word, once sent over Viber,
  is known to Viber. Decide whether that is acceptable, or use a separate word for the bot (change `replyFor` to compare with it).
- **Numbers go out as plain text.** Viber's keyboard buttons with a `tel:` link are undocumented, so we do not rely on them. Phones
  make plain digit groups tappable anyway.

## Setup (once the account exists)

| Variable | Meaning |
| --- | --- |
| `VIBER_AUTH_TOKEN` | The bot's token. Required: without it the endpoint answers 503. Put it only in the server's environment. |
| `VIBER_API_BASE` | Default `https://chatapi.viber.com/pa`. Tests point it at a fake server. |
| `VIBER_COVER_URL` | The cover site's address, sent in the help (for example `https://domaca-kuhinja.example/`). |
| `VIBER_BOT_NAME` | The name shown in the chat. Default "Domaća kuhinja": pick one that fits the cover. |

Then tell Viber where the webhook is (once, from any shell, with the token in the environment):

```
curl -X POST https://chatapi.viber.com/pa/set_webhook -H "X-Viber-Auth-Token: $VIBER_AUTH_TOKEN" \
  -d '{"url":"https://<server>/viber/webhook","event_types":["message"]}'
```

## What it does with a call

1. Reads the raw body and checks `X-Viber-Content-Signature` (hex HMAC-SHA256 of the body under the token, compared in constant time)
   **before parsing anything**. A wrong signature is a 403 and nothing is sent.
2. For a text message, works out the answer and sends it with `POST {VIBER_API_BASE}/send_message` (header `X-Viber-Auth-Token`).
3. Always answers 200 once the signature is right, even if Viber's send fails (a failed send is logged by status code only);
   otherwise Viber would deliver the message again and the person would get two answers.

## What it keeps

Nothing. No message text, no sender id and no log of either is written anywhere. One in-memory counter limits all calls together to
600 a minute. Errors log only a name or a status code.

Tested against a fake Viber API in `tests/viber.node.test.ts`.
