# Canned Replies Packs

Ready-to-import reply packs and the JSON pack format for **[Text Expander Keyboard](https://cannedreplies.app/?ct=github)** — an iOS custom keyboard that stores reusable text snippets ("canned replies") and inserts them anywhere you type.

A **pack** is a single JSON file: a themed set of replies, optionally organized with color-coded tags. Import one in the app via **Settings → Import Collection**.

## Get a pack

| Pack | What's inside |
|---|---|
| [AI Assistant Prompts](packs/ai-assistant-prompts.json) | Reusable prompt shells for summarizing, rewriting, planning, decisions, meetings, email, analysis, and quality checks with clipboard-aware inputs. |
| [Brainrot Replies](packs/brainrot-reply-pack.json) | React to anything with peak internet brainrot. 95 ready-to-send replies — aura, cooked, unc status, Italian brainrot and more — importable into Text Expander in one tap. |
| [Corporate Brainrot](packs/corporate-brainrot.json) | Workplace-safe replies mixing office jargon, meeting fatigue, async energy, soft pushback, and lightly absurd corporate humor. |
| [Customer Support for Indie Developers](packs/customer-support-indie-devs.json) | Practical support replies for app makers covering troubleshooting, bug reports, refunds, feature requests, escalation, app reviews, and closing loops. |
| [Dating App Replies](packs/dating-app-replies.json) | Respectful dating app openers, questions, scheduling snippets, safety boundaries, follow-ups, and kind rejection messages. |
| [Developer PR Review](packs/developer-pr-review.json) | Reusable developer communication snippets for pull requests, review comments, standups, bugs, testing, releases, and incidents. |
| [Introvert Survival](packs/introvert-survival.json) | Warm boundary-setting replies for declining plans, delayed messages, phone calls, social battery, rescheduling, and leaving early. |
| [Kaomoji Pack](packs/kaomoji-pack.json) | Type ¯\_(ツ)_/¯ and 29 more kaomoji anywhere from your iPhone keyboard — shrug, table flip, bear, heart eyes — without building text replacements one by one in Settings. |
| [Marketplace Survival](packs/marketplace-survival.json) | Reply faster without repeatedly typing the same text. Marketplace Survival: 10 ready-to-send replies you can import into Text Expander in one tap. |
| [Parent Brainrot Translator](packs/parent-brainrot-translator.json) | Parent-friendly teen slang snippets with paired use-it and explain-it replies for aura, cooked, no cap, rizz, delulu, lock in, and more. |
| [Reaction Pack](packs/reaction-pack.json) | Short reusable chat reactions for agreement, disbelief, approval, disapproval, awkwardness, chaos, congratulations, and sympathy. |

More packs with previews: **[cannedreplies.app/packs](https://cannedreplies.app/packs/?ct=github)**

**To use:** download the `.json`, open it on your iPhone (AirDrop, Files, or iCloud), then in the app: Settings → Import Collection.

## Pack format

Validated by [`schema/pack.schema.json`](schema/pack.schema.json) (JSON Schema 2020-12):

```json
{
  "version": "1.2",
  "title": "My Pack",
  "description": "What this pack is for.",
  "tags": [
    { "id": 1, "title": "Support", "color_index": 5 }
  ],
  "replies": [
    {
      "title": "Greeting",
      "text": "Hi! Thanks for reaching out — how can I help?",
      "type": "text",
      "group": 1,
      "sorting_key": 0
    }
  ]
}
```

- `title` / `description` at the top level are used by pack directories; the app ignores them on import.
- `group` links a reply to one tag id; `tag_ids` (array) overrides it for multiple tags.
- `sorting_key` orders replies on the keyboard, ascending.

### Magic variables

Replies can contain live placeholders, replaced at insertion time (case-insensitive):

| Variable | Inserts |
|---|---|
| `%%DATE%%` | Current date (device locale) |
| `%%TIME%%` | Current time (`HH:mm`) |
| `%%DATETIME%%` | Date + time |
| `%%CLIPBOARD%%` | Current clipboard text |
| `%%CURSOR%%` | Nothing — marks where the cursor lands |
| `%%RANDOM:a\|b\|c%%` | One random option |
| `%%DATE +2d%%` | Date with offset (`d`/`w`/`m`/`y`) |
| `%%DATE:yyyy-MM-dd%%` | Custom `DateFormatter` pattern |

## Generating packs with AI

The format is documented for AI agents at [cannedreplies.app/llms.txt](https://cannedreplies.app/llms.txt) — point an assistant at it and ask for "a pack of replies for X" to get an import-ready file.

## Contributing a pack

1. Create `packs/your-pack-name.json` following the schema (top-level `title` + `description` required for listing).
2. Run `node validate.mjs` — it must pass.
3. Open a PR. Useful, non-spammy packs of 10+ replies are welcome; the best ones get published with a preview page on [cannedreplies.app/packs](https://cannedreplies.app/packs/?ct=github).

## License

[MIT](LICENSE) — packs are free to use, remix, and redistribute.
