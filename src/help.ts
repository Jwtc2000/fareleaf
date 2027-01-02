import type { Key } from './i18n'

/**
 * What Help says: the how-to articles, the questions, and what is new.
 *
 * <b>…</b> holds a button's or a field's own name, word for word, in every
 * language (help.test.ts). So renaming a button fails until its article says
 * the new name.
 */
export interface Article {
  /** Its address, `#/help/<id>`. Kept once released, because people save links. */
  id: string
  title: Key
  steps: Key[]
  /** What else is worth knowing, under the steps. */
  notes?: Key[]
}

const OPEN_SETTINGS: Key = 'Open the report, then the menu at the top of it.'
const TAP_EXPORT: Key = 'Open the report and tap <b>Export</b>.'
const CHECK: Key = 'Check what it filled in. The amount and the date matter most.'
const SAVE: Key = 'Tap <b>Save expense</b>. From the home screen, it goes into the report its date belongs to, or starts a new one.'

export const ARTICLE_GROUPS: { title: Key; articles: Article[] }[] = [
  {
    title: 'Getting receipts in',
    articles: [
      {
        id: 'scan',
        title: 'Scan a receipt',
        steps: ['Tap <b>Scan receipt</b> and take a photo with the whole receipt in it.', CHECK, SAVE],
        notes: ['For a stack of paper receipts, tap <b>Save and scan next</b> instead.'],
      },
      {
        id: 'add-many',
        title: 'Add many receipts at once',
        steps: [
          'Tap <b>Add many</b> and choose all the photos and PDFs together.',
          "Keep the app open. Receipts are read on this device, and each one is saved as soon as it's read.",
          'Open each one listed under <b>To check</b>, and compare it with its photo.',
        ],
        notes: ['From the home screen, they are sorted into reports by date. Inside a report, they all go into that one.'],
      },
      {
        id: 'email',
        title: 'Add a receipt from an email',
        steps: [
          'Open the email, select all of its text and copy it.',
          'In Fareleaf, tap <b>Paste an email</b> and paste it into the box.',
          CHECK,
          SAVE,
        ],
        notes: ['Is the receipt attached to the email as a PDF or a photo? Save it to this device, then choose it.'],
      },
      {
        id: 'install',
        title: 'Put Fareleaf on your phone',
        steps: [
          "Open Safari's menu beside the address, then tap Share.",
          'Tap Add to Home Screen. It may be under View More.',
          'Open Fareleaf from its new icon.',
        ],
        notes: [
          "On Android, use the install option in Chrome's menu instead.",
          'Already have receipts in Safari? Tap <b>Back up now</b> there, then <b>Restore</b> that file in the new app.',
        ],
      },
    ],
  },
  {
    title: 'During the trip',
    articles: [
      {
        id: 'trip',
        title: 'Set the trip dates and meal allowance',
        steps: [
          OPEN_SETTINGS,
          'Under <b>Trip dates</b>, enter the first and last day.',
          'Under <b>Daily meal allowance</b>, enter what your company pays for a day.',
        ],
        notes: [
          "Uncheck a meal your company doesn't pay for on that day of the trip. A third of the daily allowance comes off, or the amount you enter for that meal. This goes by the trip dates you enter.",
        ],
      },
      {
        id: 'currencies',
        title: 'Enter receipts in another currency',
        steps: [
          'Enter the amount as it is on the receipt, and check the currency beside it.',
          OPEN_SETTINGS,
          'Under <b>Exchange rates</b>, see the rate found for each date, or enter one of your own.',
        ],
        notes: [
          "Rates come from Frankfurter (frankfurter.dev), based on central bank rates. Your bank's own rate will differ a little.",
          'If you know what your card was charged, enter that on the expense. It is used instead of the rate.',
          'Totals are in US dollars until you choose another <b>Home currency</b> in the menu.',
        ],
      },
      {
        id: 'hotel',
        title: 'Split a hotel bill',
        steps: [
          'Open the hotel expense and check that its category is <b>Lodging</b>.',
          'Tap <b>Split this bill</b>, and enter the amount, date and category of the first item, such as breakfast.',
          'Add any other items, then tap <b>Save expense</b>.',
        ],
        notes: ["The items come off the hotel's amount, so the report's total stays the same. Each one keeps the receipt."],
      },
      {
        id: 'mileage',
        title: 'Add mileage',
        steps: [
          'In a report, tap <b>Add expense</b>, then <b>Mileage</b>.',
          'Enter the distance and the rate your company pays.',
          'Enter a title, such as where you drove, then tap <b>Save expense</b>.',
        ],
      },
      {
        id: 'personal',
        title: 'Leave out what you pay yourself',
        steps: [
          'Open the expense, then <b>More details</b>.',
          'Under <b>Personal amount (you repay)</b>, enter your part of it.',
          'Tap <b>Save expense</b>. The PDF takes your part off the total your company pays.',
        ],
      },
    ],
  },
  {
    title: 'The finished report',
    articles: [
      {
        id: 'export',
        title: 'Export a finished report',
        steps: [
          TAP_EXPORT,
          'Fix anything listed under <b>Before you export</b>.',
          'Tap <b>Export as PDF</b> for a report with every receipt in it, or <b>Export as CSV</b> for a spreadsheet.',
          'Send the file, then tap <b>Mark as filed</b>.',
        ],
        notes: ['To give the file another theme or language, tap <b>Change</b> before you export.'],
      },
      {
        id: 'pdf',
        title: 'Put your name, project and logo on the PDF',
        steps: [
          'On the home screen, open the menu at the top.',
          'Under <b>Profile</b>, enter your name, employee ID and cost center.',
          'Under <b>Project numbers</b>, add the projects you charge to. Pick one for each report in its own menu.',
          'Under <b>PDF theme</b> and <b>PDF logo</b>, choose how it looks.',
        ],
      },
      {
        id: 'copy',
        title: 'Copy expenses into Oracle or another system',
        steps: [
          TAP_EXPORT,
          'Tap <b>Copy to expense system</b>.',
          'Tap a line to copy it, then paste it into Oracle or whichever system you use.',
          'Tap <b>Mark entered</b> to go on to the next expense.',
        ],
        notes: ['Typing on another computer? Send yourself the list and copy from there.'],
      },
    ],
  },
  {
    title: 'Keeping your receipts safe',
    articles: [
      {
        id: 'backup',
        title: 'Back up your receipts',
        steps: [
          'On the home screen, tap <b>Back up now</b>.',
          'Save the file somewhere other than this device, such as iCloud Drive or Google Drive.',
        ],
        notes: ['One file holds every report and every receipt photo. Make a new one after each trip.'],
      },
      {
        id: 'move',
        title: 'Move to a new phone or computer',
        steps: [
          'On the old device, tap <b>Back up now</b> and save the file where both can reach it.',
          'On the new one, open Fareleaf and tap <b>Restore</b>.',
          'Choose the file, then check that your reports are there.',
        ],
        notes: ['Reports already on the new device stay, unless the file has a copy of them.'],
      },
    ],
  },
]

