# Help translate Fareleaf

The app's screens are in eleven languages: English, Arabic, German, Spanish, French, Italian, Portuguese, Hindi, Japanese,
Korean and Chinese. Portuguese has a version for Brazil and one for Portugal, and Chinese has simplified and traditional
characters. No native speaker has checked any of the translations yet, so if you grew up with one of these languages, an
hour of your reading is the most useful help there is.

I answer in English. If that isn't your language, a machine translation of your message is fine.

## Report wording that sounds wrong

You don't need to know any code. Open a
[bug or idea](https://github.com/Jwtc2000/fareleaf/issues/new?template=1-bug.yml) and say:

- the language, and which country's version of it you speak
- the screen, and the text as it is now
- what it should say, and why

Tick the last box on the form, about the Apache License. Without it I can't use your wording. Take any screenshot
from a made-up report, never from real receipts.

## Fix it yourself

1. Find the text in [`src/languages/`](../src/languages/), one file for each language. The English is on the left of the
   colon and the translation is on the right, sometimes on the next line.
2. Change only the translation. The English is how the app finds it.
3. Run `npm run typecheck` and `npm test`, then look at the screen in the app: `npm run dev`, then Menu → Language.
   Long words can push a button out of shape on a phone.
4. Send a pull request as [CONTRIBUTING.md](../CONTRIBUTING.md#pull-requests) describes, with each commit signed off.

Some parts of a text have to stay as they are:

| In the text | What it is |
| --- | --- |
| `{n}`, `{report}`, `{date}` | The app fills these in. Keep the name inside the braces in English, and move it to where your language wants it. |
| `<b>`, `<terms>`, `<mail>` | These mark bold text and links. Keep both the opening and the closing one. |
| ` \| ` in Arabic | It separates the forms for 2, for 3 to 10, for 11 to 99, and for 100. Keep all four, in that order. |
| Fareleaf | The name stays as it is in text. In some languages the logo is written differently; that is a picture, not part of these files. |

## Write it like this

- **Use plain, short words**, the ones a phone's own settings use in your language.
- **Use one word for one thing.** "Report", "receipt" and "expense" each have a settled translation. Search the file for it
  before you choose another. To change one, change it everywhere in the file.
- **Keep the way of addressing people** the file already has, such as "tú" in Spanish, "vous" in French and "Sie" in German.
- **Machine translation is fine as a start**, if you read the language well and have checked every line. Please say that you
  used it.

## Add a language

[Open an issue](https://github.com/Jwtc2000/fareleaf/issues/new?template=1-bug.yml) first, so that we can agree on it. A new
language needs someone who reads it well and can translate new text now and then. It is one new file in `src/languages/`,
copied from [`es.ts`](../src/languages/es.ts), and two lines in [`src/i18n.ts`](../src/i18n.ts). The type check lists anything
that is missing. I add its logo and its page in this folder myself.

## These pages

The `README` files in this folder are short translations of the [main README](../README.md). Corrections to them are welcome in the same
two ways. If you change what one of them says, not only how it says it, change the English page too.

## What stays in English

- **The [license](../LICENSE), [Terms of Use](https://fareleaf.com/docs/terms.html),
  [Privacy Policy](https://fareleaf.com/docs/privacy.html) and
  [Consumer Health Data Privacy Policy](https://fareleaf.com/docs/consumer-health-data.html).** Only the English text is official.
  Where a page here sums one up, that is a courtesy, and the English applies.
- **Exported PDFs and CSVs**, because the person who approves a report may not read the traveler's language.
- **What the app stores**, such as category names. They are translated only on screen.

Reading receipts in another language is separate from the app's screens. To help with that, send a made-up receipt on the
[receipt form](https://github.com/Jwtc2000/fareleaf/issues/new?template=2-receipt.yml).
