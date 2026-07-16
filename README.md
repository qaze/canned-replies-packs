# Canned Replies Packs

Ready-to-import reply packs and the JSON pack format for **[Text Expander Keyboard](https://cannedreplies.app/?ct=github)** — an iOS custom keyboard that stores reusable text snippets ("canned replies") and inserts them anywhere you type.

A **pack** is a single JSON file: a themed set of replies, optionally organized with color-coded tags. Import one in the app via **Settings → Import Collection**.

## Get a pack

| Pack | What's inside |
|---|---|
| [Developer PR Review](packs/developer-pr-review.json) | Review comments you type every day — nits, blockers, approvals, "please add a test" |
| [Customer Support for Indie Devs](packs/customer-support-indie-devs.json) | Bug reports, refunds, feature requests, App Store review replies |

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