export const ARTICLES: Article[] = ARTICLE_GROUPS.flatMap((group) => group.articles)
export const articleById = (id: string): Article | undefined => ARTICLES.find((article) => article.id === id)

export const QUESTIONS: { question: Key; answer: Key }[] = [
  {
    question: 'Where are my receipts kept?',
    answer: 'They are read and kept on this device, and never uploaded. The app works with no signal, too.',
  },
  {
    question: 'Can I lose my receipts?',
    answer:
      "There is no copy on a server, so back up now and then. Clearing this site's data, deleting the app or changing devices can leave you without your receipts. A browser can also clear saved data to free up space or, in a Safari tab, after about a week without a visit.",
  },
  {
    question: 'Can I use it on both my phone and my computer?',
    answer: 'Yes, but each keeps its own receipts. To bring them across, back up on one and restore on the other.',
  },
  {
    question: 'Can my company see my receipts?',
    answer: 'Only the ones you send. Receipts and reports stay on this device until you export or share a file yourself.',
  },
  { question: 'Does it cost anything?', answer: 'Every feature is free, with no account and no ads.' },
  {
    question: 'Which receipts can it read?',
    answer:
      'It reads receipts in English, French, Spanish, German, Italian, Portuguese, Dutch, Japanese and Chinese. With other languages, expect to type most of it in yourself.',
  },
  {
    question: 'It read something wrong. What can I do?',
    answer:
      'Type over it, before you save or later. A flat receipt in good light, with the photo in focus, is read best. If the photo is sideways, tap <b>Rotate</b>.',
  },
  {
    question: 'Why does a total leave some expenses out?',
    answer:
      "They have no exchange rate yet. Connect to the internet and open the report, and the app looks it up. Or enter one in the report's menu, under <b>Exchange rates</b>.",
  },
  {
    question: 'I deleted something by mistake. Can I get it back?',
    answer: 'Tap <b>Undo</b> within 20 seconds. After that, only a backup you made earlier can bring it back.',
  },
  {
    question: 'Where did my report go?',
    answer:
      'A report marked as filed moves to the bottom of the home screen, under <b>Filed</b>. To move it back, open its menu and change its <b>Status</b>.',
  },
  {
    question: 'How do I get the newest version?',
    answer: 'When the app says that a new version is ready, tap <b>Refresh</b>. Your receipts stay as they are.',
  },
]

