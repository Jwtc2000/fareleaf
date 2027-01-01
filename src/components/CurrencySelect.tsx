import { localeOf, t } from '../i18n'

// The currencies in use (ISO 4217). Written out rather than asked of the
// browser: Intl.supportedValuesOf is missing before Safari 15.4, and some
// browsers add currencies that no longer exist.
const CODES =
  'AED AFN ALL AMD AOA ARS AUD AWG AZN BAM BBD BDT BHD BIF BMD BND BOB BRL BSD BTN BWP BYN BZD CAD CDF CHF CLP CNY COP CRC CUP CVE CZK DJF DKK DOP DZD EGP ERN ETB EUR FJD FKP GBP GEL GHS GIP GMD GNF GTQ GYD HKD HNL HTG HUF IDR ILS INR IQD IRR ISK JMD JOD JPY KES KGS KHR KMF KPW KRW KWD KYD KZT LAK LBP LKR LRD LSL LYD MAD MDL MGA MKD MMK MNT MOP MRU MUR MVR MWK MXN MYR MZN NAD NGN NIO NOK NPR NZD OMR PAB PEN PGK PHP PKR PLN PYG QAR RON RSD RUB RWF SAR SBD SCR SDG SEK SGD SHP SLE SOS SRD SSP STN SVC SYP SZL THB TJS TMT TND TOP TRY TTD TWD TZS UAH UGX USD UYU UZS VES VND VUV WST XAF XCD XOF XPF YER ZAR ZMW'.split(
    ' ',
  )

function nameOf(): (code: string) => string {
  try {
    const names = new Intl.DisplayNames(localeOf(), { type: 'currency' })
    return (code) => {
      try {
        const name = names.of(code)
        return name && name !== code ? `${code} · ${name}` : code
      } catch {
        return code // Not a code: from a backup made by hand.
      }
    }
  } catch {
    return (code) => code
  }
}

/** Picks the home currency, by its code and its name in the app's language. */
export default function CurrencySelect({ value, onChange }: { value: string; onChange: (code: string) => void }) {
  const label = nameOf()
  const codes = CODES.includes(value) ? CODES : [value, ...CODES]
  return (
    <label className="field">
      <select aria-label={t('Home currency')} value={value} onChange={(e) => onChange(e.target.value)}>
        {codes.map((code) => (
          <option key={code} value={code}>
            {label(code)}
          </option>
        ))}
      </select>
    </label>
  )
}
