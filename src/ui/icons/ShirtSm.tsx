import React from "react"

const ShirtSm = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(function ShirtSm(
  { ...otherProps },
  ref,
) {
  return (
    <span {...otherProps} ref={ref}>
      <svg width="1em" height="1em" viewBox="0 0 12 12"><path d="M4 1h4l3.5 2-1.2 2.4L9 4.8V11H3V4.8l-1.3.6L.5 3zm.4 1.5-2 1.1.2.4 1.9-.9v6.4h3V3.1l1.9.9.2-.4-2-1.1A1.6 1.6 0 0 1 6 3.6a1.6 1.6 0 0 1-1.6-1.1" fill="currentColor" fillOpacity="1"/></svg>
    </span>
  )
})

export default ShirtSm
