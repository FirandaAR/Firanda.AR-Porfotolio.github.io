import { Fragment } from 'react'

export default function RollingText({ children, direction = 'up' }) {
  const text = String(children)

  return (
    <Fragment>
      <span
        className="rolling-label"
        data-roll-text={text}
        data-roll-direction={direction}
        aria-hidden="true"
      >
        <span className="rolling-label__original">{children}</span>
      </span>
      <span className="sr-only">{children}</span>
    </Fragment>
  )
}
