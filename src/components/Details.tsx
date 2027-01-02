import { Fragment } from 'react'

/** Facts on one line, such as a trip's dates and its project number. A line breaks between two, never inside one. */
export default function Details({ parts }: { parts: string[] }) {
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && ' · '}
          <span className="detail">{part}</span>
        </Fragment>
      ))}
    </>
  )
}
