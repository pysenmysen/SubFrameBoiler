import React from "react"

const StarSm = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(function StarSm(
  { ...otherProps },
  ref,
) {
  return (
    <span {...otherProps} ref={ref}>
      <svg width="1em" height="1em" viewBox="0 0 12 12"><path d="M6 .5 7.6 4l3.9.4L8.6 7l.8 3.8L6 8.9l-3.4 1.9.8-3.8L.5 4.4 4.4 4Z" fill="currentColor" fillOpacity="1"/></svg>
    </span>
  )
})

export default StarSm
