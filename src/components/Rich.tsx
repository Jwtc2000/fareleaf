import { Fragment, type ReactNode } from 'react'
import { setApart, t, type Key, type Params } from '../i18n'

/**
 * A translated sentence with links or bold words in it. They are marked in
 * the text, `<terms>Terms of Use</terms>`, so that a translation can put them
 * where its own grammar wants them.
 */
export default function Rich({
  text,
  params,
  tags,
}: {
  text: Key
  params?: Params
  tags: Record<string, (words: string) => ReactNode>
}) {
  // Split before the values go in, so nothing in a value is taken for a mark.
  const parts = t(text).split(/<(\w+)>(.*?)<\/\1>/)
  const values = setApart(params)
  const fill = (words: string) => (values ? words.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name])) : words)
  const out: ReactNode[] = []
  for (let i = 0; i < parts.length; i += 3) {
    out.push(fill(parts[i]))
    if (i + 1 < parts.length) out.push(<Fragment key={i}>{tags[parts[i + 1]](fill(parts[i + 2]))}</Fragment>)
  }
  return <>{out}</>
}