export interface News {
  /** The release that brought it, and its day, as CHANGELOG.md has them (help.test.ts). */
  version: string
  date: string
  title: Key
  text: Key
  /** The article that shows how. */
  article?: string
}

/** What people would want to hear about, newest first. Fixes stay in CHANGELOG.md. */
export const NEWS: News[] = [
  {
    version: '1.73.0',
    date: '2027-01-02',
    title: 'Automatic exchange rates',
    text: "Each expense in another currency gets the rate for its own date. You can still enter your own, or your card's charge.",
    article: 'currencies',
  },
  {
    version: '1.72.0',
    date: '2027-01-02',
    title: 'Help and FAQ',
    text: 'How to do each thing, step by step, and answers to common questions.',
  },
  {
    version: '1.71.0',
    date: '2027-01-02',
    title: 'Project numbers',
    text: 'Add one from inside a report, in its settings.',
    article: 'pdf',
  },
  {
    version: '1.70.0',
    date: '2027-01-02',
    title: 'Scan receipt',
    text: 'It is now inside each report too, and the receipt goes straight into that one.',
    article: 'scan',
  },
  {
    version: '1.69.0',
    date: '2027-01-01',
    title: 'Trip summary',
    text: 'Before you export, see what the trip came to and what is still missing.',
    article: 'export',
  },
  {
    version: '1.68.0',
    date: '2027-01-01',
    title: 'Receipts are read more accurately',
    text: 'A newer text reader gets the amount and the date right far more often. It reads Japanese and Chinese too.',
  },
  {
    version: '1.67.0',
    date: '2027-01-01',
    title: 'PDF themes',
    text: 'A summary with the total, then a page for every receipt, in the look you choose.',
    article: 'pdf',
  },
  {
    version: '1.67.0',
    date: '2027-01-01',
    title: 'Your own logo',
    text: "Print your company's logo on the PDF in place of Fareleaf's.",
    article: 'pdf',
  },
  {
    version: '1.64.0',
    date: '2027-01-01',
    title: 'Reports in other languages',
    text: 'Use the app in one language and send the report in another.',
    article: 'export',
  },
  {
    version: '1.63.0',
    date: '2027-01-01',
    title: 'Home currency',
    text: 'Totals no longer have to be in US dollars.',
    article: 'currencies',
  },
  {
    version: '1.62.0',
    date: '2027-01-01',
    title: 'Meal allowance, day by day',
    text: 'See what is left each day, without the meals your company skips.',
    article: 'trip',
  },
  {
    version: '1.60.0',
    date: '2027-01-01',
    title: 'Add a receipt from an email',
    text: 'Copy the email and paste it in. The merchant, date and total are filled in for you.',
    article: 'email',
  },
  {
    version: '1.59.0',
    date: '2027-01-01',
    title: 'Hotel bill splitting',
    text: 'Move breakfast or the minibar to its own category. Both keep the receipt.',
    article: 'hotel',
  },
  {
    version: '1.58.0',
    date: '2027-01-01',
    title: 'Copy to expense system',
    text: 'Tap a line to copy it, then paste it into Oracle or whichever system you use.',
    article: 'copy',
  },
  {
    version: '1.57.0',
    date: '2027-01-01',
    title: 'Mileage',
    text: "Enter the distance and your company's rate. The app never tracks where you are.",
    article: 'mileage',
  },
  {
    version: '1.55.0',
    date: '2027-01-01',
    title: 'Dark mode',
    text: 'It follows your device. To choose light or dark yourself, open <b>Appearance</b> in the menu.',
  },
]
