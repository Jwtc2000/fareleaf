import type { Report, Expense } from './types'
import { cardCharge, currencyOf, homeOf, inHome, moneyDecimals, rateOf, roundMoney, type HomeFields } from './types'
import { personalPortion } from './mealAllowance'
import { loadExportLanguage, t, tMaybe, type Key } from './i18n'
import { getProfile, projectOf } from './profile'
import { safeFileName, shareOrDownloadFile } from './share'

// New columns go after the ones already there (the home currency's in 1.35.0,
// US dollars unless the report says otherwise, and the last three in 1.61.0): a
// spreadsheet or an import that goes by position still finds the others where
// they were.
const HEADERS = [
  'Date',
  'Title',
  'Merchant',
  'Category',
  'Amount',
  'Personal Amount',
  'Currency',
  'Notes',
  'Amount in {currency}',
  'Personal Amount in {currency}',
  'Report Name',
  'Project Number',
  'Exchange Rate to {currency}',
] satisfies Key[]

// After those, and only for a report with a drive in it, so that the file of
// any other report stays as it was.
const MILEAGE_HEADERS = ['Distance', 'Distance Unit', 'Rate per Unit'] satisfies Key[]

// Prepended to the CSV text so Excel on Windows reads non-ASCII
// merchant/title text as UTF-8 instead of guessing the wrong encoding.
const UTF8_BOM = '﻿'

// A cell whose first character is one of these is read as a formula by
// Excel/Sheets rather than literal text (CWE-1236 / CSV injection) — applied
// to every field this app doesn't generate itself. Date and Category look
// like fixed vocabularies but aren't: both are plain strings on Expense, and
// a restored backup can carry anything in them, so they get the same guard.
// A real ISO date or category name never starts with one of these characters,
// so nothing legitimate is altered. The amounts are the exception:
// they are numbers this file formats, where a leading "-" must stay a literal
// minus sign.
function neutralizeFormula(value: string): string {
  // Tab and carriage return too: some spreadsheet imports trim leading
  // whitespace and then evaluate what is left.
  const start = /^\s*[=+\-@＝＋－＠]|^[\t\r]/.test(value) ? `'${value}` : value
  // Where the decimal mark is a comma, a spreadsheet splits this file at
  // semicolons instead, so a formula after one (or after a tab or a line break)
  // opened in a cell of its own. A list in a note ("- taxi") is left alone,
  // unless what follows calls a function or another program ("- F(1)", "- a|b").
  return start.replace(/([;\t\r\n])(?=[\s"]*(?:[=@＝＠]|[+\-＋－](?:\S|[^;\t\r\n]*(?:[\w.]\(|\|))))/g, "$1'")
}

/** An amount as the screen and the PDF round it, with the decimals its currency has. */
function csvAmount(amount: number, currency: string): string {
  const decimals = moneyDecimals(currency)
  return roundMoney(amount, decimals).toFixed(decimals)
}

/** An amount in the home currency as the PDF gives it. Blank with no way to convert it. */
function csvHome(amount: number | null, home: string): string {
  return amount === null ? '' : csvAmount(amount, home)
}

function csvEscape(value: string): string {
  return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value
}

/**
 * The report's rate for an expense, where its amount in the home currency was
 * worked out with one. Blank for an amount already in that currency, and for a
 * card charge, which replaces the rate.
 */
function csvRate(e: Expense, report: HomeFields): string {
  const home = homeOf(report)
  const currency = currencyOf(e.currency)
  if (currency === home || cardCharge(e, home) !== null || inHome(e, e.amount, report) === null) return ''
  return String(rateOf(report, currency) ?? '')
}

/** Plain, tabular CSV — no title or grand-total row, and the report's name on
 * every line — so it opens directly in Excel/Sheets/accounting tools without
 * extra parsing, and files from several reports can be put together.
 * `project` is the one the report is charged to. The export language changes
 * the headings and the app's own categories. Dates, amounts, units and currency
 * codes are the same in every language, for whatever reads them. */
export function buildExpenseCsv(report: Pick<Report, 'name'> & HomeFields, expenses: Expense[], project: string): string {
  const home = homeOf(report)
  const hasMileage = expenses.some((e) => e.mileage)
  const rows = [
    (hasMileage ? [...HEADERS, ...MILEAGE_HEADERS] : HEADERS).map((header) =>
      // Without the invisible marks an Arabic sentence gets around a name: this is data.
      neutralizeFormula(t(header, { currency: home }, 'report').replace(/[\u2068\u2069]/g, '')),
    ),
    ...expenses.map((e) => [
      neutralizeFormula(e.date),
      neutralizeFormula(e.title),
      neutralizeFormula(e.merchant),
      neutralizeFormula(tMaybe(e.category, 'report')),
      csvAmount(e.amount, e.currency),
      csvAmount(personalPortion(e), e.currency),
      neutralizeFormula(currencyOf(e.currency)),
      neutralizeFormula(e.notes),
      csvHome(inHome(e, e.amount, report), home),
      csvHome(inHome(e, personalPortion(e), report), home),
      neutralizeFormula(report.name),
      neutralizeFormula(project),
      csvRate(e, report),
      ...(hasMileage ? [String(e.mileage?.distance ?? ''), e.mileage?.unit ?? '', String(e.mileage?.rate ?? '')] : []),
    ]),
  ]
  return rows.map((row) => row.map(csvEscape).join(',')).join('\r\n')
}

/**
 * Export a report's expenses to CSV. On mobile this opens the share sheet;
 * elsewhere it downloads.
 */
export async function exportReportCsv(report: Report, expenses: Expense[]): Promise<boolean> {
  await loadExportLanguage()
  const csv = UTF8_BOM + buildExpenseCsv(report, expenses, projectOf(getProfile(), report.projectNumber))
  const safeName = safeFileName(report.name, 'expense_report')
  const file = new File([csv], `${safeName}.csv`, { type: 'text/csv;charset=utf-8' })
  // True once the browser took the file; false when the share sheet was closed.
  return shareOrDownloadFile(file, `${report.name} — CSV export`)
}
